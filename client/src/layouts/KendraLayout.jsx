/*
 * WHY THIS FILE EXISTS: Shell layout for Kendra area: sidebar/topbar/bottomnav + page outlet.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Render Sidebar/Topbar/BottomNav with role nav items, <Outlet/> for child page, Quick Access for non-admin roles.
 * WHAT DOES NOT GO HERE: Page content/data, route guard logic (ProtectedRoute).
 * CONNECTED TO: routes/AppRoutes, components/layout
 * BUILD PHASE / TODO ORDER: Phase 2
 */

import RoleLayout from '../components/ui/RoleLayout.jsx';

const NAV = [
  { to: '/kendra', icon: '🏠', label: 'Dashboard', end: true },
  { to: '/kendra/orders', icon: '🧾', label: 'Orders', short: 'Orders' },
  { to: '/kendra/inventory', icon: '📦', label: 'Inventory', short: 'Stock' },
  { to: '/kendra/ledger', icon: '📒', label: 'Ledger', short: 'Ledger' },
  { to: '/kendra/messages', icon: '✉️', label: 'Messages', short: 'Chat' },
  { to: '/kendra/account', icon: '👤', label: 'Account', short: 'Account' },
];

export default function KendraLayout() {
  return <RoleLayout navItems={NAV} />;
}