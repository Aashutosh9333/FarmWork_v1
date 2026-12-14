/*
 * WHY THIS FILE EXISTS: Wraps async controllers so errors reach errorHandler.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Return promise catch(next) wrapper; controllers stay clean.
 * WHAT DOES NOT GO HERE: Business logic, validation.
 * CONNECTED TO: All controllers, errorHandler
 * BUILD PHASE / TODO ORDER: Phase 2
 */

// TODO: implement helpers listed in header.
export default function asyncHandler(fn) {
  return (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
}