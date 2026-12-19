/*
 * WHY THIS FILE EXISTS: Tractor Owner dashboard.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Today work, pending requests count, earnings summary, reports section, equipment status.
 * WHAT DOES NOT GO HERE: Booking action detail (WorkPipeline), rate editing (Equipment).
 * CONNECTED TO: dashboard/booking/ledger APIs
 * BUILD PHASE / TODO ORDER: Phase 4-5
 */

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import useAuth from '../../hooks/useAuth.js';
import bookingService from '../../services/bookingService.js';
import equipmentService from '../../services/equipmentService.js';
import ledgerService from '../../services/ledgerService.js';
import BookingCard from '../../components/ui/BookingCard.jsx';

const rupees = (paise) => `₹${(Number(paise) / 100).toLocaleString('en-IN')}`;

export default function Dashboard() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [equipment, setEquipment] = useState([]);
  const [toReceive, setToReceive] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([
      bookingService.ownerList(),
      equipmentService.mine(),
      ledgerService.mine(),
    ]).then(([b, e, l]) => {
      setBookings(b.bookings);
      setEquipment(e.equipment);
      setToReceive(
        l.entries
          .filter((entry) => String(entry.payee_id) === String(user?.id))
          .reduce((sum, entry) => sum + Number(entry.balance_paise), 0)
      );
    }).catch((err) => setError(err.message));
  }, [user?.id]);

  const pending = bookings.filter((b) => b.status === 'PENDING');
  const active = bookings.filter((b) => ['CONFIRMED', 'IN_PROGRESS'].includes(b.status));
  const completed = bookings.filter((b) => b.status === 'COMPLETED');

  const stats = [
    { label: 'Pending Requests', value: pending.length, to: '/owner/work', color: 'text-amber-600' },
    { label: 'Active Work', value: active.length, to: '/owner/work', color: 'text-purple-700' },
    { label: 'Completed Work', value: completed.length, to: '/owner/work', color: 'text-[#0E5B24]' },
    { label: 'To Receive', value: rupees(toReceive), to: '/owner/ledger', color: 'text-[#0E5B24]' },
  ];

  const quickLinks = [
    { to: '/owner/work', icon: '📋', label: 'Work Pipeline' },
    { to: '/owner/equipment', icon: '🚜', label: 'My Equipment' },
    { to: '/owner/ledger', icon: '📒', label: 'Ledger' },
    { to: '/farmmarket', icon: '🛒', label: 'FarmMarket' },
    { to: '/chatx', icon: '💬', label: 'ChatX' },
  ];

  return (
    <main className="min-h-screen bg-[#F2F6F3] p-4 sm:p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <header>
          <h1 className="text-2xl font-bold text-[#073B18]">Namaskar, {user?.full_name} 🙏</h1>
          <p className="text-sm text-[#728078]">{user?.village}, {user?.district} • Tractor Owner</p>
        </header>

        {error && <div className="bg-red-50 text-red-700 border border-red-200 rounded-lg px-3 py-2 text-sm">{error}</div>}

        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {stats.map((s) => (
            <Link key={s.label} to={s.to}
              className="bg-white border border-[#E1EAE3] rounded-2xl p-4 shadow-sm hover:border-[#0E5B24]">
              <p className="text-sm text-[#728078]">{s.label}</p>
              <p className={`text-2xl font-extrabold ${s.color}`}>{s.value}</p>
            </Link>
          ))}
        </section>

        <nav className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {quickLinks.map((l) => (
            <Link key={l.to} to={l.to}
              className="bg-white border border-[#E1EAE3] rounded-2xl p-4 text-center shadow-sm hover:border-[#0E5B24]">
              <div className="text-3xl">{l.icon}</div>
              <p className="mt-1 text-sm font-semibold text-[#1C2921]">{l.label}</p>
            </Link>
          ))}
        </nav>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#073B18]">My Equipment ({equipment.length})</h2>
          {equipment.length === 0
            ? <p className="text-[#728078]">No equipment added yet.</p>
            : (
              <div className="flex flex-wrap gap-2">
                {equipment.map((e) => (
                  <span key={e.id} className="bg-white border border-[#E1EAE3] rounded-full px-3.5 py-1.5 text-sm font-semibold">
                    🚜 {e.name} • {e.is_available ? 'Available' : 'Unavailable'}
                  </span>
                ))}
              </div>
            )}
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#073B18]">Pending Requests ({pending.length})</h2>
          {pending.length === 0
            ? <p className="text-[#728078]">No pending requests. New booking requests will appear here.</p>
            : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {pending.slice(0, 4).map((b) => (
                  <BookingCard key={b.id} booking={b}
                    personLabel={`Farmer: ${b.farmer_name}, ${b.farmer_village}`}
                    action={
                      <Link to="/owner/work"
                        className="bg-[#0E5B24] text-white font-semibold rounded-lg px-4 py-2 text-sm">
                        Review in Work Pipeline
                      </Link>
                    } />
                ))}
              </div>
            )}
        </section>
      </div>
    </main>
  );
}