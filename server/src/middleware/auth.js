/*
 * WHY THIS FILE EXISTS: Verifies JWT and attaches logged-in user to request.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Read Bearer token, verify with JWT secret, set req.user {id,role}, 401 if missing/expired/invalid.
 * WHAT DOES NOT GO HERE: Role permission decisions (requireRole), login/password logic (auth module).
 * CONNECTED TO: All protected routes, env.js
 * BUILD PHASE / TODO ORDER: Phase 2 Auth
 */

import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export default function auth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Login required' } });
  try {
    const payload = jwt.verify(token, env.jwtSecret);
    req.user = { id: payload.sub, role: payload.role };
    next();
  } catch {
    return res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Session expired. Login again.' } });
  }
}
