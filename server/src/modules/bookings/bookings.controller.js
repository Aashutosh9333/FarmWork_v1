/*
 * WHY THIS FILE EXISTS: HTTP layer for bookings: translate request/response only.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Read req.user/params/body/query, call service, respond {success:true,data} with correct status; pass errors to errorHandler via asyncHandler.
 * WHAT DOES NOT GO HERE: Business rules (service), SQL (repository), validation schema definition.
 * CONNECTED TO: routes, service, utils/asyncHandler
 * BUILD PHASE / TODO ORDER: Phase 4 Bookings
 */

// TODO: controller functions calling service; keep thin.
import asyncHandler from '../../utils/asyncHandler.js';
import * as service from './bookings.service.js';

export const create = asyncHandler(async (req, res) => {
  const booking = await service.createBooking(req.user.id, req.body);
  res.status(201).json({ success: true, data: { booking } });
});
export const mine = asyncHandler(async (req, res) => {
  const bookings = await service.listMine(req.user.id);
  res.json({ success: true, data: { bookings } });
});
export const ownerList = asyncHandler(async (req, res) => {
  const bookings = await service.listOwner(req.user.id);
  res.json({ success: true, data: { bookings } });
});
export const changeStatus = asyncHandler(async (req, res) => {
  const booking = await service.changeStatus(req.user, req.params.id, req.body.status);
  res.json({ success: true, data: { booking } });
});
