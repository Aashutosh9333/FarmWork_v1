/*
 * WHY THIS FILE EXISTS: Seed script for local/dev initial data and founder Admin creation path.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Create Admin from env-provided values only, sample categories/settings; optional demo users clearly marked local-only. Idempotent upserts.
 * WHAT DOES NOT GO HERE: Hardcoded admin password/credentials, production user data.
 * CONNECTED TO: migrations, auth/users modules, env
 * BUILD PHASE / TODO ORDER: Phase 2 Auth, Phase 11 Admin
 */

// TODO: read admin mobile/password from environment at runtime; hash with bcrypt; upsert.
// Never write a real password in this file.
export async function seed() { /* TODO */ }
