/*
 * WHY THIS FILE EXISTS: Farmer order history/status.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Pending/Confirmed/Delivered/Cancelled orders, items/total/payment status, cancel pending, message Kendra.
 * WHAT DOES NOT GO HERE: Kendra confirm/deliver actions (kendra/Orders).
 * CONNECTED TO: farmtechService, Messages
 * BUILD PHASE / TODO ORDER: Phase 7
 */

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import farmtechService from '../../services/farmtechService.js';

const STATUS_STYLE = {
  PLACED: 'bg-amber-100 text-amber-800',
  CONFIRMED: 'bg-blue-100 text-blue-800',
  DELIVERED: 'bg-green-100 text-green-800',
  CANCELLED: 'bg-gray-200 text-gray-600',
};
const rupees = (paise) => `₹${(Number(paise) / 100).toLocaleString('en-IN')}`;

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function load() {
    setLoading(true);
    try {
      const data = await farmtechService.myOrders();
      setOrders(data.orders);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  async function cancel(id) {
    try { await farmtechService.changeOrderStatus(id, 'CANCELLED'); load(); }
    catch (err) { setError(err.message); }
  }

  return (
    <main className="min-h-screen bg-[#F2F6F3] p-4 sm:p-6">
      <div className="max-w-5xl mx-auto space-y-5">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-[#073B18]">My Orders</h1>
          <Link to="/farmtech" className="font-semibold text-[#0E5B24] underline">← Store</Link>
        </div>
        {error && <div className="bg-red-50 text-red-700 border border-red-200 rounded-lg px-3 py-2 text-sm">{error}</div>}
        {loading ? <p>Loading orders...</p>
          : orders.length === 0 ? <p className="text-[#728078]">No orders yet.</p>
          : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {orders.map((o) => (
                <div key={o.id} className="bg-white border border-[#E1EAE3] rounded-2xl p-4 shadow-sm space-y-2">
                  <div className="flex justify-between gap-3">
                    <h3 className="font-bold">Order #{o.id} — {o.kendra_name}</h3>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${STATUS_STYLE[o.status]}`}>{o.status}</span>
                  </div>
                  <ul className="text-sm text-[#1C2921]">
                    {o.items?.map((i) => (
                      <li key={i.productId}>{i.name} × {i.quantity} — {rupees(Number(i.pricePaise) * i.quantity)}</li>
                    ))}
                  </ul>
                  <p className="font-extrabold text-[#0E5B24]">Total: {rupees(o.total_paise)}</p>
                  {o.status === 'PLACED' && (
                    <button onClick={() => cancel(o.id)}
                      className="bg-red-50 text-red-700 border border-red-200 font-semibold rounded-lg px-4 py-2 text-sm">
                      Cancel Order
                    </button>
                  )}
                  {o.status === 'DELIVERED' && (
                    <p className="text-sm text-[#728078]">Amount added to your Ledger.</p>
                  )}
                </div>
              ))}
            </div>
          )}
      </div>
    </main>
  );
}