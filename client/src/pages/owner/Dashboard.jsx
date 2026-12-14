/*
 * WHY THIS FILE EXISTS: Tractor Owner dashboard.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Today work, pending requests count, earnings summary, reports section, equipment status.
 * WHAT DOES NOT GO HERE: Booking action detail (WorkPipeline), rate editing (Equipment).
 * CONNECTED TO: dashboard/booking/ledger APIs
 * BUILD PHASE / TODO ORDER: Phase 4-5
 */

import { useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth.js';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <main className="min-h-screen bg-[#F2F6F3] p-6">
      <div className="max-w-xl mx-auto bg-white rounded-2xl border border-[#E1EAE3] p-6">
        <h1 className="text-2xl font-bold text-[#073B18]">Welcome, {user?.full_name}</h1>
        <p className="mt-2 text-[#728078]">Role: {user?.role} · Village: {user?.village}</p>
        <p className="mt-2">Tractor Owner Dashboard — Stitch design coming in next steps.</p>
        <button onClick={() => { logout(); navigate('/login'); }}
          className="mt-4 bg-[#0E5B24] text-white px-4 py-2 rounded-lg">Logout</button>
      </div>
    </main>
  );
}