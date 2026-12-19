/*
 * WHY THIS FILE EXISTS: Buyer/seller enquiry inbox.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Sent and received enquiries, status Open/Closed, open message thread, close enquiry.
 * WHAT DOES NOT GO HERE: Listing creation, global ChatX discussion.
 * CONNECTED TO: farmmarketService, Messages
 * BUILD PHASE / TODO ORDER: Phase 8
 */

import { useEffect, useState } from 'react';
import farmmarketService from '../../services/farmmarketService.js';

const rupees = (paise) => `₹${(Number(paise) / 100).toLocaleString('en-IN')}`;

export default function MyEnquiries() {
  const [tab, setTab] = useState('received');
  const [received, setReceived] = useState([]);
  const [sent, setSent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function load() {
    setLoading(true);
    try {
      const [r, s] = await Promise.all([
        farmmarketService.receivedEnquiries(),
        farmmarketService.sentEnquiries(),
      ]);
      setReceived(r.enquiries);
      setSent(s.enquiries);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  async function close(id) {
    try { await farmmarketService.closeEnquiry(id); load(); }
    catch (err) { setError(err.message); }
  }

  const list = tab === 'received' ? received : sent;

  return (
    <main className="min-h-screen bg-[#F2F6F3] p-4 sm:p-6">
      <div className="max-w-5xl mx-auto space-y-5">
        <h1 className="text-2xl font-bold text-[#073B18]">My Enquiries</h1>
        <div className="flex gap-2">
          {[['received', `Received (${received.length})`], ['sent', `Sent (${sent.length})`]].map(([key, label]) => (
            <button key={key} onClick={() => setTab(key)}
              className={`px-4 py-2 rounded-full text-sm font-semibold border ${
                tab === key ? 'bg-[#0E5B24] text-white border-[#0E5B24]' : 'bg-white border-[#E1EAE3]'}`}>
              {label}
            </button>
          ))}
        </div>
        {error && <div className="bg-red-50 text-red-700 border border-red-200 rounded-lg px-3 py-2 text-sm">{error}</div>}
        {loading ? <p>Loading enquiries...</p>
          : list.length === 0 ? <p className="text-[#728078]">No enquiries here yet.</p>
          : (
            <div className="space-y-3">
              {list.map((e) => (
                <div key={e.id} className="bg-white border border-[#E1EAE3] rounded-2xl p-4 shadow-sm space-y-1">
                  <div className="flex justify-between gap-3">
                    <h3 className="font-bold">{e.listing_title} — {rupees(e.listing_price_paise)}</h3>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-gray-100">{e.status}</span>
                  </div>
                  <p className="text-sm">
                    {tab === 'received'
                      ? <>From <b>{e.buyer_name}</b>{e.buyer_village ? `, ${e.buyer_village}` : ''}</>
                      : <>To <b>{e.seller_name}</b></>}
                  </p>
                  <p className="text-[#1C2921]">“{e.message}”</p>
                  {e.status === 'OPEN' && (
                    <button onClick={() => close(e.id)}
                      className="mt-1 bg-white border border-[#E1EAE3] font-semibold rounded-lg px-3 py-1.5 text-sm">
                      Close Enquiry
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
      </div>
    </main>
  );
}