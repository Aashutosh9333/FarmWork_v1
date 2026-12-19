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
import farmworkLogo from '../../assets/images/farmwork-logo.svg';
import loginHero from '../../assets/images/login-hero.webp';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [mobile, setMobile] = useState(() => localStorage.getItem('farmwork_remember_mobile') || '');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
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
      if (rememberMe) localStorage.setItem('farmwork_remember_mobile', mobile);
      else localStorage.removeItem('farmwork_remember_mobile');
      navigate(ROLE_HOME[user.role] || '/login', { replace: true });
    } catch (err) {
      setError(err.message || 'Login failed. Try again.');
    } finally {
      setSubmitting(false);
    }
  }

  const features = [
    { icon: '🌱', label: 'Smart Farming' },
    { icon: '🚜', label: 'Rental Tractors' },
    { icon: '🏪', label: 'Agri Support' },
  ];

  return (
    <main className="min-h-dvh bg-gradient-to-b from-sky-100 via-[#F2F6F3] to-green-100 lg:grid lg:grid-cols-2">
      {/* Left hero — desktop var motha, mobile var compact */}
      <section className="relative overflow-hidden px-5 pt-6 pb-4 sm:px-10 lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div>
          <img src={farmworkLogo} alt="FarmWork — Grow Better. Work Smarter." className="h-14 sm:h-16 lg:h-20 w-auto" />
          <h1 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-[#073B18]">
            Join FarmWork
            <span className="block text-[#0E8A1E]">Grow Your Business</span>
          </h1>
          <p className="mt-3 max-w-md text-sm sm:text-base font-medium text-[#1C2921]">
            Connect with Farmers, Tractor Owners and Krishi Kendra Services
          </p>
          <div className="mt-5 hidden sm:flex gap-8">
            {features.map((f) => (
              <div key={f.label} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-2xl">{f.icon}</div>
                <p className="mt-1 text-xs font-semibold text-[#1C2921]">{f.label}</p>
              </div>
            ))}
          </div>
        </div>
        <img src={loginHero} alt="Farmer in a green field"
          className="mt-6 hidden lg:block h-72 w-full rounded-3xl object-cover object-top shadow-lg" />
        <p className="mt-4 hidden lg:block text-lg font-bold italic text-[#073B18]">
          Together for a <span className="text-[#B8860B]">Prosperous Agriculture</span>
        </p>
      </section>

      {/* Right form card */}
      <section className="flex items-center justify-center px-4 pb-8 sm:px-8 lg:p-12">
        <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl border border-[#E1EAE3] sm:p-8">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-3xl">🔒</div>
          <h2 className="mt-4 text-center text-3xl font-extrabold text-[#1C2921]">Welcome Back</h2>
          <p className="mt-1 text-center text-sm text-[#728078]">Login to your FarmWork account</p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>
            )}
            <div>
              <label className="mb-1 block text-sm font-medium">Mobile Number *</label>
              <input value={mobile} 
              inputMode="numeric" 
              placeholder="Enter your mobile number"
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                className="w-full rounded-xl border border-[#B9D8C0] px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0E5B24]" />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Password *</label>
              <div className="relative">
                <input type={showPassword ? 'text' : 'password'} value={password}
                  onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password"
                  className="w-full rounded-xl border border-[#B9D8C0] px-4 py-3 pr-16 focus:outline-none focus:ring-2 focus:ring-[#0E5B24]" />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-medium text-[#0E5B24]">
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} />
                Remember Me
              </label>
              <span className="text-[#728078]">Forgot Password? Contact Admin</span>
            </div>
            <button disabled={submitting}
              className="w-full rounded-xl bg-[#0B6E2E] py-3.5 text-lg font-bold text-white hover:bg-[#073B18] disabled:opacity-60">
              {submitting ? 'Logging in...' : 'Login →'}
            </button>
            <p className="text-center text-sm text-[#728078]">
              Don't have an account?{' '}
              <Link to="/register" className="font-semibold text-[#0E5B24] underline">Create Account →</Link>
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}