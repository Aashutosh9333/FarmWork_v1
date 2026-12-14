/*
 * WHY THIS FILE EXISTS: Starts HTTP server; separate from app for testing.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Import app+env, listen PORT, log startup, graceful shutdown later.
 * WHAT DOES NOT GO HERE: Routes/middleware/business logic, DB schema.
 * CONNECTED TO: app.js, config/env.js
 * BUILD PHASE / TODO ORDER: Phase 1 starter
 */

import app from './app.js';
import { env } from './config/env.js';
app.listen(env.port, () => console.log(`FarmWork API running on port ${env.port}`));
