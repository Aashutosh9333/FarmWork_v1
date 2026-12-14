/*
 * WHY THIS FILE EXISTS: Central route table mapping URL -> page + allowed roles.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Public auth routes; protected role route groups with layouts; shared FarmMarket/FarmTech/ChatX; NotFound fallback.
 * WHAT DOES NOT GO HERE: Page UI, auth state storage, API calls.
 * CONNECTED TO: pages/, features/, layouts/, ProtectedRoute
 * BUILD PHASE / TODO ORDER: Phase 2, extend per module
 */

import { Routes, Route } from 'react-router-dom';
export default function AppRoutes() {
  return <Routes>{/* TODO: add routes per LLD route table, wrapped in ProtectedRoute by role. */}<Route path="*" element={<p>Not found</p>} /></Routes>;
}
