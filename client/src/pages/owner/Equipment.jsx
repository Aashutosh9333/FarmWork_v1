/*
 * WHY THIS FILE EXISTS: Owner manages tractors/implements and rate cards.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Add/edit equipment, implements, rate per acre/hour/trip, service radius, working hours, availability blocks, verification status.
 * WHAT DOES NOT GO HERE: Farmer search UI, booking overlap logic (backend).
 * CONNECTED TO: EquipmentCard, equipment API
 * BUILD PHASE / TODO ORDER: Phase 3 Equipment
 */

import { useEffect, useState } from 'react';
import equipmentService from '../../services/equipmentService.js';
import EquipmentCard from '../../components/ui/EquipmentCard.jsx';

export default function Equipment() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '', brand: '', model: '', manufacturingYear: '', implements: '',
    serviceRadiusKm: '', workingHours: '7 AM - 7 PM',
    rotavatorRate: '', ploughRate: '',
  });
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const data = await equipmentService.mine();
      setList(data.equipment);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  function update(field, value) { setForm((p) => ({ ...p, [field]: value })); }

  async function handleAdd(e) {
    e.preventDefault();
    setError('');
    const rateCards = [];
    if (form.rotavatorRate) rateCards.push({ workType: 'ROTAVATOR', ratePaise: Math.round(Number(form.rotavatorRate) * 100), rateUnit: 'PER_ACRE' });
    if (form.ploughRate) rateCards.push({ workType: 'PLOUGH', ratePaise: Math.round(Number(form.ploughRate) * 100), rateUnit: 'PER_ACRE' });
    if (!form.name.trim()) { setError('Equipment name is required'); return; }
    if (rateCards.length === 0) { setError('Enter at least one rate'); return; }
    setSaving(true);
    try {
      await equipmentService.create({
        name: form.name.trim(), brand: form.brand || null, model: form.model || null,
        manufacturingYear: form.manufacturingYear ? Number(form.manufacturingYear) : null,
        implements: form.implements.split(',').map((s) => s.trim()).filter(Boolean),
        serviceRadiusKm: form.serviceRadiusKm ? Number(form.serviceRadiusKm) : null,
        workingHours: form.workingHours || null, rateCards,
      });
      setForm({ name: '', brand: '', model: '', manufacturingYear: '', implements: '', serviceRadiusKm: '', workingHours: '7 AM - 7 PM', rotavatorRate: '', ploughRate: '' });
      await load();
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  }

  async function toggleAvailable(eq) {
    try {
      await equipmentService.update(eq.id, { isAvailable: !eq.is_available });
      await load();
    } catch (err) { setError(err.message); }
  }

  const input = 'w-full border border-[#E1EAE3] rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#0E5B24]';

  return (
    <main className="min-h-screen bg-[#F2F6F3] p-4 sm:p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold text-[#073B18]">My Equipment & Rate Cards</h1>
        {error && <div className="bg-red-50 text-red-700 border border-red-200 rounded-lg px-3 py-2 text-sm">{error}</div>}

        <form onSubmit={handleAdd} className="bg-white rounded-2xl border border-[#E1EAE3] p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <h2 className="sm:col-span-2 font-semibold">Add Equipment</h2>
          <input value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Equipment name e.g. Mahindra 575 DI" className={input} />
          <input value={form.brand} onChange={(e) => update('brand', e.target.value)} placeholder="Brand" className={input} />
          <input value={form.model} onChange={(e) => update('model', e.target.value)} placeholder="Model" className={input} />
          <input type="number" value={form.manufacturingYear} onChange={(e) => update('manufacturingYear', e.target.value)} placeholder="Manufacturing year" className={input} />
          <input value={form.implements} onChange={(e) => update('implements', e.target.value)} placeholder="Implements (comma separated)" className={input} />
          <input type="number" value={form.serviceRadiusKm} onChange={(e) => update('serviceRadiusKm', e.target.value)} placeholder="Service radius (km)" className={input} />
          <input type="number" value={form.rotavatorRate} onChange={(e) => update('rotavatorRate', e.target.value)} placeholder="Rotavator rate ₹/acre" className={input} />
          <input type="number" value={form.ploughRate} onChange={(e) => update('ploughRate', e.target.value)} placeholder="Plough rate ₹/acre" className={input} />
          <button disabled={saving} className="sm:col-span-2 bg-[#0E5B24] hover:bg-[#073B18] disabled:opacity-60 text-white font-semibold rounded-lg py-2.5">
            {saving ? 'Saving...' : 'Add Equipment'}
          </button>
        </form>

        {loading ? <p>Loading equipment...</p>
          : list.length === 0 ? <p className="text-[#728078]">No equipment yet. Add your first tractor above.</p>
          : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {list.map((eq) => (
                <EquipmentCard key={eq.id} equipment={eq} action={
                  <button onClick={() => toggleAvailable(eq)} className="text-sm font-semibold text-[#0E5B24] border border-[#0E5B24] rounded-lg px-3 py-1.5">
                    Mark {eq.is_available ? 'Unavailable' : 'Available'}
                  </button>
                } />
              ))}
            </div>
          )}
      </div>
    </main>
  );
}
