/*
 * WHY THIS FILE EXISTS: Shell layout for Kendra area: sidebar/topbar/bottomnav + page outlet.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Render Sidebar/Topbar/BottomNav with role nav items, <Outlet/> for child page, Quick Access for non-admin roles.
 * WHAT DOES NOT GO HERE: Page content/data, route guard logic (ProtectedRoute).
 * CONNECTED TO: routes/AppRoutes, components/layout
 * BUILD PHASE / TODO ORDER: Phase 2
 */

import { Outlet } from 'react-router-dom';
export default function KendraLayout() {
  return <div>{/* TODO: Sidebar + Topbar + BottomNav */}<main><Outlet /></main></div>;
}
