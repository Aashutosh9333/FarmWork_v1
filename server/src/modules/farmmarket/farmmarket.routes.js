/*
 * WHY THIS FILE EXISTS: URL map for farmmarket module; Express router mounted under /api.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Define method+path, auth middleware, requireRole per endpoint, validate middleware, map to controller functions. No logic here.
 * WHAT DOES NOT GO HERE: Business rules, SQL, response formatting beyond routing.
 * CONNECTED TO: routes/index.js, middleware, controller
 * BUILD PHASE / TODO ORDER: Phase 8 FarmMarket
 */

import { Router } from 'express';
import auth from '../../middleware/auth.js';
import {
  create, browse, mine, detail, changeStatus,
  sendEnquiry, sent, received, closeEnquiry,
} from './farmmarket.controller.js';

const router = Router();
router.use(auth);
router.post('/listings', create);
router.get('/listings', browse);
router.get('/listings/mine', mine);
router.get('/listings/:id', detail);
router.patch('/listings/:id/status', changeStatus);
router.post('/listings/:id/enquiries', sendEnquiry);
router.get('/enquiries/sent', sent);
router.get('/enquiries/received', received);
router.patch('/enquiries/:id/close', closeEnquiry);
export default router;
