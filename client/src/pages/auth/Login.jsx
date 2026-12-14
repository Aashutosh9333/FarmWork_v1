/*
 * WHY THIS FILE EXISTS: Login screen for all 3 roles.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Mobile+password form, show/hide password, validation, call authService.login, save auth, redirect by role auto-detected, forgot-password note (Admin reset MVP).
 * WHAT DOES NOT GO HERE: Registration fields, password hashing (backend).
 * CONNECTED TO: authService, AuthContext, AppRoutes
 * BUILD PHASE / TODO ORDER: Phase 2 Auth
 */

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth.js';
import { ROLE_HOME } from '../../utils/constants.js';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!/^[6-9]\d{9}$/.test(mobile)) { setError('Enter a valid 10-digit mobile number'); return; }
    if (!password) { setError('Enter your password'); return; }
    setSubmitting(true);
    try {
      const user = await login(mobile, password);
      navigate(ROLE_HOME[user.role] || '/login', { replace: true });
    } catch (err) {
      setError(err.message || 'Login failed. Try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#F2F6F3] flex items-center justify-center p-4">
      <section className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-[#E1EAE3] overflow-hidden">
        <div className="bg-[#073B18] text-white p-6 text-center">
          <h1 className="text-3xl font-bold">FarmWork</h1>
          <p className="text-sm mt-1 text-green-100">Grow Better. Work Smarter.</p>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <h2 className="text-xl font-semibold text-[#1C2921]">Welcome back</h2>
          {error && <div className="bg-red-50 text-red-700 border border-red-200 rounded-lg px-3 py-2 text-sm">{error}</div>}
          <div>
            <label className="block text-sm font-medium mb-1">Mobile Number</label>
            <input value={mobile} onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
              inputMode="numeric" placeholder="9876543210"
              className="w-full border border-[#E1EAE3] rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#0E5B24]" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <div className="relative">
              <input type={showPassword ? 'text' : 'password'} value={password}
                onChange={(e) => setPassword(e.target.value)} placeholder="Your password"
                className="w-full border border-[#E1EAE3] rounded-lg px-3 py-2.5 pr-16 focus:outline-none focus:ring-2 focus:ring-[#0E5B24]" />
              <button type="button" onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-[#0E5B24] font-medium">
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>
          <button disabled={submitting}
            className="w-full bg-[#0E5B24] hover:bg-[#073B18] disabled:opacity-60 text-white font-semibold rounded-lg py-2.5">
            {submitting ? 'Logging in...' : 'Login'}
          </button>
          <p className="text-sm text-center text-[#728078]">
            New to FarmWork? <Link to="/register" className="text-[#0E5B24] font-semibold">Create account</Link>
          </p>
          <p className="text-xs text-center text-[#728078]">Forgot password? Contact Admin for reset.</p>
        </form>
      </section>
    </main>
  );
}