/*
 * WHY THIS FILE EXISTS: Create sell listing form.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Category, title, price, negotiable, condition, photos with compression, description, village/taluka/district; validation + submit.
 * WHAT DOES NOT GO HERE: Admin moderation, buyer enquiry logic.
 * CONNECTED TO: farmmarketService, Input/Button
 * BUILD PHASE / TODO ORDER: Phase 8
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth.js';
import farmmarketService from '../../services/farmmarketService.js';

export default function CreateListing() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '', category: 'TRACTOR', description: '', priceRupees: '',
    village: user?.village || '', district: user?.district || '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await farmmarketService.create({
        title: form.title, category: form.category, description: form.description,
        pricePaise: Math.round(Number(form.priceRupees) * 100),
        village: form.village, district: form.district,
      });
      navigate('/farmmarket/my-listings');
    } catch (err) { setError(err.message); }
    finally { setSubmitting(false); }
  }

  const input = 'border border-[#E1EAE3] rounded-lg px-3 py-2.5 w-full focus:outline-none focus:ring-2 focus:ring-[#0E5B24]';

  return (
    <main className="min-h-screen bg-[#F2F6F3] p-4 sm:p-6">
      <div className="max-w-3xl mx-auto space-y-5">
        <h1 className="text-2xl font-bold text-[#073B18]">Sell an Item</h1>
        {error && <div className="bg-red-50 text-red-700 border border-red-200 rounded-lg px-3 py-2 text-sm">{error}</div>}
        <form onSubmit={submit} className="bg-white border border-[#E1EAE3] rounded-2xl p-5 space-y-3">
          <input required placeholder="Title (e.g. Mahindra 575 DI 2019 model)" value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })} className={input} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={input}>
              <option value="TRACTOR">Tractor</option>
              <option value="EQUIPMENT">Equipment</option>
              <option value="ANIMAL">Animal</option>
              <option value="GRAIN">Grain</option>
              <option value="SILAGE">Silage</option>
              <option value="OTHER">Other</option>
            </select>
            <input required type="number" min="0" placeholder="Price ₹" value={form.priceRupees}
              onChange={(e) => setForm({ ...form, priceRupees: e.target.value })} className={input} />
            <input placeholder="Village" value={form.village}
              onChange={(e) => setForm({ ...form, village: e.target.value })} className={input} />
            <input placeholder="District" value={form.district}
              onChange={(e) => setForm({ ...form, district: e.target.value })} className={input} />
          </div>
          <textarea placeholder="Description — condition, year, reason for selling..."
            value={form.description} rows={4}
            onChange={(e) => setForm({ ...form, description: e.target.value })} className={input} />
          <button disabled={submitting}
            className="bg-[#0B6E2E] text-white font-bold rounded-xl px-6 py-3 disabled:opacity-60">
            {submitting ? 'Posting...' : 'Post Listing'}
          </button>
        </form>
      </div>
    </main>
  );
}