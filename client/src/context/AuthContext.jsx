/*
 * WHY THIS FILE EXISTS: Single source of login state for whole React app.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: AuthProvider: user, role, token storage, login/logout functions, restore session on refresh, loading state.
 * WHAT DOES NOT GO HERE: Password checking (backend auth), page UI, route table.
 * CONNECTED TO: services/authService.js, ProtectedRoute, layouts
 * BUILD PHASE / TODO ORDER: Phase 2 Auth
 */

import { createContext, useState } from 'react';
export const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // TODO: restore from token, login/logout via authService
  return <AuthContext.Provider value={{ user, setUser }}>{children}</AuthContext.Provider>;
}
