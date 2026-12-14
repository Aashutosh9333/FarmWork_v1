/*
 * WHY THIS FILE EXISTS: Guards pages so only logged-in correct role can open them.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Read useAuth; if loading show Loader; if no user redirect /login; if role not allowed redirect own dashboard; else render children/Outlet.
 * WHAT DOES NOT GO HERE: Backend security (Express RBAC is real authority), login form logic.
 * CONNECTED TO: AuthContext, AppRoutes
 * BUILD PHASE / TODO ORDER: Phase 2 Auth
 */

import { Navigate, Outlet } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';
export default function ProtectedRoute({{ allowedRoles = [] }}) {{
  const auth = useAuth();
  if (!auth?.user) return <Navigate to="/login" replace />;
  if (allowedRoles.length && !allowedRoles.includes(auth.user.role)) return <Navigate to="/" replace />;
  return <Outlet />;
}}
