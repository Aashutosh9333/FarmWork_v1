/*
 * WHY THIS FILE EXISTS: URL map for auth module; Express router mounted under /api.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Define method+path, auth middleware, requireRole per endpoint, validate middleware, map to controller functions. No logic here.
 * WHAT DOES NOT GO HERE: Business rules, SQL, response formatting beyond routing.
 * CONNECTED TO: routes/index.js, middleware, controller
 * BUILD PHASE / TODO ORDER: Phase 2 Auth - FIRST
 */

import { Router } from 'express';
import auth from '../../middleware/auth.js';
import { register, login, me } from './auth.controller.js';

const router = Router();
router.post('/register', register);
router.post('/login', login);
router.get('/me', auth, me);
export default router;