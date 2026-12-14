/*
 * WHY THIS FILE EXISTS: URL map for equipment module; Express router mounted under /api.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Define method+path, auth middleware, requireRole per endpoint, validate middleware, map to controller functions. No logic here.
 * WHAT DOES NOT GO HERE: Business rules, SQL, response formatting beyond routing.
 * CONNECTED TO: routes/index.js, middleware, controller
 * BUILD PHASE / TODO ORDER: Phase 3 Equipment
 */

import { Router } from 'express';
import auth from '../../middleware/auth.js';
import requireRole from '../../middleware/requireRole.js';
import { create, mine, browse, update } from './equipment.controller.js';

const router = Router();
router.use(auth);
router.post('/', requireRole('TRACTOR_OWNER'), create);
router.get('/mine', requireRole('TRACTOR_OWNER'), mine);
router.get('/', browse);
router.patch('/:id', requireRole('TRACTOR_OWNER'), update);
export default router;