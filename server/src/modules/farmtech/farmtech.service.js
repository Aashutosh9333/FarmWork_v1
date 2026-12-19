/*
 * WHY THIS FILE EXISTS: Business brain of farmtech module; all rules/invariants live here.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Kendra product CRUD, append-only stock movements STOCK_IN/RESERVE/RELEASE/SALE/ADJUSTMENT with balanceAfter, available=physical-reserved never negative, catalog search, one order=one Kendra, server totals + item price snapshots, confirm reserves, deliver ONE transaction stock SALE + ledger pair, cancel/reject releases.
 * WHAT DOES NOT GO HERE: HTTP req/res objects, raw SQL strings (repository), UI formatting.
 * CONNECTED TO: controller, repository, other module services, utils/ApiError+money
 * BUILD PHASE / TODO ORDER: Phase 7 FarmTech
 */

// TODO: implement service functions and invariants listed in header.
import * as repo from './farmtech.repository.js';
import * as ledgerRepo from '../ledger/ledger.repository.js';
import ApiError from '../../utils/ApiError.js';

export async function addProduct(kendraId, data) {
  if (!data.name || !data.category)
    throw new ApiError(400, 'VALIDATION', 'Name and category are required');
  if (!Number.isInteger(data.pricePaise) || data.pricePaise < 0)
    throw new ApiError(400, 'VALIDATION', 'Price must be non-negative paise');
  return repo.createProduct(kendraId, data);
}

export const myProducts = (kendraId) => repo.listMine(kendraId);
export const browseProducts = (filters) => repo.browse(filters);

export async function addStock(kendraId, productId, qty) {
  if (!Number.isInteger(qty) || qty <= 0)
    throw new ApiError(400, 'VALIDATION', 'Quantity must be positive');
  const product = await repo.addStock(kendraId, productId, qty);
  if (!product) throw new ApiError(404, 'PRODUCT_NOT_FOUND', 'Product not found');
  return product;
}

export async function placeOrder(farmerId, items) {
  if (!Array.isArray(items) || items.length === 0)
    throw new ApiError(400, 'VALIDATION', 'Order must have at least one item');
  try {
    return await repo.createOrder(farmerId, items);
  } catch (err) {
    if (err.code && err.status) throw new ApiError(err.status, err.code, err.message);
    throw err;
  }
}

export const myOrders = (farmerId) => repo.listOrdersForFarmer(farmerId);
export const kendraOrders = (kendraId) => repo.listOrdersForKendra(kendraId);

const KENDRA_TRANSITIONS = { PLACED: ['CONFIRMED', 'CANCELLED'], CONFIRMED: ['DELIVERED', 'CANCELLED'] };

export async function changeOrderStatus(user, orderId, nextStatus) {
  const order = await repo.findOrderById(orderId);
  if (!order) throw new ApiError(404, 'ORDER_NOT_FOUND', 'Order not found');

  if (user.role === 'KENDRA_OWNER') {
    if (String(order.kendra_id) !== String(user.id))
      throw new ApiError(404, 'ORDER_NOT_FOUND', 'Order not found');
    if (!(KENDRA_TRANSITIONS[order.status] || []).includes(nextStatus))
      throw new ApiError(409, 'INVALID_STATUS_CHANGE', `Cannot move order from ${order.status} to ${nextStatus}`);
  } else if (user.role === 'FARMER') {
    if (String(order.farmer_id) !== String(user.id))
      throw new ApiError(404, 'ORDER_NOT_FOUND', 'Order not found');
    if (nextStatus !== 'CANCELLED' || order.status !== 'PLACED')
      throw new ApiError(409, 'INVALID_STATUS_CHANGE', 'Farmer can only cancel a placed order');
  } else {
    throw new ApiError(403, 'FORBIDDEN', 'Not allowed');
  }

  const updated = await repo.updateOrderStatus(orderId, nextStatus);
  if (nextStatus === 'CANCELLED') await repo.restoreStock(orderId);
  if (nextStatus === 'DELIVERED') {
    await ledgerRepo.createEntry({
      payerId: order.farmer_id,
      payeeId: order.kendra_id,
      amountPaise: order.total_paise,
      description: `FarmTech order #${order.id}`,
    });
  }
  return updated;
}
