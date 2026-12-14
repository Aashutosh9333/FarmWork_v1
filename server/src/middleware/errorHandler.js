/*
 * WHY THIS FILE EXISTS: Central error response so API errors are consistent.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Catch ApiError/unknown errors, log server-side, respond {success:false,error:{code,message}}, correct HTTP status.
 * WHAT DOES NOT GO HERE: Business decisions/throwing domain errors (services throw ApiError).
 * CONNECTED TO: app.js, utils/ApiError.js, all controllers
 * BUILD PHASE / TODO ORDER: Phase 1 starter
 */

export default function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ success: false, error: { code: err.code || 'SERVER_ERROR', message: err.message || 'Server error' } });
}
