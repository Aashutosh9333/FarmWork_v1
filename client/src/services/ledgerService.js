/*
 * WHY THIS FILE EXISTS: Frontend calls for khatabook entries, parties, payments.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: getLedger(partyId), getParties, recordPayment, confirmPayment, balance summary.
 * WHAT DOES NOT GO HERE: Double-entry/balance authority (backend ledger.service), table UI.
 * CONNECTED TO: Ledger pages, LedgerTable
 * BUILD PHASE / TODO ORDER: Phase 5 Ledger
 */

import api from './api.js';

export default {
  mine: () => api.get('/ledger/mine'),
  recordPayment: (entryId, payload) => api.post(`/ledger/entries/${entryId}/payments`, payload),
  payments: (entryId) => api.get(`/ledger/entries/${entryId}/payments`),
  confirmPayment: (paymentId) => api.patch(`/ledger/payments/${paymentId}/confirm`),
  rejectPayment: (paymentId) => api.patch(`/ledger/payments/${paymentId}/reject`),
};
