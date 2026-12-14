/*
 * WHY THIS FILE EXISTS: URL map for chatx module; Express router mounted under /api.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Define method+path, auth middleware, requireRole per endpoint, validate middleware, map to controller functions. No logic here.
 * WHAT DOES NOT GO HERE: Business rules, SQL, response formatting beyond routing.
 * CONNECTED TO: routes/index.js, middleware, controller
 * BUILD PHASE / TODO ORDER: Phase 10 ChatX
 */

import { Router } from 'express';
const router = Router();
// TODO: add routes per LLD API catalogue with auth + requireRole + validate.
export default router;
