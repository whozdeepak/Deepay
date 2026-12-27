'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { signOut } from 'next-auth/react';
import {
  Save,
  LogOut,
  CheckCircle2,
  Clock,
  Settings,
  Loader2,
  Mail,
  Phone,
  Globe,
} from 'lucide-react';
import AppShell from '@/components/AppShell';
import FriendAvatar from '@/components/FriendAvatar';
import ThemeToggle from '@/components/ThemeToggle';
import Toast from '@/components/Toast';
import { useAppUser } from '@/components/Providers';
import { useTheme } from '@/components/ThemeProvider';
import { TIMEZONES } from '@/lib/constants';
import { apiFetch } from '@/lib/api';

export default function ProfilePage() {
  const { user, token, setUser } = useAppUser();
  const { theme } = useTheme();

  const [name, setName] = useState(user?.name || '');
  const [timezone, setTimezone] = useState(user?.timezone || 'Asia/Kolkata');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setTimezone(user.timezone || 'Asia/Kolkata');
    }
  }, [user]);

  const handleSave = async (e) => {
    e.preventDefault();
    setFeedback(null);
    if (!name.trim()) {
      setFeedback({ type: 'error', message: 'Name cannot be empty.' });
      return;
    }

    setSaving(true);
    try {
      const res = await apiFetch('/api/user/me', {
        token,
        method: 'PUT',
        body: { name: name.trim(), timezone },
      });
      setUser(res.user);
      setFeedback({ type: 'success', message: 'Profile updated successfully.' });
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppShell requireVerifiedPhone={false}>
      <div className="mx-auto max-w-2xl space-y-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Your Profile
            </h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Manage your personal info and account preferences.
            </p>
          </div>
          <Link href="/settings" className="btn-secondary self-start sm:self-auto">
            <Settings className="h-4 w-4" />
            Account Settings
          </Link>
        </div>

        <Toast
          type={feedback?.type}
          message={feedback?.message}
          onClose={() => setFeedback(null)}
        />

        {/* Identity Card */}
        <div className="card flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center">
          <FriendAvatar name={user?.name} photo={user?.profileImage} size="xl" />
          <div className="min-w-0 flex-1 space-y-1">
            <h2 className="truncate text-xl font-bold text-slate-900 dark:text-white">
              {user?.name}
            </h2>
            <p className="flex items-center gap-1.5 truncate text-sm text-slate-500 dark:text-slate-400">
              <Mail className="h-4 w-4 shrink-0" />
              {user?.email}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                <Phone className="h-3.5 w-3.5" />
                {user?.whatsappNumber || 'Not added'}
              </span>
              {user?.isPhoneVerified ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Verified
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 font-medium text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                  <Clock className="h-3.5 w-3.5" />
                  {user?.whatsappNumber ? 'Saved (Unverified)' : 'Not Added'}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Editable Details */}
        <form onSubmit={handleSave} className="card space-y-5 p-6">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">Editable Details</h3>

          <div>
            <label htmlFor="profile-name" className="label-text">
              Full Name
            </label>
            <input
              id="profile-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={100}
              className="input-field"
              required
            />
          </div>

          <div>
            <label htmlFor="profile-email" className="label-text">
              Google Email
            </label>
            <input
              id="profile-email"
              type="email"
              value={user?.email || ''}
              disabled
              className="input-field cursor-not-allowed opacity-70"
            />
          </div>

          <div>
            <label htmlFor="profile-timezone" className="label-text">
              <span className="inline-flex items-center gap-1.5">
                <Globe className="h-4 w-4 text-slate-400" />
                Timezone
              </span>
            </label>
            <select
              id="profile-timezone"
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="input-field"
            >
              {TIMEZONES.map((tz) => (
                <option key={tz} value={tz}>
                  {tz}
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs text-slate-400">
              Used to calculate accurate birthday countdowns and &ldquo;Today&rdquo; highlights.
            </p>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 dark:border-slate-700">
            <div>
              <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                Theme Preference
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Currently using {theme === 'dark' ? 'Dark' : 'Light'} mode
              </p>
            </div>
            <ThemeToggle />
          </div>

          <div className="flex flex-col-reverse items-stretch justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: '/login' })}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-rose-200 px-4 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-50 dark:border-rose-900/60 dark:text-rose-400 dark:hover:bg-rose-950/40"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
            <button type="submit" disabled={saving} className="btn-primary">
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </AppShell>
  );
}
