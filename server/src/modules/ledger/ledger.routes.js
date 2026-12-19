/*
 * WHY THIS FILE EXISTS: URL map for ledger module; Express router mounted under /api.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Define method+path, auth middleware, requireRole per endpoint, validate middleware, map to controller functions. No logic here.
 * WHAT DOES NOT GO HERE: Business rules, SQL, response formatting beyond routing.
 * CONNECTED TO: routes/index.js, middleware, controller
 * BUILD PHASE / TODO ORDER: Phase 5 Ledger
 */

import { Router } from 'express';
import auth from '../../middleware/auth.js';
import { mine, recordPayment, confirmPayment, rejectPayment, payments } from './ledger.controller.js';

const router = Router();
router.use(auth);
router.get('/mine', mine);
router.post('/entries/:id/payments', recordPayment);
router.get('/entries/:id/payments', payments);
router.patch('/payments/:id/confirm', confirmPayment);
router.patch('/payments/:id/reject', rejectPayment);
export default router;