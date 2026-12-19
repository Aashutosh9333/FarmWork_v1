/*
 * WHY THIS FILE EXISTS: Kendra product and stock management.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Product CRUD, stock-in, adjustment with reason, low-stock level, stock value, movement history.
 * WHAT DOES NOT GO HERE: Farmer catalog/cart, order lifecycle actions.
 * CONNECTED TO: ProductCard, farmtechService
 * BUILD PHASE / TODO ORDER: Phase 7 FarmTech
 */

import { useEffect, useState } from 'react';
import farmtechService from '../../services/farmtechService.js';

const rupees = (paise) => `₹${(Number(paise) / 100).toLocaleString('en-IN')}`;
const EMPTY = { name: '', category: 'FERTILIZER', brand: '', unit: 'BAG', priceRupees: '', stockQty: '' };

export default function Inventory() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState(EMPTY);
  const [stockInputs, setStockInputs] = useState({});

  async function load() {
    setLoading(true);
    try {
      const data = await farmtechService.myProducts();
      setProducts(data.products);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  async function addProduct(e) {
    e.preventDefault();
    setError('');
    try {
      await farmtechService.addProduct({
        name: form.name, category: form.category, brand: form.brand, unit: form.unit,
        pricePaise: Math.round(Number(form.priceRupees) * 100),
        stockQty: Number(form.stockQty) || 0,
      });
      setForm(EMPTY);
      load();
    } catch (err) { setError(err.message); }
  }

  async function addStock(id) {
    const qty = Number(stockInputs[id]);
    if (!qty || qty <= 0) { setError('Enter stock quantity'); return; }
    try {
      await farmtechService.addStock(id, qty);
      setStockInputs((s) => ({ ...s, [id]: '' }));
      load();
    } catch (err) { setError(err.message); }
  }

  const input = 'border border-[#E1EAE3] rounded-lg px-3 py-2.5 w-full focus:outline-none focus:ring-2 focus:ring-[#0E5B24]';

  return (
    <main className="min-h-screen bg-[#F2F6F3] p-4 sm:p-6">
      <div className="max-w-5xl mx-auto space-y-5">
        <h1 className="text-2xl font-bold text-[#073B18]">Inventory</h1>
        {error && <div className="bg-red-50 text-red-700 border border-red-200 rounded-lg px-3 py-2 text-sm">{error}</div>}

        <form onSubmit={addProduct} className="bg-white border border-[#E1EAE3] rounded-2xl p-4 space-y-3">
          <h2 className="font-bold">Add Product</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <input required placeholder="Product name (e.g. DAP Fertilizer 50kg)" value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })} className={input} />
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={input}>
              <option value="FERTILIZER">Fertilizer</option>
              <option value="SEEDS">Seeds</option>
              <option value="PESTICIDE">Pesticide</option>
              <option value="TOOLS">Tools</option>
              <option value="OTHER">Other</option>
            </select>
            <input placeholder="Brand (e.g. IFFCO)" value={form.brand}
              onChange={(e) => setForm({ ...form, brand: e.target.value })} className={input} />
            <select value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} className={input}>
              <option value="BAG">Bag</option>
              <option value="KG">Kg</option>
              <option value="LITRE">Litre</option>
              <option value="PACKET">Packet</option>
              <option value="PIECE">Piece</option>
            </select>
            <input required type="number" min="0" placeholder="Price ₹" value={form.priceRupees}
              onChange={(e) => setForm({ ...form, priceRupees: e.target.value })} className={input} />
            <input type="number" min="0" placeholder="Stock quantity" value={form.stockQty}
              onChange={(e) => setForm({ ...form, stockQty: e.target.value })} className={input} />
          </div>
          <button className="bg-[#0B6E2E] text-white font-bold rounded-xl px-6 py-3">Add Product</button>
        </form>

        {loading ? <p>Loading products...</p>
          : products.length === 0 ? <p className="text-[#728078]">No products yet. Add your first product above.</p>
          : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {products.map((p) => (
                <div key={p.id} className="bg-white border border-[#E1EAE3] rounded-2xl p-4 shadow-sm space-y-2">
                  <p className="text-xs font-bold uppercase text-[#728078]">{p.category}</p>
                  <h3 className="font-bold">{p.name}</h3>
                  <p className="font-extrabold text-[#0E5B24]">{rupees(p.price_paise)} / {p.unit}</p>
                  <p className={`text-sm font-semibold ${p.stock_qty > 0 ? 'text-green-700' : 'text-red-600'}`}>
                    Stock: {p.stock_qty}
                  </p>
                  <div className="flex gap-2">
                    <input type="number" min="1" placeholder="Add qty"
                      value={stockInputs[p.id] || ''}
                      onChange={(e) => setStockInputs((s) => ({ ...s, [p.id]: e.target.value }))}
                      className="border border-[#E1EAE3] rounded-lg px-3 py-2 w-24" />
                    <button onClick={() => addStock(p.id)}
                      className="bg-[#0E5B24] text-white font-semibold rounded-lg px-4 py-2 text-sm">
                      Add Stock
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
      </div>
    </main>
  );
}