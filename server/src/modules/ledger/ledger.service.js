/*
 * WHY THIS FILE EXISTS: Business brain of ledger module; all rules/invariants live here.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Double-entry pair creation (debit one book/credit other, totals equal), party index (customers live here), Lena/Dena balance formula from confirmed entries, record payment + both-side confirmation, Roznamcha daily view + Kendra Talband, order/work charge links, Admin read-only monitoring query.
 * WHAT DOES NOT GO HERE: HTTP req/res objects, raw SQL strings (repository), UI formatting.
 * CONNECTED TO: controller, repository, other module services, utils/ApiError+money
 * BUILD PHASE / TODO ORDER: Phase 5 Ledger
 */

// TODO: implement service functions and invariants listed in header.
import * as repo from './ledger.repository.js';
import ApiError from '../../utils/ApiError.js';

function withBalance(entry) {
  const balance = Number(entry.amount_paise) - Number(entry.paid_paise);
  return {
    ...entry,
    balance_paise: balance,
    status: balance === 0 ? 'SETTLED' : Number(entry.paid_paise) > 0 ? 'PARTIALLY_PAID' : 'OPEN',
  };
}

export async function myLedger(userId) {
  const entries = await repo.listForUser(userId);
  return entries.map(withBalance);
}

export async function recordPayment(user, entryId, { amountPaise, method }) {
  const entry = await repo.findEntryById(entryId);
  if (!entry) throw new ApiError(404, 'ENTRY_NOT_FOUND', 'Ledger entry not found');
  if (String(entry.payer_id) !== String(user.id))
    throw new ApiError(403, 'FORBIDDEN', 'Only the payer can record a payment');
  if (!Number.isInteger(amountPaise) || amountPaise <= 0)
    throw new ApiError(400, 'INVALID_AMOUNT', 'Amount must be positive paise');
  const balance = Number(entry.amount_paise) - Number(entry.paid_paise);
  if (amountPaise > balance)
    throw new ApiError(400, 'OVERPAYMENT', `Amount exceeds balance of ${balance} paise`);
  return repo.createPayment(entryId, amountPaise, method || 'CASH', user.id);
}

export async function decidePayment(user, paymentId, decision) {
  const payment = await repo.findPaymentById(paymentId);
  if (!payment) throw new ApiError(404, 'PAYMENT_NOT_FOUND', 'Payment not found');
  const entry = await repo.findEntryById(payment.entry_id);
  if (String(entry.payee_id) !== String(user.id))
    throw new ApiError(403, 'FORBIDDEN', 'Only the receiver can confirm or reject');
  if (payment.status !== 'PENDING_CONFIRMATION')
    throw new ApiError(409, 'ALREADY_DECIDED', 'This payment is already decided');
  return repo.updatePaymentStatus(paymentId, decision, user.id);
}

export async function entryPayments(user, entryId) {
  const entry = await repo.findEntryById(entryId);
  if (!entry) throw new ApiError(404, 'ENTRY_NOT_FOUND', 'Ledger entry not found');
  if (![String(entry.payer_id), String(entry.payee_id)].includes(String(user.id)))
    throw new ApiError(404, 'ENTRY_NOT_FOUND', 'Ledger entry not found');
  return repo.listPayments(entryId);
}