/*
 * WHY THIS FILE EXISTS: Shared frontend constants: roles, statuses, categories, topics.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: ROLES, BOOKING_STATUS, LISTING_CATEGORIES, CHATX_TOPICS, ORDER_STATUS labels.
 * WHAT DOES NOT GO HERE: Secrets, server-only rules, translations (i18n).
 * CONNECTED TO: Pages/features/components
 * BUILD PHASE / TODO ORDER: Phase 2, extend per module
 */

// TODO: implement helpers listed in header; keep pure functions, no API/UI here.
export const ROLES = {
  FARMER: 'FARMER',
  TRACTOR_OWNER: 'TRACTOR_OWNER',
  KENDRA_OWNER: 'KENDRA_OWNER',
  ADMIN: 'ADMIN',
};
export const BUSINESS_ROLES = [ROLES.FARMER, ROLES.TRACTOR_OWNER, ROLES.KENDRA_OWNER];
export const ALL_ROLES = [...BUSINESS_ROLES, ROLES.ADMIN];
export const ROLE_HOME = {
  [ROLES.FARMER]: '/farmer',
  [ROLES.TRACTOR_OWNER]: '/owner',
  [ROLES.KENDRA_OWNER]: '/kendra',
  [ROLES.ADMIN]: '/admin',
};
