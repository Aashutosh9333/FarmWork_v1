/*
 * WHY THIS FILE EXISTS: Verifies JWT and attaches logged-in user to request.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Read Bearer token, verify with JWT secret, set req.user {id,role}, 401 if missing/expired/invalid.
 * WHAT DOES NOT GO HERE: Role permission decisions (requireRole), login/password logic (auth module).
 * CONNECTED TO: All protected routes, env.js
 * BUILD PHASE / TODO ORDER: Phase 2 Auth
 */

export default function middleware(req, res, next) { next(); } // TODO implement per header
