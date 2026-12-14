/*
 * WHY THIS FILE EXISTS: Language selection helper and translation lookup.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: getLanguage/setLanguage (localStorage), t(key) fallback to English then key.
 * WHAT DOES NOT GO HERE: Translation text itself (mr/hi/en.js), user profile language save (Account API).
 * CONNECTED TO: AuthContext/Account, all UI text
 * BUILD PHASE / TODO ORDER: Phase 2
 */

import mr from './mr.js'; import hi from './hi.js'; import en from './en.js';
const dicts = { mr, hi, en };
export function t(lang, key) { return key.split('.').reduce((o,k)=>o?.[k], dicts[lang]) || key; }
