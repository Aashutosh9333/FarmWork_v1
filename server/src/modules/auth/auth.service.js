/*
 * WHY THIS FILE EXISTS: Business brain of auth module; all rules/invariants live here.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Register common+role fields in transaction (users + profile + ChatX membership), unique mobile check, bcrypt hash password, login mobile+password with lock after 5 failures, JWT issue, me/change-password, Admin separate login path, forgot-password Admin reset MVP.
 * WHAT DOES NOT GO HERE: HTTP req/res objects, raw SQL strings (repository), UI formatting.
 * CONNECTED TO: controller, repository, other module services, utils/ApiError+money
 * BUILD PHASE / TODO ORDER: Phase 2 Auth - FIRST
 */

// TODO: implement service functions and invariants listed in header.
export {};
