/*
 * WHY THIS FILE EXISTS: Farmer searches and books tractor/equipment.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Filters village/service/date, EquipmentCard list, booking form date/acres/land, submit createBooking, show server price/status.
 * WHAT DOES NOT GO HERE: Owner confirmation, price calculation (server snapshot).
 * CONNECTED TO: EquipmentCard, bookingService
 * BUILD PHASE / TODO ORDER: Phase 4 Bookings
 */

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import equipmentService from '../../services/equipmentService.js';
import bookingService from '../../services/bookingService.js';
import EquipmentCard from '../../components/ui/EquipmentCard.jsx';

export default function BookEquipment() {
  const navigate = useNavigate();
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [workType, setWorkType] = useState('');
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ workType: '', scheduledDate: '', startTime: '08:00', endTime: '12:00', quantity: 1, farmerNote: '' });
  const [submitting, setSubmitting] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const data = await equipmentService.browse({ search, workType });
      setList(data.equipment);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, [workType]);

  function openBooking(eq) {
    setSelected(eq);
    setError('');
    setForm((f) => ({ ...f, workType: eq.rate_cards?.[0]?.workType || '' }));
  }

  const rateCard = selected?.rate_cards?.find((r) => r.workType === form.workType);
const estimate = rateCard ? (Number(rateCard.ratePaise) / 100) * Number(form.quantity || 0) : 0;
  async function submitBooking(e) {
    e.preventDefault();
    setError('');
    if (!form.scheduledDate) { setError('Select a date'); return; }
    if (form.endTime <= form.startTime) { setError('End time must be after start time'); return; }
    setSubmitting(true);
    try {
      await bookingService.create({
        equipmentId: Number(selected.id),
        workType: form.workType,
        rateUnit: rateCard.rateUnit,
        quantity: Number(form.quantity),
        scheduledDate: form.scheduledDate,
        startTime: form.startTime,
        endTime: form.endTime,
        farmerNote: form.farmerNote,
      });
      navigate('/farmer/my-work-land');
    } catch (err) { setError(err.message); }
    finally { setSubmitting(false); }
  }

  const input = 'border border-[#E1EAE3] rounded-lg px-3 py-2.5 w-full focus:outline-none focus:ring-2 focus:ring-[#0E5B24]';

  return (
    <main className="min-h-screen bg-[#F2F6F3] p-4 sm:p-6">
      <div className="max-w-5xl mx-auto space-y-5">
        <h1 className="text-2xl font-bold text-[#073B18]">Book Equipment</h1>
        <div className="flex flex-col sm:flex-row gap-3">
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tractor or brand" className={`${input} flex-1`} />
          <select value={workType} onChange={(e) => setWorkType(e.target.value)} className={input}>
            <option value="">All work types</option>
            <option value="ROTAVATOR">Rotavator</option>
            <option value="PLOUGH">Plough</option>
          </select>
          <button onClick={load} className="bg-[#0E5B24] text-white font-semibold rounded-lg px-5 py-2.5">Search</button>
        </div>
        {error && <div className="bg-red-50 text-red-700 border border-red-200 rounded-lg px-3 py-2 text-sm">{error}</div>}

        {selected && (
          <form onSubmit={submitBooking} className="bg-white border-2 border-[#0E5B24] rounded-2xl p-4 sm:p-5 space-y-3">
            <div className="flex justify-between items-start">
              <h2 className="font-bold text-lg">Book {selected.name}</h2>
              <button type="button" onClick={() => setSelected(null)} className="text-sm text-[#728078]">✕ Close</button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <label className="text-sm">Work type
                <select value={form.workType} onChange={(e) => setForm({ ...form, workType: e.target.value })} className={input}>
                  {selected.rate_cards?.map((r) => (
  <option key={r.workType} value={r.workType}>
    {r.workType} — ₹{Number(r.ratePaise) / 100}/acre
  </option>
))}
                </select>
              </label>
              <label className="text-sm">Date
                <input type="date" value={form.scheduledDate}
                  onChange={(e) => setForm({ ...form, scheduledDate: e.target.value })} className={input} />
              </label>
              <label className="text-sm">Acres
                <input type="number" min="0.5" step="0.5" value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: e.target.value })} className={input} />
              </label>
              <label className="text-sm">Start time
                <input type="time" value={form.startTime}
                  onChange={(e) => setForm({ ...form, startTime: e.target.value })} className={input} />
              </label>
              <label className="text-sm">End time
                <input type="time" value={form.endTime}
                  onChange={(e) => setForm({ ...form, endTime: e.target.value })} className={input} />
              </label>
              <label className="text-sm">Note (optional)
                <input value={form.farmerNote} placeholder="e.g. Soybean field, near borewell"
                  onChange={(e) => setForm({ ...form, farmerNote: e.target.value })} className={input} />
              </label>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <p className="font-bold text-[#0E5B24]">Estimated total: ₹{estimate.toLocaleString('en-IN')}</p>
              <button disabled={submitting}
                className="bg-[#0B6E2E] text-white font-bold rounded-xl px-6 py-3 disabled:opacity-60">
                {submitting ? 'Booking...' : 'Confirm Booking'}
              </button>
            </div>
          </form>
        )}

        {loading ? <p>Loading equipment...</p>
          : list.length === 0 ? <p className="text-[#728078]">No equipment found. Try another search.</p>
          : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {list.map((eq) => (
                <EquipmentCard key={eq.id} equipment={eq} action={
                  <button onClick={() => openBooking(eq)}
                    className="bg-[#0E5B24] text-white font-semibold rounded-lg px-4 py-2 text-sm">
                    Book Now
                  </button>
                } />
              ))}
            </div>
          )}
      </div>
    </main>
  );
}