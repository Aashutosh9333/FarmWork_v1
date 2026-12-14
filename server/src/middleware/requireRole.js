/*
 * WHY THIS FILE EXISTS: RBAC guard: only allowed roles pass a route.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: requireRole('FARMER') factory, 403 if req.user.role not allowed; Admin rules explicit.
 * WHAT DOES NOT GO HERE: Ownership checks (service layer: own booking/listing/order), authentication (auth.js).
 * CONNECTED TO: Module routes, auth.js
 * BUILD PHASE / TODO ORDER: Phase 2
 */

export default function requireRole(...roles) { return (req,res,next)=> roles.includes(req.user?.role) ? next() : res.status(403).json({success:false,error:{code:'FORBIDDEN',message:'Not allowed'}}); }
