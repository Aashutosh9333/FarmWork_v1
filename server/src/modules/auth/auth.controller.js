/*
 * WHY THIS FILE EXISTS: HTTP layer for auth: translate request/response only.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Read req.user/params/body/query, call service, respond {success:true,data} with correct status; pass errors to errorHandler via asyncHandler.
 * WHAT DOES NOT GO HERE: Business rules (service), SQL (repository), validation schema definition.
 * CONNECTED TO: routes, service, utils/asyncHandler
 * BUILD PHASE / TODO ORDER: Phase 2 Auth - FIRST
 */

// TODO: controller functions calling service; keep thin.
import asyncHandler from '../../utils/asyncHandler.js';
import * as service from './auth.service.js';

export const register = asyncHandler(async (req, res) => {
  const result = await service.register(req.body);
  res.status(201).json({ success: true, data: result });
});

export const login = asyncHandler(async (req, res) => {
  const result = await service.login(req.body);
  res.json({ success: true, data: result });
});

export const me = asyncHandler(async (req, res) => {
  const user = await service.getMe(req.user.id);
  res.json({ success: true, data: { user } });
});
