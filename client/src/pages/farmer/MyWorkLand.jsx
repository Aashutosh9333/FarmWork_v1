/*
 * WHY THIS FILE EXISTS: Merged farmer work + land page per updated structure.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Tabs: My Bookings (Pending/Confirmed/Completed, cancel, review prompt) and My Land (parcels, crops, add land).
 * WHAT DOES NOT GO HERE: Owner work actions, ledger payments detail.
 * CONNECTED TO: BookingCard, booking/land APIs
 * BUILD PHASE / TODO ORDER: Phase 4 Bookings, Phase 6 Land
 */

import { useEffect, useState } from 'react';
import bookingService from '../../services/bookingService.js';
import BookingCard from '../../components/ui/BookingCard.jsx';

export default function MyWorkLand() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function load() {
    setLoading(true);
    try {
      const data = await bookingService.mine();
      setBookings(data.bookings);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  async function cancel(id) {
    try { await bookingService.changeStatus(id, 'CANCELLED'); load(); }
    catch (err) { setError(err.message); }
  }

  return (
    <main className="min-h-screen bg-[#F2F6F3] p-4 sm:p-6">
      <div className="max-w-5xl mx-auto space-y-5">
        <h1 className="text-2xl font-bold text-[#073B18]">My Work & Land</h1>
        {error && <div className="bg-red-50 text-red-700 border border-red-200 rounded-lg px-3 py-2 text-sm">{error}</div>}
        {loading ? <p>Loading bookings...</p>
          : bookings.length === 0 ? <p className="text-[#728078]">No bookings yet. Book equipment to get started.</p>
          : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {bookings.map((b) => (
                <BookingCard key={b.id} booking={b}
                  personLabel={`Owner: ${b.owner_name}, ${b.owner_village}`}
                  action={['PENDING', 'CONFIRMED'].includes(b.status) && (
                    <button onClick={() => cancel(b.id)}
                      className="bg-red-50 text-red-700 border border-red-200 font-semibold rounded-lg px-4 py-2 text-sm">
                      Cancel Booking
                    </button>
                  )} />
              ))}
            </div>
          )}
        <p className="text-sm text-[#728078]">My Land section coming in a later step.</p>
      </div>
    </main>
  );
}