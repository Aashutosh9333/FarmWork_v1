/*
 * WHY THIS FILE EXISTS: Base API client so every service handles URL/token/errors same way.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: BASE_URL from env, get/post/patch/delete helpers, attach JWT, parse {success,data/error}, throw ApiError with code.
 * WHAT DOES NOT GO HERE: Feature endpoints (separate services), UI toasts (pages).
 * CONNECTED TO: All services, AuthContext token
 * BUILD PHASE / TODO ORDER: Phase 2
 */

const BASE_URL = import.meta.env.VITE_API_URL || '/api';
async function request(path, options = {}) {
  const token = localStorage.getItem('farmwork_token');
  const res = await fetch(BASE_URL + path, { headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }, ...options });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.success === false) throw Object.assign(new Error(json?.error?.message || 'Request failed'), { code: json?.error?.code, status: res.status });
  return json.data;
}
export default { get: p => request(p), post: (p, body) => request(p, { method: 'POST', body: JSON.stringify(body) }), patch: (p, body) => request(p, { method: 'PATCH', body: JSON.stringify(body) }), delete: p => request(p, { method: 'DELETE' }) };
