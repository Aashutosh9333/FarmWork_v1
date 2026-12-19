/*
 * WHY THIS FILE EXISTS: FarmMarket browse/search page.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Search, category/location/price/condition filters, sort, ListingCard grid, Active listings only from API.
 * WHAT DOES NOT GO HERE: Seller phone on cards, enquiry form (detail).
 * CONNECTED TO: ListingCard, farmmarketService
 * BUILD PHASE / TODO ORDER: Phase 8 FarmMarket
 */

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import farmmarketService from '../../services/farmmarketService.js';

const CATEGORIES = ['', 'TRACTOR', 'EQUIPMENT', 'ANIMAL', 'GRAIN', 'SILAGE', 'OTHER'];
const rupees = (paise) => `₹${(Number(paise) / 100).toLocaleString('en-IN')}`;

export default function Explore() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  async function load() {
    setLoading(true);
    try {
      const data = await farmmarketService.browse({ search, category });
      setListings(data.listings);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, [category]);

  const input = 'border border-[#E1EAE3] rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#0E5B24]';

  return (
    <main className="min-h-screen bg-[#F2F6F3] p-4 sm:p-6">
      <div className="max-w-5xl mx-auto space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-bold text-[#073B18]">🛒 FarmMarket</h1>
          <div className="flex gap-4 text-sm font-semibold">
            <Link to="/farmmarket/create-listing" className="text-[#0E5B24] underline">+ Sell Item</Link>
            <Link to="/farmmarket/my-listings" className="text-[#0E5B24] underline">My Listings</Link>
            <Link to="/farmmarket/my-enquiries" className="text-[#0E5B24] underline">My Enquiries</Link>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tractor, cow, grain..." className={`${input} flex-1`} />
          <select value={category} onChange={(e) => setCategory(e.target.value)} className={input}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c === '' ? 'All categories' : c}</option>
            ))}
          </select>
          <button onClick={load} className="bg-[#0E5B24] text-white font-semibold rounded-lg px-5 py-2.5">Search</button>
        </div>

        {error && <div className="bg-red-50 text-red-700 border border-red-200 rounded-lg px-3 py-2 text-sm">{error}</div>}

        {loading ? <p>Loading listings...</p>
          : listings.length === 0 ? <p className="text-[#728078]">No listings yet. Be the first to sell something.</p>
          : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {listings.map((l) => (
                <Link key={l.id} to={`/farmmarket/listings/${l.id}`}
                  className="bg-white border border-[#E1EAE3] rounded-2xl p-4 shadow-sm space-y-2 hover:border-[#0E5B24] block">
                  <p className="text-xs font-bold uppercase text-[#728078]">{l.category}</p>
                  <h3 className="font-bold text-[#1C2921]">{l.title}</h3>
                  <p className="text-lg font-extrabold text-[#0E5B24]">{rupees(l.price_paise)}</p>
                  <p className="text-sm text-[#728078]">
                    {l.seller_name}{l.village ? ` • ${l.village}` : ''}{l.district ? `, ${l.district}` : ''}
                  </p>
                  <p className="text-xs text-[#728078]">{l.open_enquiries} enquiries</p>
                </Link>
              ))}
            </div>
          )}
      </div>
    </main>
  );
}