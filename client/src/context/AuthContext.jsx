/*
 * WHY THIS FILE EXISTS: Single source of login state for whole React app.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: AuthProvider: user, role, token storage, login/logout functions, restore session on refresh, loading state.
 * WHAT DOES NOT GO HERE: Password checking (backend auth), page UI, route table.
 * CONNECTED TO: services/authService.js, ProtectedRoute, layouts
 * BUILD PHASE / TODO ORDER: Phase 2 Auth
 */

import { createContext, useEffect, useState } from 'react';
import authService from '../services/authService.js';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // App khulte hi: token hai to session restore karo
  useEffect(() => {
    const token = localStorage.getItem('farmwork_token');
    if (!token) { setLoading(false); return; }
    authService.me()
      .then((data) => setUser(data.user))
      .catch(() => localStorage.removeItem('farmwork_token'))
      .finally(() => setLoading(false));
  }, []);

  async function login(mobile, password) {
    const data = await authService.login(mobile, password);
    localStorage.setItem('farmwork_token', data.token);
    setUser(data.user);
    return data.user;
  }

  async function register(payload) {
    const data = await authService.register(payload);
    localStorage.setItem('farmwork_token', data.token);
    setUser(data.user);
    return data.user;
  }

  function logout() {
    localStorage.removeItem('farmwork_token');
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}