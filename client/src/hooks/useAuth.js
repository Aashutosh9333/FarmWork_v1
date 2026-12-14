/*
 * WHY THIS FILE EXISTS: Short hook to consume AuthContext anywhere.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Return auth context; throw/warn if used outside AuthProvider.
 * WHAT DOES NOT GO HERE: Auth state storage itself (AuthContext), API login call (authService).
 * CONNECTED TO: AuthContext, ProtectedRoute, layouts/pages
 * BUILD PHASE / TODO ORDER: Phase 2 Auth
 */

import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext.jsx';
export default function useAuth() { return useContext(AuthContext); }
