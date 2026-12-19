/*
 * WHY THIS FILE EXISTS: HTTP layer for farmtech: translate request/response only.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Read req.user/params/body/query, call service, respond {success:true,data} with correct status; pass errors to errorHandler via asyncHandler.
 * WHAT DOES NOT GO HERE: Business rules (service), SQL (repository), validation schema definition.
 * CONNECTED TO: routes, service, utils/asyncHandler
 * BUILD PHASE / TODO ORDER: Phase 7 FarmTech
 */

// TODO: controller functions calling service; keep thin.
import asyncHandler from '../../utils/asyncHandler.js';
import * as service from './farmtech.service.js';

export const addProduct = asyncHandler(async (req, res) => {
  const product = await service.addProduct(req.user.id, req.body);
  res.status(201).json({ success: true, data: { product } });
});
export const myProducts = asyncHandler(async (req, res) => {
  res.json({ success: true, data: { products: await service.myProducts(req.user.id) } });
});
export const browse = asyncHandler(async (req, res) => {
  res.json({ success: true, data: { products: await service.browseProducts(req.query) } });
});
export const addStock = asyncHandler(async (req, res) => {
  const product = await service.addStock(req.user.id, req.params.id, req.body.quantity);
  res.json({ success: true, data: { product } });
});
export const placeOrder = asyncHandler(async (req, res) => {
  const order = await service.placeOrder(req.user.id, req.body.items);
  res.status(201).json({ success: true, data: { order } });
});
export const myOrders = asyncHandler(async (req, res) => {
  res.json({ success: true, data: { orders: await service.myOrders(req.user.id) } });
});
export const kendraOrders = asyncHandler(async (req, res) => {
  res.json({ success: true, data: { orders: await service.kendraOrders(req.user.id) } });
});
export const changeStatus = asyncHandler(async (req, res) => {
  const order = await service.changeOrderStatus(req.user, req.params.id, req.body.status);
  res.json({ success: true, data: { order } });
});
