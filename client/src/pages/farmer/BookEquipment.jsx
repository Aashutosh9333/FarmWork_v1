/*
 * WHY THIS FILE EXISTS: Farmer searches and books tractor/equipment.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Filters village/service/date, EquipmentCard list, booking form date/acres/land, submit createBooking, show server price/status.
 * WHAT DOES NOT GO HERE: Owner confirmation, price calculation (server snapshot).
 * CONNECTED TO: EquipmentCard, bookingService
 * BUILD PHASE / TODO ORDER: Phase 4 Bookings
 */

import { useEffect, useState } from 'react';
import equipmentService from '../../services/equipmentService.js';
import EquipmentCard from '../../components/ui/EquipmentCard.jsx';

export default function BookEquipment() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [workType, setWorkType] = useState('');

  async function load() {
    setLoading(true);
    try {
      const data = await equipmentService.browse({ search, workType });
      setList(data.equipment);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, [workType]);

  const input = 'border border-[#E1EAE3] rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#0E5B24]';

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
        {loading ? <p>Loading equipment...</p>
          : list.length === 0 ? <p className="text-[#728078]">No equipment found. Try another search.</p>
          : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {list.map((eq) => (
                <EquipmentCard key={eq.id} equipment={eq} action={
                  <button disabled className="bg-gray-200 text-gray-500 font-semibold rounded-lg px-4 py-2 text-sm">
                    Booking coming in Step 6
                  </button>
                } />
              ))}
            </div>
          )}
      </div>
    </main>
  );
}