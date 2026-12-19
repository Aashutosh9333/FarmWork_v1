/*
 * WHY THIS FILE EXISTS: Database access for ledger; SQL only in this layer.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Parameterized PostgreSQL queries, row mapping, transaction client support where service needs atomic multi-table writes, indexes assumed from migrations.
 * WHAT DOES NOT GO HERE: Business decisions, HTTP status, password/JWT logic.
 * CONNECTED TO: config/db.js, service
 * BUILD PHASE / TODO ORDER: Phase 5 Ledger
 */

import { query } from '../../config/db.js';

export async function createEntryForBooking(booking) {
  const r = await query(
    `INSERT INTO ledger_entries (booking_id, payer_id, payee_id, amount_paise, description)
     VALUES ($1,$2,$3,$4,$5)
     ON CONFLICT (booking_id) DO NOTHING
     RETURNING *`,
    [booking.id, booking.farmer_id, booking.owner_id, booking.total_paise,
     `${booking.work_type} work — booking #${booking.id}`]
  );
  return r.rows[0] || null;
}

const SELECT_ENTRY = `
  SELECT e.*, payer.full_name AS payer_name, payee.full_name AS payee_name,
    COALESCE((SELECT SUM(amount_paise) FROM ledger_payments
              WHERE entry_id = e.id AND status = 'CONFIRMED'), 0) AS paid_paise
  FROM ledger_entries e
  JOIN users payer ON payer.id = e.payer_id
  JOIN users payee ON payee.id = e.payee_id`;

export async function listForUser(userId) {
  const r = await query(
    `${SELECT_ENTRY} WHERE e.payer_id = $1 OR e.payee_id = $1 ORDER BY e.created_at DESC`,
    [userId]
  );
  return r.rows;
}

export async function findEntryById(id) {
  const r = await query(`${SELECT_ENTRY} WHERE e.id = $1`, [id]);
  return r.rows[0] || null;
}

export async function createPayment(entryId, amountPaise, method, recordedBy) {
  const r = await query(
    `INSERT INTO ledger_payments (entry_id, amount_paise, method, recorded_by)
     VALUES ($1,$2,$3,$4) RETURNING *`,
    [entryId, amountPaise, method, recordedBy]
  );
  return r.rows[0];
}

export async function findPaymentById(id) {
  const r = await query('SELECT * FROM ledger_payments WHERE id = $1', [id]);
  return r.rows[0] || null;
}

export async function updatePaymentStatus(id, status, confirmedBy) {
  const r = await query(
    `UPDATE ledger_payments SET status = $2, confirmed_by = $3, updated_at = now()
     WHERE id = $1 RETURNING *`,
    [id, status, confirmedBy]
  );
  return r.rows[0];
}

export async function listPayments(entryId) {
  const r = await query(
    'SELECT * FROM ledger_payments WHERE entry_id = $1 ORDER BY created_at DESC',
    [entryId]
  );
  return r.rows;
}
export async function createEntry({ payerId, payeeId, amountPaise, description }) {
  const r = await query(
    `INSERT INTO ledger_entries (payer_id, payee_id, amount_paise, description)
     VALUES ($1,$2,$3,$4) RETURNING *`,
    [payerId, payeeId, amountPaise, description]
  );
  return r.rows[0];
}