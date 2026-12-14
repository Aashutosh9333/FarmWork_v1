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
import './Login.css';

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
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      setError('Enter a valid 10-digit mobile number');
      return;
    }
    if (!password) {
      setError('Enter your password');
      return;
    }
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
    <main className="login-page">
      <div className="login-container">
        {/* Left Section: Welcome Text & Highlights */}
        <section className="hero-section">
          <h1 className="hero-title">Welcome back</h1>
          <p className="hero-subtitle">
            Let&apos;s continue your farming journey together
          </p>

          <div className="feature-list">
            <div className="feature-item">
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22V10M12 10C12 6 8 4 4 5c0 4 2 7 8 5Zm0 0c0-4 4-6 8-5 0 4-2 7-8 5Z" />
                </svg>
              </div>
              <span className="feature-label">Better<br />Farming</span>
            </div>

            <div className="feature-divider" />

            <div className="feature-item">
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="7" cy="17" r="3" />
                  <circle cx="17" cy="17" r="2" />
                  <path d="M5 14V9h7l2 3h4v5M10 9V6h3" />
                </svg>
              </div>
              <span className="feature-label">Tractor<br />Services</span>
            </div>

            <div className="feature-divider" />

            <div className="feature-item">
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 9l1.5-5h15L21 9M4 9v11h16V9M9 20v-6h6v6" />
                </svg>
              </div>
              <span className="feature-label">Krishi Kendra<br />Support</span>
            </div>
          </div>
        </section>

        {/* Right Section: Brand Logo & Login Card */}
        <section className="auth-section">
          <div className="brand-header">
            {/* Replace with your transparent logo PNG/SVG:
                <img src="/images/farmwork-logo.png" alt="FarmWork" className="brand-logo" /> */}
            <h2 className="brand-name">
              Farm<span>Work</span><sup className="brand-tm">™</sup>
            </h2>
            <p className="brand-tagline">
              <span className="tagline-line" />
              Grow Better • Work Smarter
              <span className="tagline-line" />
            </p>
          </div>

          <div className="login-card">
            <form onSubmit={handleSubmit} className="login-form">
              {error && <div className="error-banner">{error}</div>}

              {/* Mobile Number Field */}
              <div className="field-group">
                <label htmlFor="mobile" className="field-label">
                  <svg className="label-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="6" y="2" width="12" height="20" rx="2" />
                    <path d="M12 18h.01" />
                  </svg>
                  Mobile Number
                </label>
                <div className="input-wrapper">
                  <svg className="input-left-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="6" y="2" width="12" height="20" rx="2" />
                    <path d="M12 18h.01" />
                  </svg>
                  <input
                    id="mobile"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    inputMode="numeric"
                    placeholder="Enter 10 digit mobile number"
                    className="form-input"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="field-group">
                <label htmlFor="password" className="field-label">
                  <svg className="label-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="4" y="11" width="16" height="10" rx="2" />
                    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                  </svg>
                  Password
                </label>
                <div className="input-wrapper">
                  <svg className="input-left-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="4" y="11" width="16" height="10" rx="2" />
                    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                  </svg>
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="form-input form-input-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="password-toggle"
                  >
                    {showPassword ? (
                      <svg className="eye-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12Z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    ) : (
                      <svg className="eye-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-7 0-11-7-11-7a21.8 21.8 0 0 1 5.06-5.94M9.9 4.24A10.94 10.94 0 0 1 12 5c7 0 11 7 11 7a21.8 21.8 0 0 1-3.17 4.49M1 1l22 22" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <button type="submit" disabled={submitting} className="login-btn">
                {submitting ? 'Logging in...' : 'Login →'}
              </button>

              <div className="register-row">
                <span className="register-line" />
                <p className="register-text">
                  New to FarmWork?{' '}
                  <Link to="/register" className="register-link">
                    Create account
                  </Link>
                </p>
                <span className="register-line" />
              </div>

              <p className="help-text">
                <span className="help-badge">?</span>
                Forgot password? Contact Admin for reset
              </p>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}