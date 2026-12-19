/*
 * WHY THIS FILE EXISTS: Seller manages own listings.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Active/Sold/Closed tabs, edit, mark sold, close/reopen, enquiry count per listing.
 * WHAT DOES NOT GO HERE: Other sellers' listings, Admin hide action.
 * CONNECTED TO: ListingCard, farmmarketService
 * BUILD PHASE / TODO ORDER: Phase 8
 */

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import farmmarketService from '../../services/farmmarketService.js';

const rupees = (paise) => `₹${(Number(paise) / 100).toLocaleString('en-IN')}`;

export default function MyListings() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function load() {
    setLoading(true);
    try {
      const data = await farmmarketService.mine();
      setListings(data.listings);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  async function act(id, status) {
    try { await farmmarketService.changeStatus(id, status); load(); }
    catch (err) { setError(err.message); }
  }

  return (
    <main className="min-h-screen bg-[#F2F6F3] p-4 sm:p-6">
      <div className="max-w-5xl mx-auto space-y-5">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-[#073B18]">My Listings</h1>
          <Link to="/farmmarket/create-listing" className="font-semibold text-[#0E5B24] underline">+ Sell Item</Link>
        </div>
        {error && <div className="bg-red-50 text-red-700 border border-red-200 rounded-lg px-3 py-2 text-sm">{error}</div>}
        {loading ? <p>Loading listings...</p>
          : listings.length === 0 ? <p className="text-[#728078]">No listings yet.</p>
          : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {listings.map((l) => (
                <div key={l.id} className="bg-white border border-[#E1EAE3] rounded-2xl p-4 shadow-sm space-y-2">
                  <p className="text-xs font-bold uppercase text-[#728078]">{l.category} • {l.status}</p>
                  <h3 className="font-bold">{l.title}</h3>
                  <p className="font-extrabold text-[#0E5B24]">{rupees(l.price_paise)}</p>
                  <p className="text-sm text-[#728078]">{l.open_enquiries} open enquiries</p>
                  {l.status === 'ACTIVE' && (
                    <div className="flex gap-2 pt-1">
                      <button onClick={() => act(l.id, 'SOLD')}
                        className="bg-[#0B6E2E] text-white font-semibold rounded-lg px-4 py-2 text-sm">Mark Sold</button>
                      <button onClick={() => act(l.id, 'REMOVED')}
                        className="bg-red-50 text-red-700 border border-red-200 font-semibold rounded-lg px-4 py-2 text-sm">Remove</button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
      </div>
    </main>
  );
}