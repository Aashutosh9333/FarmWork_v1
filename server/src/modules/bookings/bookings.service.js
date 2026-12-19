/*
 * WHY THIS FILE EXISTS: Business brain of bookings module; all rules/invariants live here.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Create booking: farmer-only, cannot book own equipment, land ownership check, price snapshot = active rate x quantity in paise (never client price), double-booking overlap check against confirmed bookings + availability blocks, lifecycle Pending->Confirmed->In Progress->Completed/Cancelled/Rejected, confirm writes availability block in transaction, complete creates ledger obligation, non-participant 404.
 * WHAT DOES NOT GO HERE: HTTP req/res objects, raw SQL strings (repository), UI formatting.
 * CONNECTED TO: controller, repository, other module services, utils/ApiError+money
 * BUILD PHASE / TODO ORDER: Phase 4 Bookings
 */

// TODO: implement service functions and invariants listed in header.
import { withTransaction } from '../../config/db.js';
import ApiError from '../../utils/ApiError.js';
import * as repo from './bookings.repository.js';
import * as ledgerRepo from '../ledger/ledger.repository.js';

export async function createBooking(farmerId, data) {
  const { equipmentId, workType, rateUnit = 'PER_ACRE', quantity, scheduledDate, startTime, endTime, farmerNote } = data;
  if (!equipmentId || !workType || !quantity || !scheduledDate || !startTime || !endTime)
    throw new ApiError(400, 'VALIDATION_ERROR', 'equipmentId, workType, quantity, scheduledDate, startTime, endTime are required');
  if (!(Number(quantity) > 0)) throw new ApiError(400, 'VALIDATION_ERROR', 'Quantity must be more than 0');
  if (endTime <= startTime) throw new ApiError(400, 'VALIDATION_ERROR', 'End time must be after start time');

  const bookingId = await withTransaction(async (client) => {
    const equipment = await repo.findEquipmentForUpdate(client, equipmentId);
    if (!equipment) throw new ApiError(404, 'EQUIPMENT_NOT_FOUND', 'Equipment not found');
    if (!equipment.is_available) throw new ApiError(409, 'EQUIPMENT_UNAVAILABLE', 'This equipment is currently unavailable');

    const rateCard = await repo.findRateCard(client, equipmentId, workType, rateUnit);
    if (!rateCard) throw new ApiError(400, 'RATE_NOT_FOUND', 'No rate card for this work type');

    const overlap = await repo.findOverlap(client, equipmentId, scheduledDate, startTime, endTime);
    if (overlap) throw new ApiError(409, 'EQUIPMENT_TIME_UNAVAILABLE', 'This equipment is already booked for that time');

    const totalPaise = Math.round(Number(rateCard.rate_paise) * Number(quantity));
    return repo.createBooking(client, {
      farmerId, ownerId: equipment.owner_id, equipmentId, workType, rateUnit,
      ratePaiseSnapshot: rateCard.rate_paise, quantity, totalPaise,
      scheduledDate, startTime, endTime, farmerNote: farmerNote || null,
    });
  });
  return repo.findById(bookingId);
}

export async function listMine(farmerId) { return repo.listForFarmer(farmerId); }
export async function listOwner(ownerId) { return repo.listForOwner(ownerId); }

const OWNER_TRANSITIONS = {
  PENDING: ['CONFIRMED', 'REJECTED'],
  CONFIRMED: ['IN_PROGRESS', 'CANCELLED'],
  IN_PROGRESS: ['COMPLETED'],
};

export async function changeStatus(user, bookingId, nextStatus) {
  const booking = await repo.findById(bookingId);
  if (!booking) throw new ApiError(404, 'BOOKING_NOT_FOUND', 'Booking not found');

  if (user.role === 'TRACTOR_OWNER') {
    if (String(booking.owner_id) !== String(user.id))
      throw new ApiError(404, 'BOOKING_NOT_FOUND', 'Booking not found');
    const allowed = OWNER_TRANSITIONS[booking.status] || [];
    if (!allowed.includes(nextStatus))
      throw new ApiError(409, 'INVALID_STATUS_CHANGE', `Cannot move booking from ${booking.status} to ${nextStatus}`);
  } else if (user.role === 'FARMER') {
    if (String(booking.farmer_id) !== String(user.id))
      throw new ApiError(404, 'BOOKING_NOT_FOUND', 'Booking not found');
    if (nextStatus !== 'CANCELLED' || !['PENDING', 'CONFIRMED'].includes(booking.status))
      throw new ApiError(409, 'INVALID_STATUS_CHANGE', 'Farmer can only cancel a pending or confirmed booking');
  } else {
    throw new ApiError(403, 'FORBIDDEN', 'Not allowed');
  }
  const updated = await repo.updateStatus(bookingId, nextStatus);
if (nextStatus === 'COMPLETED') {
  await ledgerRepo.createEntryForBooking(updated);
}
return updated;
}