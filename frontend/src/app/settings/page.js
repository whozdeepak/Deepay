'use client';

import { useState } from 'react';
import { signOut } from 'next-auth/react';
import { Sun, Moon, Phone, ShieldAlert, CheckCircle2, LogOut, Loader2, Info, Globe, Check } from 'lucide-react';
import AppShell from '@/components/AppShell';
import Toast from '@/components/Toast';
import { useAppUser } from '@/components/Providers';
import { useTheme } from '@/components/ThemeProvider';
import { useLanguage } from '@/components/LanguageProvider';
import { LANGUAGES } from '@/lib/i18n';
import { COUNTRY_CODES, TIMEZONES } from '@/lib/constants';
import { apiFetch } from '@/lib/api';

function splitPhone(whatsappNumber) {
  if (!whatsappNumber) return { code: '+91', local: '' };
  const match = COUNTRY_CODES.find((c) => whatsappNumber.startsWith(c.code));
  if (match) {
    return { code: match.code, local: whatsappNumber.slice(match.code.length) };
  }
  return { code: '+91', local: whatsappNumber.replace(/^\+/, '') };
}

export default function SettingsPage() {
  const { user, token, verificationProvider, setUser } = useAppUser();
  const { theme, setTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const parsed = splitPhone(user?.whatsappNumber);

  const [countryCode, setCountryCode] = useState(parsed.code);
  const [phoneLocal, setPhoneLocal] = useState(parsed.local);
  const [timezone, setTimezone] = useState(user?.timezone || 'Asia/Kolkata');
  const [savingPhone, setSavingPhone] = useState(false);
  const [savingTz, setSavingTz] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleThemeSelect = async (nextTheme) => {
    setTheme(nextTheme);
    if (!token) return;
    try {
      const res = await apiFetch('/api/user/me', {
        token,
        method: 'PUT',
        body: { theme: nextTheme },
      });
      setUser(res.user);
      setFeedback({ type: 'success', message: `Switched to ${nextTheme} mode.` });
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
    }
  };

  const handleTimezoneSave = async () => {
    setSavingTz(true);
    setFeedback(null);
    try {
      const res = await apiFetch('/api/user/me', {
        token,
        method: 'PUT',
        body: { timezone },
      });
      setUser(res.user);
      setFeedback({ type: 'success', message: 'Timezone updated.' });
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
    } finally {
      setSavingTz(false);
    }
  };

  const handlePhoneUpdate = async (e) => {
    e.preventDefault();
    setFeedback(null);
    const digits = phoneLocal.replace(/\D/g, '');
    if (digits.length < 6 || digits.length > 14) {
      setFeedback({ type: 'error', message: 'Please enter a valid WhatsApp number.' });
      return;
    }

    setSavingPhone(true);
    try {
      const res = await apiFetch('/api/user/phone', {
        token,
        method: 'POST',
        body: { whatsappNumber: `${countryCode}${digits}` },
      });
      setUser(res.user);
      setFeedback({ type: 'success', message: res.message });
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
    } finally {
      setSavingPhone(false);
    }
  };

  return (
    <AppShell requireVerifiedPhone={false}>
      <div className="mx-auto max-w-2xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Settings
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Configure appearance, timezone, and WhatsApp verification details.
          </p>
        </div>

        <Toast
          type={feedback?.type}
          message={feedback?.message}
          onClose={() => setFeedback(null)}
        />

        {/* Language Selector (13 Indian Languages + Hinglish) */}
        <section className="card space-y-4 p-6">
          <div className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-[#ff6f00]" />
            <div>
              <h2 className="text-base font-bold text-[#0b1e5b] dark:text-white">
                {t('language')}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t('selectLanguage')} (English, Hinglish &amp; 11 Indian languages)
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {LANGUAGES.map((lang) => {
              const active = lang.code === language;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={async () => {
                    setLanguage(lang.code);
                    if (token) {
                      try {
                        const res = await apiFetch('/api/user/me', {
                          token,
                          method: 'PUT',
                          body: { language: lang.code },
                        });
                        setUser(res.user);
                      } catch {
                        // Local language already switched
                      }
                    }
                    setFeedback({
                      type: 'success',
                      message: `Language switched to ${lang.nativeName} (${lang.name}).`,
                    });
                  }}
                  className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition ${
                    active
                      ? 'border-[#ff6f00] bg-orange-50 text-[#ff6f00] ring-2 ring-orange-500/20 dark:bg-orange-500/15 dark:text-orange-300'
                      : 'border-slate-200 text-[#0b1e5b] hover:border-orange-200 hover:bg-orange-50/40 dark:border-white/15 dark:text-slate-200 dark:hover:bg-white/5'
                  }`}
                >
                  <span className="truncate">
                    {lang.nativeName}{' '}
                    {lang.nativeName !== lang.name && (
                      <span className="block text-[10px] font-normal opacity-70">{lang.name}</span>
                    )}
                  </span>
                  {active && <Check className="h-3.5 w-3.5 shrink-0" />}
                </button>
              );
            })}
          </div>
        </section>

        {/* Appearance */}
        <section className="card space-y-4 p-6">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Appearance</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Your preference is saved locally and synced to your account.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleThemeSelect('light')}
              className={`flex items-center justify-center gap-2 rounded-xl border py-3 text-sm font-semibold transition ${
                theme === 'light'
                  ? 'border-brand-500 bg-brand-50 text-brand-700 ring-2 ring-brand-500/20'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Sun className="h-4 w-4" />
              Light Mode
            </button>
            <button
              type="button"
              onClick={() => handleThemeSelect('dark')}
              className={`flex items-center justify-center gap-2 rounded-xl border py-3 text-sm font-semibold transition ${
                theme === 'dark'
                  ? 'border-brand-500 bg-brand-950/60 text-brand-300 ring-2 ring-brand-500/20'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Moon className="h-4 w-4" />
              Dark Mode
            </button>
          </div>
        </section>

        {/* Timezone */}
        <section className="card space-y-4 p-6">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Timezone</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Ensures accurate day, hour, and minute countdowns.
            </p>
          </div>
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <select
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="input-field flex-1"
            >
              {TIMEZONES.map((tz) => (
                <option key={tz} value={tz}>
                  {tz}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleTimezoneSave}
              disabled={savingTz}
              className="btn-primary shrink-0"
            >
              {savingTz ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Save Timezone'}
            </button>
          </div>
        </section>

        {/* WhatsApp Number */}
        <section className="card space-y-4 p-6">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                WhatsApp Number
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Updating your number resets verification status until verified via OTP.
              </p>
            </div>
            {user?.isPhoneVerified ? (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Verified
              </span>
            ) : (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                <ShieldAlert className="h-3.5 w-3.5" />
                {user?.whatsappNumber ? 'Saved (Unverified)' : 'Not Added'}
              </span>
            )}
          </div>

          <form onSubmit={handlePhoneUpdate} className="space-y-3">
            <div className="flex flex-col gap-2 sm:flex-row">
              <select
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                className="input-field w-full shrink-0 sm:w-[140px]"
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
            <button type="submit" disabled={savingPhone} className="btn-primary">
              {savingPhone ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Save WhatsApp Number'}
            </button>
          </form>

          {!verificationProvider?.configured && (
            <div className="flex items-start gap-2 rounded-xl bg-violet-50 p-3 text-xs leading-relaxed text-violet-950 dark:bg-violet-500/15 dark:text-violet-200">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-violet-600 dark:text-amber-400" />
              <p>
                <strong>Zero-budget MVP mode:</strong> No OTP provider is configured (
                <code className="rounded bg-violet-100 px-1 dark:bg-white/10">PHONE_VERIFICATION_PROVIDER=none</code>
                ). Dashboard access is unlocked immediately after saving your number, while{' '}
                <code>isPhoneVerified</code> stays <code>false</code> until a real OTP provider is
                connected.
              </p>
            </div>
          )}
        </section>

        {/* Sign Out */}
        <section className="card flex items-center justify-between gap-4 p-6">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Session</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Signed in as {user?.email}
            </p>
          </div>
          <button
            type="button"
            onClick={() => signOut({ callbackUrl: '/login' })}
            className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-700"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </section>
      </div>
    </AppShell>
  );
}
