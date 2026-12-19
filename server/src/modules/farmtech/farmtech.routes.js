/*
 * WHY THIS FILE EXISTS: URL map for farmtech module; Express router mounted under /api.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Define method+path, auth middleware, requireRole per endpoint, validate middleware, map to controller functions. No logic here.
 * WHAT DOES NOT GO HERE: Business rules, SQL, response formatting beyond routing.
 * CONNECTED TO: routes/index.js, middleware, controller
 * BUILD PHASE / TODO ORDER: Phase 7 FarmTech
 */

import { Router } from 'express';
import auth from '../../middleware/auth.js';
import requireRole from '../../middleware/requireRole.js';
import {
  addProduct, myProducts, browse, addStock,
  placeOrder, myOrders, kendraOrders, changeStatus,
} from './farmtech.controller.js';

const router = Router();
router.use(auth);
router.post('/products', requireRole('KENDRA_OWNER'), addProduct);
router.get('/products/mine', requireRole('KENDRA_OWNER'), myProducts);
router.get('/products', browse);
router.patch('/products/:id/stock', requireRole('KENDRA_OWNER'), addStock);
router.post('/orders', requireRole('FARMER'), placeOrder);
router.get('/orders/mine', requireRole('FARMER'), myOrders);
router.get('/orders/kendra', requireRole('KENDRA_OWNER'), kendraOrders);
router.patch('/orders/:id/status', requireRole('FARMER', 'KENDRA_OWNER'), changeStatus);
export default router;