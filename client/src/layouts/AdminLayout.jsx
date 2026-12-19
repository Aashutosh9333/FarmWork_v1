/*
 * WHY THIS FILE EXISTS: Shell layout for Admin area: sidebar/topbar/bottomnav + page outlet.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Render Sidebar/Topbar/BottomNav with role nav items, <Outlet/> for child page, Quick Access for non-admin roles.
 * WHAT DOES NOT GO HERE: Page content/data, route guard logic (ProtectedRoute).
 * CONNECTED TO: routes/AppRoutes, components/layout
 * BUILD PHASE / TODO ORDER: Phase 2
 */

import RoleLayout from '../components/ui/RoleLayout.jsx';

const NAV = [
  { to: '/admin', icon: '🏠', label: 'Overview', end: true },
  { to: '/admin/users', icon: '👥', label: 'Users', short: 'Users' },
  { to: '/admin/ledger-monitoring', icon: '📒', label: 'Ledger Monitoring', short: 'Ledger' },
  { to: '/admin/complaints', icon: '⚠️', label: 'Complaints', short: 'Issues' },
  { to: '/admin/reports', icon: '📊', label: 'Reports', short: 'Reports' },
  { to: '/admin/settings', icon: '⚙️', label: 'Settings', short: 'Settings' },
];

export default function AdminLayout() {
  return <RoleLayout navItems={NAV} showQuickAccess={false} />;
}import { Outlet } from 'react-router-dom';

