/*
 * WHY THIS FILE EXISTS: FarmTech home: nearby Kendras and categories.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Kendra cards, category shortcuts Seeds/Fertilizers/Pesticides/Tools, offers/announcements later.
 * WHAT DOES NOT GO HERE: Cart checkout, Kendra inventory editing.
 * CONNECTED TO: farmtechService, Products page
 * BUILD PHASE / TODO ORDER: Phase 7 FarmTech
 */

import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import farmtechService from '../../services/farmtechService.js';

const rupees = (paise) => `₹${(Number(paise) / 100).toLocaleString('en-IN')}`;

export default function StoreHome() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState({}); // productId -> quantity
  const [ordering, setOrdering] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const data = await farmtechService.browse({ search });
      setProducts(data.products);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  function setQty(id, qty, stock) {
    const q = Math.max(0, Math.min(Number(qty) || 0, stock));
    setCart((c) => ({ ...c, [id]: q }));
  }

  const cartItems = products.filter((p) => cart[p.id] > 0);
  const cartTotal = cartItems.reduce((sum, p) => sum + Number(p.price_paise) * cart[p.id], 0);

  async function placeOrder() {
    setError('');
    setOrdering(true);
    try {
      await farmtechService.placeOrder(
        cartItems.map((p) => ({ productId: Number(p.id), quantity: cart[p.id] }))
      );
      navigate('/farmtech/my-orders');
    } catch (err) { setError(err.message); }
    finally { setOrdering(false); }
  }

  const input = 'border border-[#E1EAE3] rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#0E5B24]';

  return (
    <main className="min-h-screen bg-[#F2F6F3] p-4 sm:p-6">
      <div className="max-w-5xl mx-auto space-y-5">
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-2xl font-bold text-[#073B18]">🌱 FarmTech Store</h1>
          <Link to="/farmtech/my-orders" className="font-semibold text-[#0E5B24] underline">My Orders</Link>
        </div>

        <div className="flex gap-3">
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search fertilizer, seeds, pesticide..." className={`${input} flex-1`} />
          <button onClick={load} className="bg-[#0E5B24] text-white font-semibold rounded-lg px-5 py-2.5">Search</button>
        </div>

        {error && <div className="bg-red-50 text-red-700 border border-red-200 rounded-lg px-3 py-2 text-sm">{error}</div>}

        {loading ? <p>Loading products...</p>
          : products.length === 0 ? <p className="text-[#728078]">No products yet. Kendra owners will add products soon.</p>
          : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {products.map((p) => (
                <div key={p.id} className="bg-white border border-[#E1EAE3] rounded-2xl p-4 shadow-sm space-y-2">
                  <p className="text-xs font-bold uppercase text-[#728078]">{p.category}</p>
                  <h3 className="font-bold text-[#1C2921]">{p.name}</h3>
                  <p className="text-sm text-[#728078]">
                    {p.brand ? `${p.brand} • ` : ''}{p.shop_name || p.kendra_name}, {p.kendra_village}
                  </p>
                  <p className="text-lg font-extrabold text-[#0E5B24]">
                    {rupees(p.price_paise)} <span className="text-sm font-medium text-[#728078]">/ {p.unit}</span>
                  </p>
                  <p className={`text-sm font-semibold ${p.stock_qty > 0 ? 'text-green-700' : 'text-red-600'}`}>
                    {p.stock_qty > 0 ? `In stock: ${p.stock_qty}` : 'Out of stock'}
                  </p>
                  <div className="flex items-center gap-2 pt-1">
                    <button onClick={() => setQty(p.id, (cart[p.id] || 0) - 1, p.stock_qty)}
                      className="w-9 h-9 rounded-lg border border-[#E1EAE3] font-bold">−</button>
                    <span className="w-8 text-center font-bold">{cart[p.id] || 0}</span>
                    <button onClick={() => setQty(p.id, (cart[p.id] || 0) + 1, p.stock_qty)}
                      className="w-9 h-9 rounded-lg border border-[#E1EAE3] font-bold">+</button>
                  </div>
                </div>
              ))}
            </div>
          )}

        {cartItems.length > 0 && (
          <div className="sticky bottom-20 lg:bottom-4 bg-white border-2 border-[#0E5B24] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center gap-3 shadow-lg">
            <p className="font-bold">
              {cartItems.length} item(s) • Total: <span className="text-[#0E5B24]">{rupees(cartTotal)}</span>
            </p>
            <button onClick={placeOrder} disabled={ordering}
              className="sm:ml-auto bg-[#0B6E2E] text-white font-bold rounded-xl px-6 py-3 disabled:opacity-60">
              {ordering ? 'Placing order...' : 'Place Order'}
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
