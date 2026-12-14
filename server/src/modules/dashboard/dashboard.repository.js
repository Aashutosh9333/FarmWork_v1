/*
 * WHY THIS FILE EXISTS: Database access for dashboard; SQL only in this layer.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Parameterized PostgreSQL queries, row mapping, transaction client support where service needs atomic multi-table writes, indexes assumed from migrations.
 * WHAT DOES NOT GO HERE: Business decisions, HTTP status, password/JWT logic.
 * CONNECTED TO: config/db.js, service
 * BUILD PHASE / TODO ORDER: Phase 4-11 incremental
 */

import { query } from '../../config/db.js';
// TODO: parameterized SQL functions only; never string-interpolate user input.
export {};
