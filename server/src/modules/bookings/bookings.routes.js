/*
 * WHY THIS FILE EXISTS: URL map for bookings module; Express router mounted under /api.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Define method+path, auth middleware, requireRole per endpoint, validate middleware, map to controller functions. No logic here.
 * WHAT DOES NOT GO HERE: Business rules, SQL, response formatting beyond routing.
 * CONNECTED TO: routes/index.js, middleware, controller
 * BUILD PHASE / TODO ORDER: Phase 4 Bookings
 */

import { Router } from 'express';
import auth from '../../middleware/auth.js';
import requireRole from '../../middleware/requireRole.js';
import { create, mine, ownerList, changeStatus } from './bookings.controller.js';

const router = Router();
router.use(auth);
router.post('/', requireRole('FARMER'), create);
router.get('/mine', requireRole('FARMER'), mine);
router.get('/owner', requireRole('TRACTOR_OWNER'), ownerList);
router.patch('/:id/status', requireRole('FARMER', 'TRACTOR_OWNER'), changeStatus);
export default router;