'use client';

import { useState } from 'react';
import { signOut } from 'next-auth/react';
import { Phone, LogOut, ArrowRight, Info, Globe } from 'lucide-react';
import { COUNTRY_CODES } from '@/lib/constants';
import { LANGUAGES } from '@/lib/i18n';
import { apiFetch } from '@/lib/api';
import { useAppUser } from './Providers';
import { useLanguage } from './LanguageProvider';
import BrandLogo from './BrandLogo';
import Toast from './Toast';

function parseInitialPhone(whatsappNumber) {
  if (!whatsappNumber) return { code: '+91', local: '' };
  const match = COUNTRY_CODES.find((c) => whatsappNumber.startsWith(c.code));
  if (match) {
    return { code: match.code, local: whatsappNumber.slice(match.code.length) };
  }
  return { code: '+91', local: whatsappNumber.replace(/^\+/, '') };
}

export default function WhatsAppOnboardingModal() {
  const { user, token, setUser } = useAppUser();
  const { language, setLanguage } = useLanguage();
  const initial = parseInitialPhone(user?.whatsappNumber);

  const [countryCode, setCountryCode] = useState(initial.code);
  const [phoneLocal, setPhoneLocal] = useState(initial.local);
  const [selectedLang, setSelectedLang] = useState(user?.language || language || 'en');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleLanguageChange = (nextLang) => {
    setSelectedLang(nextLang);
    setLanguage(nextLang); // Instant preview of the chosen language
  };

  const handleSavePhone = async (e) => {
    e.preventDefault();
    setFeedback(null);

    const digitsOnly = phoneLocal.replace(/\D/g, '');
    if (digitsOnly.length < 6 || digitsOnly.length > 14) {
      setFeedback({
        type: 'error',
        message: 'Please enter a valid mobile number (digits only, 6 to 14 digits).',
      });
      return;
    }

    const fullNumber = `${countryCode}${digitsOnly}`;
    setSaving(true);
    try {
      const res = await apiFetch('/api/user/phone', {
        token,
        method: 'POST',
        body: { whatsappNumber: fullNumber, language: selectedLang },
      });
      setLanguage(selectedLang);
      // Closes modal immediately so user enters the dashboard.
      // Note: isPhoneVerified honestly remains false until a real OTP provider verifies it.
      setUser(res.user);
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-title"
    >
      <div className="card relative max-h-[92vh] w-full max-w-md overflow-hidden shadow-2xl shadow-[#0b1e5b]/25">
        <div className="brand-ribbon h-1.5 w-full" />
        <div className="max-h-[calc(92vh-6px)] overflow-y-auto p-6 sm:p-7">
          <div className="mb-5 flex items-center justify-between">
            <BrandLogo href={null} size="sm" />
            <span className="inline-flex items-center rounded-full bg-orange-50 px-2.5 py-1 text-xs font-semibold text-[#ff6f00] dark:bg-orange-500/20 dark:text-orange-300">
              Quick Setup
            </span>
          </div>

          <h2
            id="onboarding-title"
            className="text-xl font-extrabold tracking-tight text-[#0b1e5b] dark:text-white"
          >
            Complete your profile
          </h2>
          <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
            Add your WhatsApp number and choose your preferred language to continue to Deepay.
          </p>

          <div className="mt-4">
            <Toast
              type={feedback?.type}
              message={feedback?.message}
              onClose={() => setFeedback(null)}
            />
          </div>

          <form onSubmit={handleSavePhone} className="mt-2 space-y-4">
            <div>
              <label htmlFor="whatsapp-number" className="label-text">
                WhatsApp Number
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <select
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="input-field w-full shrink-0 sm:w-[140px]"
                  aria-label="Country code"
                >
                  {COUNTRY_CODES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </select>
                <div className="relative flex-1">
                  <Phone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="whatsapp-number"
                    type="tel"
                    inputMode="numeric"
                    placeholder="9876543210"
                    value={phoneLocal}
                    onChange={(e) => setPhoneLocal(e.target.value.replace(/[^\d\s-]/g, ''))}
                    className="input-field pl-9"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Preferred Language Selection */}
            <div>
              <label htmlFor="onboarding-language" className="label-text">
                <span className="inline-flex items-center gap-1.5">
                  <Globe className="h-4 w-4 text-[#ff6f00]" />
                  Preferred Language
                </span>
              </label>
              <select
                id="onboarding-language"
                value={selectedLang}
                onChange={(e) => handleLanguageChange(e.target.value)}
                className="input-field"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.nativeName}
                    {lang.nativeName !== lang.name ? ` (${lang.name})` : ''}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" disabled={saving} className="btn-primary w-full">
              {saving ? 'Saving...' : 'Save & Continue to Dashboard'}
              {!saving && <ArrowRight className="h-4 w-4" />}
            </button>
          </form>

          <div className="mt-4 flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-600 dark:bg-white/5 dark:text-slate-300">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#ff6f00]" />
            <p>
              No OTP is required right now. Your number is saved securely as{' '}
              <strong>unverified</strong> until OTP verification is enabled in a future phase.
            </p>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-white/10">
            <p className="truncate text-xs text-slate-500 dark:text-slate-400">
              Signed in as {user?.email}
            </p>
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: '/login' })}
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-rose-600 hover:text-rose-700 dark:text-rose-400"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
