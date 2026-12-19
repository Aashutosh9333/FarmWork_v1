/*
 * WHY THIS FILE EXISTS: Frontend calls for FarmMarket listings and enquiries.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: explore(filters), getListing, create/update listing, markSold/close, sendEnquiry, myEnquiries.
 * WHAT DOES NOT GO HERE: Enquiry/lifecycle rules (backend), ListingCard UI.
 * CONNECTED TO: features/farmmarket
 * BUILD PHASE / TODO ORDER: Phase 8 FarmMarket
 */

import api from './api.js';

export default {
  browse: ({ search, category } = {}) => {
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (category) params.set('category', category);
    const qs = params.toString();
    return api.get(`/farmmarket/listings${qs ? `?${qs}` : ''}`);
  },
  create: (payload) => api.post('/farmmarket/listings', payload),
  mine: () => api.get('/farmmarket/listings/mine'),
  detail: (id) => api.get(`/farmmarket/listings/${id}`),
  changeStatus: (id, status) => api.patch(`/farmmarket/listings/${id}/status`, { status }),
  sendEnquiry: (id, message) => api.post(`/farmmarket/listings/${id}/enquiries`, { message }),
  sentEnquiries: () => api.get('/farmmarket/enquiries/sent'),
  receivedEnquiries: () => api.get('/farmmarket/enquiries/received'),
  closeEnquiry: (id) => api.patch(`/farmmarket/enquiries/${id}/close`),
};
