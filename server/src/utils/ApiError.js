/*
 * WHY THIS FILE EXISTS: Typed error class services throw with HTTP status + code.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: class ApiError(status,code,message); helpers badRequest/conflict/notFound/forbidden.
 * WHAT DOES NOT GO HERE: Response sending (errorHandler), logging policy.
 * CONNECTED TO: Services, errorHandler
 * BUILD PHASE / TODO ORDER: Phase 1-2
 */

// TODO: implement helpers listed in header.
export default class ApiError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}
