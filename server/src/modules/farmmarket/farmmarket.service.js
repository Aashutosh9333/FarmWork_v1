/*
 * WHY THIS FILE EXISTS: Business brain of farmmarket module; all rules/invariants live here.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Listing CRUD Active/Sold/Closed/Hidden, browse Active only with search/category/location/price/condition filters+sort, phone hidden in browse shown detail logged-in, enquiry rules no-own/no-duplicate-open, mark-sold closes open enquiries in transaction, Admin hide/report handling.
 * WHAT DOES NOT GO HERE: HTTP req/res objects, raw SQL strings (repository), UI formatting.
 * CONNECTED TO: controller, repository, other module services, utils/ApiError+money
 * BUILD PHASE / TODO ORDER: Phase 8 FarmMarket
 */

// TODO: implement service functions and invariants listed in header.
export {};
import * as repo from './farmmarket.repository.js';
import ApiError from '../../utils/ApiError.js';

export async function createListing(user, data) {
  if (!data.title || !data.category)
    throw new ApiError(400, 'VALIDATION', 'Title and category are required');
  if (!Number.isInteger(data.pricePaise) || data.pricePaise < 0)
    throw new ApiError(400, 'VALIDATION', 'Price must be non-negative paise');
  return repo.createListing(user, data);
}

export const browse = (filters) => repo.browse(filters);
export const myListings = (sellerId) => repo.listMine(sellerId);

export async function getListing(id) {
  const listing = await repo.findById(id);
  if (!listing) throw new ApiError(404, 'LISTING_NOT_FOUND', 'Listing not found');
  return listing;
}

export async function changeListingStatus(user, id, status) {
  const listing = await getListing(id);
  if (String(listing.seller_id) !== String(user.id))
    throw new ApiError(404, 'LISTING_NOT_FOUND', 'Listing not found');
  if (!['SOLD', 'REMOVED'].includes(status))
    throw new ApiError(400, 'VALIDATION', 'Status must be SOLD or REMOVED');
  if (listing.status !== 'ACTIVE')
    throw new ApiError(409, 'ALREADY_CLOSED', 'This listing is already closed');
  return repo.updateStatus(id, status);
}

export async function sendEnquiry(user, listingId, message) {
  const listing = await getListing(listingId);
  if (listing.status !== 'ACTIVE')
    throw new ApiError(409, 'LISTING_CLOSED', 'This listing is no longer active');
  if (String(listing.seller_id) === String(user.id))
    throw new ApiError(400, 'OWN_LISTING', 'You cannot enquire on your own listing');
  if (!message || !message.trim())
    throw new ApiError(400, 'VALIDATION', 'Message is required');
  return repo.createEnquiry(listingId, user.id, message.trim());
}

export const sentEnquiries = (userId) => repo.enquiriesSent(userId);
export const receivedEnquiries = (userId) => repo.enquiriesReceived(userId);

export async function closeEnquiry(user, enquiryId) {
  const enquiry = await repo.findEnquiryById(enquiryId);
  if (!enquiry) throw new ApiError(404, 'ENQUIRY_NOT_FOUND', 'Enquiry not found');
  const listing = await repo.findById(enquiry.listing_id);
  const isBuyer = String(enquiry.buyer_id) === String(user.id);
  const isSeller = String(listing.seller_id) === String(user.id);
  if (!isBuyer && !isSeller)
    throw new ApiError(404, 'ENQUIRY_NOT_FOUND', 'Enquiry not found');
  return repo.closeEnquiry(enquiryId);
}