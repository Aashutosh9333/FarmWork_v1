/*
 * WHY THIS FILE EXISTS: Owner booking pipeline in one screen.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Stage tabs Requests/Confirmed/In Progress/Completed with counts; confirm/reject/start/complete/cancel actions via BookingCard.
 * WHAT DOES NOT GO HERE: Farmer booking creation, ledger settlement detail.
 * CONNECTED TO: BookingCard, bookingService
 * BUILD PHASE / TODO ORDER: Phase 4 Bookings
 */

import { useEffect, useState } from 'react';
import bookingService from '../../services/bookingService.js';
import BookingCard from '../../components/ui/BookingCard.jsx';

const TABS = ['ALL', 'PENDING', 'CONFIRMED', 'IN_PROGRESS', 'COMPLETED'];

export default function WorkPipeline() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tab, setTab] = useState('ALL');

  async function load() {
    setLoading(true);
    try {
      const data = await bookingService.ownerList();
      setBookings(data.bookings);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  async function act(id, status) {
    try { await bookingService.changeStatus(id, status); load(); }
    catch (err) { setError(err.message); }
  }

  const btn = 'font-semibold rounded-lg px-4 py-2 text-sm text-white';
  function actions(b) {
    if (b.status === 'PENDING') return (<>
      <button onClick={() => act(b.id, 'CONFIRMED')} className={`${btn} bg-[#0E5B24]`}>Confirm</button>
      <button onClick={() => act(b.id, 'REJECTED')} className={`${btn} bg-red-600`}>Reject</button>
    </>);
    if (b.status === 'CONFIRMED') return (
      <button onClick={() => act(b.id, 'IN_PROGRESS')} className={`${btn} bg-purple-700`}>Start Work</button>);
    if (b.status === 'IN_PROGRESS') return (
      <button onClick={() => act(b.id, 'COMPLETED')} className={`${btn} bg-[#0B6E2E]`}>Complete Work</button>);
    return null;
  }

  const visible = tab === 'ALL' ? bookings : bookings.filter((b) => b.status === tab);

  return (
    <main className="min-h-screen bg-[#F2F6F3] p-4 sm:p-6">
      <div className="max-w-5xl mx-auto space-y-5">
        <h1 className="text-2xl font-bold text-[#073B18]">Work Pipeline</h1>
        <div className="flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-3.5 py-1.5 rounded-full text-sm font-semibold border ${
                tab === t ? 'bg-[#0E5B24] text-white border-[#0E5B24]' : 'bg-white text-[#1C2921] border-[#E1EAE3]'}`}>
              {t.replace('_', ' ')} ({t === 'ALL' ? bookings.length : bookings.filter((b) => b.status === t).length})
            </button>
          ))}
        </div>
        {error && <div className="bg-red-50 text-red-700 border border-red-200 rounded-lg px-3 py-2 text-sm">{error}</div>}
        {loading ? <p>Loading bookings...</p>
          : visible.length === 0 ? <p className="text-[#728078]">No bookings in this stage.</p>
          : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {visible.map((b) => (
                <BookingCard key={b.id} booking={b}
                  personLabel={`Farmer: ${b.farmer_name}, ${b.farmer_village}`}
                  action={actions(b)} />
              ))}
            </div>
          )}
      </div>
    </main>
  );
}