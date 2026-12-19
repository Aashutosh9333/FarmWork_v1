/*
 * WHY THIS FILE EXISTS: Mounts all module routers under /api in one place.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Import each module router, app.use('/api/auth',...) etc, health route may live in app.js.
 * WHAT DOES NOT GO HERE: Module endpoint definitions, business logic.
 * CONNECTED TO: app.js, modules/* /routes
 * BUILD PHASE / TODO ORDER: Phase 2, add per module
 */

import { Router } from 'express';
import authRoutes from '../modules/auth/auth.routes.js';
import equipmentRoutes from '../modules/equipment/equipment.routes.js';
import bookingRoutes from '../modules/bookings/bookings.routes.js';
import ledgerRoutes from '../modules/ledger/ledger.routes.js';
import farmtechRoutes from '../modules/farmtech/farmtech.routes.js';
import farmmarketRoutes from '../modules/farmmarket/farmmarket.routes.js';


const router = Router();
router.use('/auth', authRoutes);
router.use('/equipment', equipmentRoutes);
router.use('/bookings', bookingRoutes);
router.use('/ledger', ledgerRoutes);
router.use('/farmtech', farmtechRoutes);
router.use('/farmmarket', farmmarketRoutes);
export default router;