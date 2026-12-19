/*
 * WHY THIS FILE EXISTS: Kendra seller order management.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Order tabs Pending/Confirmed/Delivered/Cancelled; confirm (reserve stock), deliver (transaction), reject; buyer/payment status.
 * WHAT DOES NOT GO HERE: Farmer checkout, stock master editing (Inventory).
 * CONNECTED TO: farmtechService, ledger summary
 * BUILD PHASE / TODO ORDER: Phase 7 FarmTech
 */

import { useEffect, useState } from 'react';
import farmtechService from '../../services/farmtechService.js';

const STATUS_STYLE = {
  PLACED: 'bg-amber-100 text-amber-800',
  CONFIRMED: 'bg-blue-100 text-blue-800',
  DELIVERED: 'bg-green-100 text-green-800',
  CANCELLED: 'bg-gray-200 text-gray-600',
};
const rupees = (paise) => `₹${(Number(paise) / 100).toLocaleString('en-IN')}`;

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function load() {
    setLoading(true);
    try {
      const data = await farmtechService.kendraOrders();
      setOrders(data.orders);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  async function act(id, status) {
    try { await farmtechService.changeOrderStatus(id, status); load(); }
    catch (err) { setError(err.message); }
  }

  const btn = 'font-semibold rounded-lg px-4 py-2 text-sm text-white';

  return (
    <main className="min-h-screen bg-[#F2F6F3] p-4 sm:p-6">
      <div className="max-w-5xl mx-auto space-y-5">
        <h1 className="text-2xl font-bold text-[#073B18]">Orders</h1>
        {error && <div className="bg-red-50 text-red-700 border border-red-200 rounded-lg px-3 py-2 text-sm">{error}</div>}
        {loading ? <p>Loading orders...</p>
          : orders.length === 0 ? <p className="text-[#728078]">No orders yet.</p>
          : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {orders.map((o) => (
                <div key={o.id} className="bg-white border border-[#E1EAE3] rounded-2xl p-4 shadow-sm space-y-2">
                  <div className="flex justify-between gap-3">
                    <h3 className="font-bold">Order #{o.id} — {o.farmer_name}</h3>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${STATUS_STYLE[o.status]}`}>{o.status}</span>
                  </div>
                  <ul className="text-sm">
                    {o.items?.map((i) => (
                      <li key={i.productId}>{i.name} × {i.quantity} — {rupees(Number(i.pricePaise) * i.quantity)}</li>
                    ))}
                  </ul>
                  <p className="font-extrabold text-[#0E5B24]">Total: {rupees(o.total_paise)}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {o.status === 'PLACED' && (<>
                      <button onClick={() => act(o.id, 'CONFIRMED')} className={`${btn} bg-[#0E5B24]`}>Confirm Order</button>
                      <button onClick={() => act(o.id, 'CANCELLED')} className={`${btn} bg-red-600`}>Cancel</button>
                    </>)}
                    {o.status === 'CONFIRMED' && (
                      <button onClick={() => act(o.id, 'DELIVERED')} className={`${btn} bg-[#0B6E2E]`}>Mark Delivered</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
      </div>
    </main>
  );
}