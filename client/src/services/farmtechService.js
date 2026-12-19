/*
 * WHY THIS FILE EXISTS: Frontend calls for FarmTech catalog, cart checkout, orders, Kendra inventory.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: getKendras, getProducts, placeOrder, myOrders, confirm/deliver/cancel, inventory CRUD/stock-in.
 * WHAT DOES NOT GO HERE: Stock reserve/delivery transaction (backend), cart state (CartContext).
 * CONNECTED TO: features/farmtech, Kendra Orders/Inventory
 * BUILD PHASE / TODO ORDER: Phase 7 FarmTech
 */

import api from './api.js';

export default {
  browse: ({ search, category } = {}) => {
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (category) params.set('category', category);
    const qs = params.toString();
    return api.get(`/farmtech/products${qs ? `?${qs}` : ''}`);
  },
  myProducts: () => api.get('/farmtech/products/mine'),
  addProduct: (payload) => api.post('/farmtech/products', payload),
  addStock: (id, quantity) => api.patch(`/farmtech/products/${id}/stock`, { quantity }),
  placeOrder: (items) => api.post('/farmtech/orders', { items }),
  myOrders: () => api.get('/farmtech/orders/mine'),
  kendraOrders: () => api.get('/farmtech/orders/kendra'),
  changeOrderStatus: (id, status) => api.patch(`/farmtech/orders/${id}/status`, { status }),
};