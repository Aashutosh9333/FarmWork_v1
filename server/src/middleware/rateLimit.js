/*
 * WHY THIS FILE EXISTS: Protects login and spam-sensitive endpoints.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Limit attempts by IP/mobile, login lock support 423 after repeated failures, ChatX/listing post limits, 429 response.
 * WHAT DOES NOT GO HERE: Account lock state authority (auth service/DB), captcha UI.
 * CONNECTED TO: Auth routes, ChatX/FarmMarket create routes
 * BUILD PHASE / TODO ORDER: Phase 2, tune later
 */

export default function middleware(req, res, next) { next(); } // TODO implement per header
