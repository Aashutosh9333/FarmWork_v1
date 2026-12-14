/*
 * WHY THIS FILE EXISTS: Business brain of farmtech module; all rules/invariants live here.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Kendra product CRUD, append-only stock movements STOCK_IN/RESERVE/RELEASE/SALE/ADJUSTMENT with balanceAfter, available=physical-reserved never negative, catalog search, one order=one Kendra, server totals + item price snapshots, confirm reserves, deliver ONE transaction stock SALE + ledger pair, cancel/reject releases.
 * WHAT DOES NOT GO HERE: HTTP req/res objects, raw SQL strings (repository), UI formatting.
 * CONNECTED TO: controller, repository, other module services, utils/ApiError+money
 * BUILD PHASE / TODO ORDER: Phase 7 FarmTech
 */

// TODO: implement service functions and invariants listed in header.
export {};
