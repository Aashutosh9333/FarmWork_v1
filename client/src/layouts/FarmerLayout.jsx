/*
 * WHY THIS FILE EXISTS: Shell layout for Farmer area: sidebar/topbar/bottomnav + page outlet.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Render Sidebar/Topbar/BottomNav with role nav items, <Outlet/> for child page, Quick Access for non-admin roles.
 * WHAT DOES NOT GO HERE: Page content/data, route guard logic (ProtectedRoute).
 * CONNECTED TO: routes/AppRoutes, components/layout
 * BUILD PHASE / TODO ORDER: Phase 2
 */

import RoleLayout from '../components/ui/RoleLayout.jsx';

const NAV = [
  { to: '/farmer', icon: '🏠', label: 'Home', end: true },
  { to: '/farmer/book-equipment', icon: '🚜', label: 'Book Equipment', short: 'Book' },
  { to: '/farmer/my-work-land', icon: '📋', label: 'My Work & Land', short: 'My Work' },
  { to: '/farmer/ledger', icon: '📒', label: 'Ledger', short: 'Ledger' },
  { to: '/farmer/messages', icon: '✉️', label: 'Messages', short: 'Chat' },
  { to: '/farmer/account', icon: '👤', label: 'Account', short: 'Account' },
];

export default function FarmerLayout() {
  return <RoleLayout navItems={NAV} />;
}