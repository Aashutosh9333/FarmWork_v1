/*
 * WHY THIS FILE EXISTS: Mounts all module routers under /api in one place.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Import each module router, app.use('/api/auth',...) etc, health route may live in app.js.
 * WHAT DOES NOT GO HERE: Module endpoint definitions, business logic.
 * CONNECTED TO: app.js, modules/* /routes
 * BUILD PHASE / TODO ORDER: Phase 2, add per module
 */

import { Router } from 'express';
const router = Router();
// TODO: mount module routers as each phase is built.
export default router;
