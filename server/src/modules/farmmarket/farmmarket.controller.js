/*
 * WHY THIS FILE EXISTS: HTTP layer for farmmarket: translate request/response only.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Read req.user/params/body/query, call service, respond {success:true,data} with correct status; pass errors to errorHandler via asyncHandler.
 * WHAT DOES NOT GO HERE: Business rules (service), SQL (repository), validation schema definition.
 * CONNECTED TO: routes, service, utils/asyncHandler
 * BUILD PHASE / TODO ORDER: Phase 8 FarmMarket
 */

// TODO: controller functions calling service; keep thin.
import asyncHandler from '../../utils/asyncHandler.js';
import * as service from './farmmarket.service.js';

export const create = asyncHandler(async (req, res) => {
  const listing = await service.createListing(req.user, req.body);
  res.status(201).json({ success: true, data: { listing } });
});
export const browse = asyncHandler(async (req, res) => {
  res.json({ success: true, data: { listings: await service.browse(req.query) } });
});
export const mine = asyncHandler(async (req, res) => {
  res.json({ success: true, data: { listings: await service.myListings(req.user.id) } });
});
export const detail = asyncHandler(async (req, res) => {
  res.json({ success: true, data: { listing: await service.getListing(req.params.id) } });
});
export const changeStatus = asyncHandler(async (req, res) => {
  const listing = await service.changeListingStatus(req.user, req.params.id, req.body.status);
  res.json({ success: true, data: { listing } });
});
export const sendEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await service.sendEnquiry(req.user, req.params.id, req.body.message);
  res.status(201).json({ success: true, data: { enquiry } });
});
export const sent = asyncHandler(async (req, res) => {
  res.json({ success: true, data: { enquiries: await service.sentEnquiries(req.user.id) } });
});
export const received = asyncHandler(async (req, res) => {
  res.json({ success: true, data: { enquiries: await service.receivedEnquiries(req.user.id) } });
});
export const closeEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await service.closeEnquiry(req.user, req.params.id);
  res.json({ success: true, data: { enquiry } });
});