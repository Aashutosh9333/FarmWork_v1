/*
 * WHY THIS FILE EXISTS: Frontend calls for register/login/account auth.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: register(payload), login(mobile,password), me(), logout(), changePassword(); return data to AuthContext/pages.
 * WHAT DOES NOT GO HERE: Password hashing/JWT creation (backend), form UI.
 * CONNECTED TO: pages/auth, AuthContext, server auth module
 * BUILD PHASE / TODO ORDER: Phase 2 Auth
 */

import api from './api.js';

export default {
  register: (payload) => api.post('/auth/register', payload),
  login: (mobile, password) => api.post('/auth/login', { mobile, password }),
  me: () => api.get('/auth/me'),
};
