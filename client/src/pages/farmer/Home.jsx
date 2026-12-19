/*
 * WHY THIS FILE EXISTS: Farmer dashboard/home.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Weather widget, today's/upcoming work, pending dues summary, quick actions Book/FarmTech/FarmMarket/ChatX.
 * WHAT DOES NOT GO HERE: Booking creation form, ledger detail table.
 * CONNECTED TO: dashboard API, booking/ledger services
 * BUILD PHASE / TODO ORDER: Phase 4-5
 */

import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth.js';
import bookingService from '../../services/bookingService.js';
import BookingCard from '../../components/ui/BookingCard.jsx';

export default function Home() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    bookingService.mine()
      .then((data) => setBookings(data.bookings))
      .catch((err) => setError(err.message));
  }, []);

  const upcoming = bookings.filter((b) => ['PENDING', 'CONFIRMED', 'IN_PROGRESS'].includes(b.status));

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  const quickLinks = [
    { to: '/farmer/book-equipment', icon: '🚜', label: 'Book Equipment' },
    { to: '/farmer/my-work-land', icon: '📋', label: 'My Work & Land' },
    { to: '/farmmarket', icon: '🛒', label: 'FarmMarket' },
    { to: '/farmtech', icon: '🌱', label: 'FarmTech' },
    { to: '/chatx', icon: '💬', label: 'ChatX' },
  ];

  return (
    <main className="min-h-screen bg-[#F2F6F3] p-4 sm:p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <header className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-[#073B18]">Namaskar, {user?.full_name} 🙏</h1>
            <p className="text-sm text-[#728078]">{user?.village}, {user?.district} • Farmer</p>
          </div>
          <button onClick={handleLogout}
            className="bg-white border border-[#E1EAE3] font-semibold rounded-lg px-4 py-2 text-sm">
            Logout
          </button>
        </header>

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
          <h2 className="text-lg font-bold text-[#073B18]">Upcoming Work ({upcoming.length})</h2>
          {error && <div className="bg-red-50 text-red-700 border border-red-200 rounded-lg px-3 py-2 text-sm">{error}</div>}
          {upcoming.length === 0
            ? <p className="text-[#728078]">No upcoming work. Book equipment to get started.</p>
            : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {upcoming.slice(0, 4).map((b) => (
                  <BookingCard key={b.id} booking={b}
                    personLabel={`Owner: ${b.owner_name}, ${b.owner_village}`} />
                ))}
              </div>
            )}
        </section>
      </div>
    </main>
  );
}