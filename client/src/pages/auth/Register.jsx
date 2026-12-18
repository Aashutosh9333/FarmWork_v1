/*
 * WHY THIS FILE EXISTS: Step 1 registration: common account details + role selection.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Full name, mobile, village/taluka/district/pincode, role cards Farmer/Owner/KSK, password+re-enter, language, terms; validate then go RoleDetails.
 * WHAT DOES NOT GO HERE: Role-specific fields (RoleDetails), account creation authority (backend unique mobile).
 * CONNECTED TO: authService, RoleDetails
 * BUILD PHASE / TODO ORDER: Phase 2 Auth
 */

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth.js';
import { ROLES, ROLE_HOME } from '../../utils/constants.js';
import farmworkLogo from '../../assets/images/farmwork-logo.svg';

const ROLE_CARDS = [
  { value: ROLES.FARMER, label: 'Farmer', hint: 'Book tractor work, buy inputs' },
  { value: ROLES.TRACTOR_OWNER, label: 'Tractor Owner', hint: 'Get work requests, earn' },
  { value: ROLES.KENDRA_OWNER, label: 'Krishi Seva Kendra', hint: 'Sell agri inputs online' },
];

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '', mobile: '', village: '', taluka: '', district: '',
    pincode: '', language: 'mr', role: ROLES.FARMER,
    password: '', confirmPassword: '', terms: false,
    // Farmer
    totalLandAcres: '', mainCrops: '', irrigationType: '',
    // Tractor Owner
    tractorBrand: '', tractorModel: '', manufacturingYear: '',
    implements: '', serviceRadiusKm: '', baseRateRupees: '',
    // Kendra
    shopName: '', licenceNumber: '', categories: '',
    homeDelivery: false, deliveryRadiusKm: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function buildProfile() {
    const list = (text) => text.split(',').map((s) => s.trim()).filter(Boolean);
    const num = (v) => (v === '' ? null : Number(v));
    if (form.role === ROLES.FARMER) {
      return {
        totalLandAcres: num(form.totalLandAcres),
        mainCrops: list(form.mainCrops),
        irrigationType: form.irrigationType || null,
      };
    }
    if (form.role === ROLES.TRACTOR_OWNER) {
      return {
        tractorBrand: form.tractorBrand || null,
        tractorModel: form.tractorModel || null,
        manufacturingYear: num(form.manufacturingYear),
        implements: list(form.implements),
        serviceRadiusKm: num(form.serviceRadiusKm),
        baseRatePaise: form.baseRateRupees === '' ? null : Math.round(Number(form.baseRateRupees) * 100),
        rateUnit: 'PER_ACRE',
      };
    }
    return {
      shopName: form.shopName || null,
      licenceNumber: form.licenceNumber || null,
      categories: list(form.categories),
      homeDelivery: form.homeDelivery,
      deliveryRadiusKm: num(form.deliveryRadiusKm),
    };
  }

  function validate() {
    if (form.fullName.trim().length < 3) return 'Enter your full name';
    if (!/^[6-9]\d{9}$/.test(form.mobile)) return 'Enter a valid 10-digit mobile number';
    if (!form.village.trim() || !form.district.trim()) return 'Village and district are required';
    if (form.pincode && !/^\d{6}$/.test(form.pincode)) return 'Pincode must be 6 digits';
    if (form.password.length < 8) return 'Password must be at least 8 characters';
    if (form.password !== form.confirmPassword) return 'Passwords do not match';
    if (form.role === ROLES.TRACTOR_OWNER && !form.tractorBrand.trim())
      return 'Enter your tractor brand';
    if (form.role === ROLES.KENDRA_OWNER && !form.shopName.trim())
      return 'Enter your shop name';
    if (!form.terms) return 'Please accept the terms to continue';
    return '';
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const problem = validate();
    if (problem) { setError(problem); return; }
    setError('');
    setSubmitting(true);
    try {
      const user = await register({
        fullName: form.fullName.trim(),
        mobile: form.mobile,
        password: form.password,
        role: form.role,
        village: form.village.trim(),
        taluka: form.taluka.trim() || null,
        district: form.district.trim(),
        pincode: form.pincode || null,
        language: form.language,
        profile: buildProfile(),
      });
      navigate(ROLE_HOME[user.role] || '/login', { replace: true });
    } catch (err) {
      setError(err.message || 'Registration failed. Try again.');
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    'w-full border border-[#E1EAE3] rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#0E5B24]';
  const labelClass = 'block text-sm font-medium mb-1';

  return (
    <main className="min-h-screen bg-[#F2F6F3] flex items-center justify-center p-4 py-8">
      <section className="w-full max-w-xl bg-white rounded-2xl shadow-lg border border-[#E1EAE3] overflow-hidden">
        <div className="bg-white p-4 flex justify-center border-b border-[#E1EAE3]">
          <img src={farmworkLogo} 
          alt="FarmWorl-Grow Better. Work Smarter." 
          className="h-16 sm:h-20 w-auto" />
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <h2 className="text-xl font-semibold text-[#1C2921]">Create your account</h2>
          {error && (
            <div className="bg-red-50 text-red-700 border border-red-200 rounded-lg px-3 py-2 text-sm">
              {error}
            </div>
          )}

          <div>
            <span className={labelClass}>I am a</span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {ROLE_CARDS.map((card) => (
                <button
                  key={card.value}
                  type="button"
                  onClick={() => update('role', card.value)}
                  className={
                    'border rounded-lg px-3 py-3 text-left ' +
                    (form.role === card.value
                      ? 'border-[#0E5B24] bg-green-50 ring-1 ring-[#0E5B24]'
                      : 'border-[#E1EAE3] bg-white')
                  }
                >
                  <span className="block font-semibold text-sm">{card.label}</span>
                  <span className="block text-xs text-[#728078] mt-1">{card.hint}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Full Name</label>
              <input value={form.fullName} onChange={(e) => update('fullName', e.target.value)}
                placeholder="Ramesh Patil" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Mobile Number</label>
              <input value={form.mobile} inputMode="numeric" placeholder="9876543210"
                onChange={(e) => update('mobile', e.target.value.replace(/\D/g, '').slice(0, 10))}
                className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Village</label>
              <input value={form.village} onChange={(e) => update('village', e.target.value)}
                placeholder="Village" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Taluka</label>
              <input value={form.taluka} onChange={(e) => update('taluka', e.target.value)}
                placeholder="Taluka" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>District</label>
              <input value={form.district} onChange={(e) => update('district', e.target.value)}
                placeholder="District" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Pincode</label>
              <input value={form.pincode} inputMode="numeric" placeholder="431001"
                onChange={(e) => update('pincode', e.target.value.replace(/\D/g, '').slice(0, 6))}
                className={inputClass} />
            </div>
          </div>

          {form.role === ROLES.FARMER && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Total Land (acres)</label>
                <input type="number" min="0" step="0.1" value={form.totalLandAcres}
                  onChange={(e) => update('totalLandAcres', e.target.value)}
                  placeholder="5" className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Irrigation Type</label>
                <select value={form.irrigationType}
                  onChange={(e) => update('irrigationType', e.target.value)} className={inputClass}>
                  <option value="">Select</option>
                  <option value="RAINFED">Rainfed (Jirāyat)</option>
                  <option value="BOREWELL">Borewell</option>
                  <option value="CANAL">Canal</option>
                  <option value="DRIP">Drip</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>Main Crops (comma separated)</label>
                <input value={form.mainCrops} onChange={(e) => update('mainCrops', e.target.value)}
                  placeholder="Soybean, Cotton, Tur" className={inputClass} />
              </div>
            </div>
          )}

          {form.role === ROLES.TRACTOR_OWNER && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Tractor Brand</label>
                <input value={form.tractorBrand}
                  onChange={(e) => update('tractorBrand', e.target.value)}
                  placeholder="Mahindra" className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Tractor Model</label>
                <input value={form.tractorModel}
                  onChange={(e) => update('tractorModel', e.target.value)}
                  placeholder="575 DI" className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Manufacturing Year</label>
                <input type="number" value={form.manufacturingYear}
                  onChange={(e) => update('manufacturingYear', e.target.value)}
                  placeholder="2021" className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Service Radius (km)</label>
                <input type="number" min="1" value={form.serviceRadiusKm}
                  onChange={(e) => update('serviceRadiusKm', e.target.value)}
                  placeholder="15" className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Base Rate (₹ per acre)</label>
                <input type="number" min="0" value={form.baseRateRupees}
                  onChange={(e) => update('baseRateRupees', e.target.value)}
                  placeholder="1500" className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Implements (comma separated)</label>
                <input value={form.implements}
                  onChange={(e) => update('implements', e.target.value)}
                  placeholder="Rotavator, Plough" className={inputClass} />
              </div>
            </div>
          )}

          {form.role === ROLES.KENDRA_OWNER && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Shop Name</label>
                <input value={form.shopName} onChange={(e) => update('shopName', e.target.value)}
                  placeholder="Patil Krishi Seva Kendra" className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Licence Number</label>
                <input value={form.licenceNumber}
                  onChange={(e) => update('licenceNumber', e.target.value)}
                  placeholder="Licence no." className={inputClass} />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>Product Categories (comma separated)</label>
                <input value={form.categories} onChange={(e) => update('categories', e.target.value)}
                  placeholder="Seeds, Fertilizer, Pesticide" className={inputClass} />
              </div>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={form.homeDelivery}
                  onChange={(e) => update('homeDelivery', e.target.checked)} />
                Home delivery available
              </label>
              <div>
                <label className={labelClass}>Delivery Radius (km)</label>
                <input type="number" min="0" value={form.deliveryRadiusKm}
                  onChange={(e) => update('deliveryRadiusKm', e.target.value)}
                  placeholder="10" className={inputClass} />
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Language</label>
              <select value={form.language} onChange={(e) => update('language', e.target.value)}
                className={inputClass}>
                <option value="mr">Marathi</option>
                <option value="hi">Hindi</option>
                <option value="en">English</option>
              </select>
            </div>
            <div />
            <div>
              <label className={labelClass}>Set Password</label>
              <input type="password" value={form.password}
                onChange={(e) => update('password', e.target.value)}
                placeholder="Minimum 8 characters" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Re-enter Password</label>
              <input type="password" value={form.confirmPassword}
                onChange={(e) => update('confirmPassword', e.target.value)}
                placeholder="Same password again" className={inputClass} />
            </div>
          </div>

          <label className="flex items-start gap-2 text-sm">
            <input type="checkbox" checked={form.terms} className="mt-1"
              onChange={(e) => update('terms', e.target.checked)} />
            <span>I agree to the FarmWork terms. One mobile number = one account = one role.</span>
          </label>

          <button disabled={submitting}
            className="w-full bg-[#0E5B24] hover:bg-[#073B18] disabled:opacity-60 text-white font-semibold rounded-lg py-2.5">
            {submitting ? 'Creating account...' : 'Create Account'}
          </button>
          <p className="text-sm text-center text-[#728078]">
            Already have an account?{' '}
            <Link to="/login" className="text-[#0E5B24] font-semibold">Login</Link>
          </p>
        </form>
      </section>
    </main>
  );
}