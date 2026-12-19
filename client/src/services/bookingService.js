/*
 * WHY THIS FILE EXISTS: Frontend calls for equipment search and booking lifecycle.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: searchEquipment(filters), createBooking, myBookings, confirm/reject/cancel/complete booking.
 * WHAT DOES NOT GO HERE: Price/double-booking rules (backend bookings.service), BookingCard UI.
 * CONNECTED TO: BookEquipment, MyWorkLand, WorkPipeline
 * BUILD PHASE / TODO ORDER: Phase 4 Bookings
 */

import api from './api.js';

export default {
  create: (payload) => api.post('/bookings', payload),
  mine: () => api.get('/bookings/mine'),
  ownerList: () => api.get('/bookings/owner'),
  changeStatus: (id, status) => api.patch(`/bookings/${id}/status`, { status }),
};
