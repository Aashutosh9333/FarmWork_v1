/*
 * WHY THIS FILE EXISTS: Guards pages so only logged-in correct role can open them.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Read useAuth; if loading show Loader; if no user redirect /login; if role not allowed redirect own dashboard; else render children/Outlet.
 * WHAT DOES NOT GO HERE: Backend security (Express RBAC is real authority), login form logic.
 * CONNECTED TO: AuthContext, AppRoutes
 * BUILD PHASE / TODO ORDER: Phase 2 Auth
 */

import { Navigate, Outlet, useLocation } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';
import { ROLE_HOME } from '../utils/constants.js';

export default function ProtectedRoute({ allowedRoles = [] }) {
  const auth = useAuth();
  const location = useLocation();

  if (auth?.loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading FarmWork...</div>;
  }
  if (!auth?.user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  if (allowedRoles.length > 0 && !allowedRoles.includes(auth.user.role)) {
    return <Navigate to={ROLE_HOME[auth.user.role] || '/login'} replace />;
  }
  return <Outlet />;
}
