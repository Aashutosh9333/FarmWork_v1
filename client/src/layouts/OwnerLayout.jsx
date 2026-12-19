/*
 * WHY THIS FILE EXISTS: Shell layout for Owner area: sidebar/topbar/bottomnav + page outlet.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Render Sidebar/Topbar/BottomNav with role nav items, <Outlet/> for child page, Quick Access for non-admin roles.
 * WHAT DOES NOT GO HERE: Page content/data, route guard logic (ProtectedRoute).
 * CONNECTED TO: routes/AppRoutes, components/layout
 * BUILD PHASE / TODO ORDER: Phase 2
 */

import RoleLayout from '../components/ui/RoleLayout.jsx';

const NAV = [
  { to: '/owner', icon: '🏠', label: 'Dashboard', end: true },
  { to: '/owner/work', icon: '📋', label: 'Work Pipeline', short: 'Work' },
  { to: '/owner/equipment', icon: '🚜', label: 'My Equipment', short: 'Tractor' },
  { to: '/owner/ledger', icon: '📒', label: 'Ledger', short: 'Ledger' },
  { to: '/owner/messages', icon: '✉️', label: 'Messages', short: 'Chat' },
  { to: '/owner/account', icon: '👤', label: 'Account', short: 'Account' },
];

export default function OwnerLayout() {
  return <RoleLayout navItems={NAV} />;
}