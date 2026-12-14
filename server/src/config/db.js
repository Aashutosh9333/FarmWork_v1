/*
 * WHY THIS FILE EXISTS: Single PostgreSQL connection pool for whole API.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: pg Pool from DATABASE_URL, query helper, transaction helper BEGIN/COMMIT/ROLLBACK, pool error logging.
 * WHAT DOES NOT GO HERE: Module SQL (repository files), business rules.
 * CONNECTED TO: All repositories, env.js
 * BUILD PHASE / TODO ORDER: Phase 1-2
 */

import pg from 'pg';
import { env } from './env.js';
export const pool = new pg.Pool({ connectionString: env.databaseUrl });
export const query = (text, params) => pool.query(text, params);
export async function withTransaction(fn) {
  const client = await pool.connect();
  try { await client.query('BEGIN'); const result = await fn(client); await client.query('COMMIT'); return result; }
  catch (err) { await client.query('ROLLBACK'); throw err; }
  finally { client.release(); }
}
