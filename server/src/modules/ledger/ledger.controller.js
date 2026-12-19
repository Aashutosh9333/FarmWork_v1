/*
 * WHY THIS FILE EXISTS: HTTP layer for ledger: translate request/response only.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Read req.user/params/body/query, call service, respond {success:true,data} with correct status; pass errors to errorHandler via asyncHandler.
 * WHAT DOES NOT GO HERE: Business rules (service), SQL (repository), validation schema definition.
 * CONNECTED TO: routes, service, utils/asyncHandler
 * BUILD PHASE / TODO ORDER: Phase 5 Ledger
 */

// TODO: controller functions calling service; keep thin.
import asyncHandler from '../../utils/asyncHandler.js';
import * as service from './ledger.service.js';

export const mine = asyncHandler(async (req, res) => {
  const entries = await service.myLedger(req.user.id);
  res.json({ success: true, data: { entries } });
});

export const recordPayment = asyncHandler(async (req, res) => {
  const payment = await service.recordPayment(req.user, req.params.id, req.body);
  res.status(201).json({ success: true, data: { payment } });
});

export const confirmPayment = asyncHandler(async (req, res) => {
  const payment = await service.decidePayment(req.user, req.params.id, 'CONFIRMED');
  res.json({ success: true, data: { payment } });
});

export const rejectPayment = asyncHandler(async (req, res) => {
  const payment = await service.decidePayment(req.user, req.params.id, 'REJECTED');
  res.json({ success: true, data: { payment } });
});

export const payments = asyncHandler(async (req, res) => {
  const list = await service.entryPayments(req.user, req.params.id);
  res.json({ success: true, data: { payments: list } });
});
