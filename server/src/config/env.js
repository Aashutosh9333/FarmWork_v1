/*
 * WHY THIS FILE EXISTS: Central env reading/validation so config fails fast.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Load dotenv, export port/databaseUrl/jwtSecret/clientOrigin, throw clear error if required missing in production.
 * WHAT DOES NOT GO HERE: Hardcoded secrets/default passwords, business logic.
 * CONNECTED TO: app.js, db pool, auth middleware
 * BUILD PHASE / TODO ORDER: Phase 1-2
 */

import dotenv from 'dotenv';
dotenv.config();
export const env = {
  port: Number(process.env.PORT || 5000),
  databaseUrl: process.env.DATABASE_URL,
  jwtSecret: process.env.JWT_SECRET,
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
};
