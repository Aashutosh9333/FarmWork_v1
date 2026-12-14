/*
 * WHY THIS FILE EXISTS: HTTP layer for equipment: translate request/response only.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Read req.user/params/body/query, call service, respond {success:true,data} with correct status; pass errors to errorHandler via asyncHandler.
 * WHAT DOES NOT GO HERE: Business rules (service), SQL (repository), validation schema definition.
 * CONNECTED TO: routes, service, utils/asyncHandler
 * BUILD PHASE / TODO ORDER: Phase 3 Equipment
 */

// TODO: controller functions calling service; keep thin.
import asyncHandler from '../../utils/asyncHandler.js';
import * as service from './equipment.service.js';

export const create = asyncHandler(async (req, res) => {
  const equipment = await service.createEquipment(req.user.id, req.body);
  res.status(201).json({ success: true, data: { equipment } });
});
export const mine = asyncHandler(async (req, res) => {
  const equipment = await service.listMine(req.user.id);
  res.json({ success: true, data: { equipment } });
});
export const browse = asyncHandler(async (req, res) => {
  const equipment = await service.browse({
    search: req.query.search, workType: req.query.workType, district: req.query.district,
  });
  res.json({ success: true, data: { equipment } });
});
export const update = asyncHandler(async (req, res) => {
  const equipment = await service.updateMine(req.user.id, req.params.id, req.body);
  res.json({ success: true, data: { equipment } });
});