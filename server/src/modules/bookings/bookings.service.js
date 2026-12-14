/*
 * WHY THIS FILE EXISTS: Business brain of bookings module; all rules/invariants live here.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Create booking: farmer-only, cannot book own equipment, land ownership check, price snapshot = active rate x quantity in paise (never client price), double-booking overlap check against confirmed bookings + availability blocks, lifecycle Pending->Confirmed->In Progress->Completed/Cancelled/Rejected, confirm writes availability block in transaction, complete creates ledger obligation, non-participant 404.
 * WHAT DOES NOT GO HERE: HTTP req/res objects, raw SQL strings (repository), UI formatting.
 * CONNECTED TO: controller, repository, other module services, utils/ApiError+money
 * BUILD PHASE / TODO ORDER: Phase 4 Bookings
 */

// TODO: implement service functions and invariants listed in header.
export {};
