/*
 * WHY THIS FILE EXISTS: Root component; decides top-level layout/routes shell.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Render AppRoutes inside providers; placeholder FarmWork home until routes are built; global toast/error boundary later.
 * WHAT DOES NOT GO HERE: Individual page logic, direct API calls, role page UI.
 * CONNECTED TO: main.jsx, routes/AppRoutes.jsx, context/
 * BUILD PHASE / TODO ORDER: Phase 1 starter, grows Phase 2+
 */

import { AuthProvider } from './context/AuthContext.jsx';
import AppRoutes from './routes/AppRoutes.jsx';

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}