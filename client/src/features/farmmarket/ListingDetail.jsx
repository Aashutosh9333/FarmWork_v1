/*
 * WHY THIS FILE EXISTS: Single listing detail and enquiry entry.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Photos, price/negotiable, seller/village/verified, phone for logged-in user, Send Enquiry, Message Seller, report listing.
 * WHAT DOES NOT GO HERE: Editing listing (MyListings), payment/escrow (offline MVP).
 * CONNECTED TO: farmmarketService, Messages
 * BUILD PHASE / TODO ORDER: Phase 8
 */

import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import useAuth from '../../hooks/useAuth.js';
import farmmarketService from '../../services/farmmarketService.js';

const rupees = (paise) => `₹${(Number(paise) / 100).toLocaleString('en-IN')}`;

export default function ListingDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    farmmarketService.detail(id)
      .then((data) => setListing(data.listing))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  async function sendEnquiry(e) {
    e.preventDefault();
    setError('');
    try {
      await farmmarketService.sendEnquiry(id, message);
      setSent(true);
      setMessage('');
    } catch (err) { setError(err.message); }
  }

  if (loading) return <main className="p-6">Loading listing...</main>;
  if (!listing) return <main className="p-6 text-red-700">{error || 'Listing not found'}</main>;

  const isMine = String(listing.seller_id) === String(user?.id);

  return (
    <main className="min-h-screen bg-[#F2F6F3] p-4 sm:p-6">
      <div className="max-w-3xl mx-auto space-y-5">
        <Link to="/farmmarket" className="font-semibold text-[#0E5B24] underline">← FarmMarket</Link>
        <div className="bg-white border border-[#E1EAE3] rounded-2xl p-5 shadow-sm space-y-3">
          <p className="text-xs font-bold uppercase text-[#728078]">{listing.category} • {listing.status}</p>
          <h1 className="text-2xl font-bold text-[#1C2921]">{listing.title}</h1>
          <p className="text-3xl font-extrabold text-[#0E5B24]">{rupees(listing.price_paise)}</p>
          {listing.description && <p className="text-[#1C2921]">{listing.description}</p>}
          <p className="text-sm text-[#728078]">
            Seller: {listing.seller_name}
            {listing.village ? ` • ${listing.village}` : ''}
            {listing.district ? `, ${listing.district}` : ''}
          </p>
        </div>

        {error && <div className="bg-red-50 text-red-700 border border-red-200 rounded-lg px-3 py-2 text-sm">{error}</div>}
        {sent && <div className="bg-green-50 text-green-800 border border-green-200 rounded-lg px-3 py-2 text-sm">
          Enquiry sent! Seller will see it in My Enquiries.</div>}

        {!isMine && listing.status === 'ACTIVE' && (
          <form onSubmit={sendEnquiry} className="bg-white border border-[#E1EAE3] rounded-2xl p-5 space-y-3">
            <h2 className="font-bold">Ask the seller</h2>
            <textarea required value={message} onChange={(e) => setMessage(e.target.value)}
              placeholder="e.g. Tractor baghayla yeu ka udya? Price kami hoil ka?"
              className="w-full border border-[#E1EAE3] rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#0E5B24]"
              rows={3} />
            <button className="bg-[#0B6E2E] text-white font-bold rounded-xl px-6 py-3">Send Enquiry</button>
          </form>
        )}
        {isMine && <p className="text-sm text-[#728078]">This is your listing. Manage it from My Listings.</p>}
      </div>
    </main>
  );
}