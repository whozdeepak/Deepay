'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Users,
  PartyPopper,
  CalendarClock,
  Plus,
  Sparkles,
  ArrowRight,
  Loader2,
  Image as ImageIcon,
} from 'lucide-react';
import AppShell from '@/components/AppShell';
import { useAppUser } from '@/components/Providers';
import { useLanguage } from '@/components/LanguageProvider';
import { apiFetch } from '@/lib/api';
import { RELATIONSHIP_COLORS } from '@/lib/constants';
import { formatShortBirthDate, formatDisplayName } from '@/utils/birthday';
import FriendAvatar from '@/components/FriendAvatar';
import CountdownDisplay from '@/components/CountdownDisplay';
import AgeElapsedText from '@/components/AgeElapsedText';
import Toast from '@/components/Toast';

export default function DashboardPage() {
  const { user, token } = useAppUser();
  const { t } = useLanguage();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadStats = useCallback(async () => {
    if (!token) {
      setStats({
        totalFriends: 0,
        todaysBirthdays: [],
        upcomingBirthdays: [],
        nextBirthday: null,
        recentlyAdded: [],
      });
      setLoading(false);
      return;
    }
    setLoading(true);
    setError('');
    try {
      const data = await apiFetch('/api/birthdays/stats', { token });
      setStats(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  const firstName = user?.name?.split(' ')[0] || 'Guest';

  return (
    <AppShell requireVerifiedPhone={true}>
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            {t('welcomeBack')}, {firstName}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t('dashboardSubtitle')}
          </p>
        </div>
        <Link href="/birthdays/add" className="btn-primary self-start sm:self-auto">
          <Plus className="h-4 w-4" />
          {t('quickAddBirthday')}
        </Link>
      </div>

      <div className="mt-4">
        <Toast type="error" message={error} onClose={() => setError('')} />
      </div>

      {loading ? (
        <div className="flex min-h-[300px] items-center justify-center">
          <Loader2 className="h-7 w-7 animate-spin text-brand-600" />
        </div>
      ) : !stats || stats.totalFriends === 0 ? (
        /* Empty State */
        <div className="animate-fade-up card mt-6 overflow-hidden">
          <div className="brand-ribbon h-1.5 w-full" />
          <div className="flex flex-col items-center px-5 py-10 text-center sm:px-6 sm:py-14">
            <div className="animate-float-slow w-full max-w-[260px] overflow-hidden rounded-2xl bg-white dark:p-1.5 dark:ring-1 dark:ring-white/15 sm:max-w-[320px]">
              <img
                src="/hero-birthday.jpg"
                alt="Deepay birthday celebration cake"
                className="block h-auto w-full object-contain mix-blend-multiply dark:rounded-xl dark:mix-blend-normal"
              />
            </div>
            <h2 className="mt-4 text-xl font-extrabold text-[#0b1e5b] dark:text-white">
              {t('emptyTitle')}
            </h2>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-500 dark:text-slate-400 sm:text-sm">
              {t('emptyDesc')}
            </p>
            <Link href="/birthdays/add" className="btn-primary mt-6 w-full max-w-xs sm:w-auto">
              <Plus className="h-4 w-4" />
              {t('addFirstBirthday')}
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          {/* Summary Stats */}
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4">
            <div className="card card-hover border-t-2 border-t-[#0b1e5b] p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t('totalFriends')}
                </span>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-[#0b1e5b] dark:bg-blue-500/20 dark:text-blue-300">
                  <Users className="h-4 w-4" />
                </div>
              </div>
              <p className="mt-3 text-2xl font-extrabold text-[#0b1e5b] dark:text-white sm:text-3xl">
                {stats.totalFriends}
              </p>
            </div>

            <div className="card card-hover border-t-2 border-t-[#ff6f00] p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t('todaysBirthdays')}
                </span>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-100 text-[#ff6f00] dark:bg-orange-500/20 dark:text-orange-300">
                  <PartyPopper className="h-4 w-4" />
                </div>
              </div>
              <p className="mt-3 text-2xl font-extrabold text-[#0b1e5b] dark:text-white sm:text-3xl">
                {stats.todaysBirthdays.length}
              </p>
            </div>

            <div className="card card-hover col-span-2 border-t-2 border-t-[#138808] p-4 sm:col-span-1 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t('upcomingSoon')}
                </span>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-[#138808] dark:bg-emerald-500/20 dark:text-emerald-300">
                  <CalendarClock className="h-4 w-4" />
                </div>
              </div>
              <p className="mt-3 text-2xl font-extrabold text-[#0b1e5b] dark:text-white sm:text-3xl">
                {stats.upcomingBirthdays.length}
              </p>
            </div>
          </div>

          {/* Next Birthday Countdown Hero Card */}
          {stats.nextBirthday && (
            <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#07143a] via-[#0b1e5b] to-[#0f3d21] text-white shadow-2xl shadow-[#0b1e5b]/25">
              <div className="brand-ribbon h-1.5 w-full" />
              <div className="p-5 sm:p-7">
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                  <div className="flex items-center gap-4">
                    <FriendAvatar
                      name={stats.nextBirthday.friendName}
                      photo={stats.nextBirthday.photo}
                      size="lg"
                      className="ring-4 ring-white/25"
                    />
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-orange-300">
                        {stats.nextBirthday.countdown.isToday
                          ? t('celebratingToday')
                          : t('nextCountdown')}
                      </span>
                      <h2 className="mt-1 text-2xl font-extrabold leading-tight">
                        {formatDisplayName(stats.nextBirthday.friendName)}
                      </h2>
                      <p className="mt-0.5 text-sm text-slate-200">
                        {formatShortBirthDate(
                          stats.nextBirthday.birthDay,
                          stats.nextBirthday.birthMonth
                        )}
                        {stats.nextBirthday.countdown.turningAge
                          ? ` · Turning ${stats.nextBirthday.countdown.turningAge}`
                          : ''}
                      </p>
                      <AgeElapsedText
                        birthYear={stats.nextBirthday.birthYear}
                        birthMonth={stats.nextBirthday.birthMonth}
                        birthDay={stats.nextBirthday.birthDay}
                        timezone={user?.timezone}
                        suffix="lived"
                        className="mt-1.5 inline-flex items-center rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-200 ring-1 ring-white/15"
                      />
                    </div>
                  </div>

                  <div className="w-full max-w-sm">
                    <CountdownDisplay
                      birthMonth={stats.nextBirthday.birthMonth}
                      birthDay={stats.nextBirthday.birthDay}
                      birthYear={stats.nextBirthday.birthYear}
                      timezone={user?.timezone}
                      variant={stats.nextBirthday.countdown.isToday ? 'pill' : 'blocks'}
                    />
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5 border-t border-white/15 pt-4">
                  <Link
                    href={`/wishes?friendId=${stats.nextBirthday._id}`}
                    className="btn-primary px-4 py-2 text-xs"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    {t('generateWishCard')}
                  </Link>
                  <Link
                    href={`/story-maker?friendId=${stats.nextBirthday._id}`}
                    className="btn-green px-4 py-2 text-xs"
                  >
                    <ImageIcon className="h-3.5 w-3.5" />
                    {t('createStory')}
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Today's Birthdays */}
          {stats.todaysBirthdays.length > 0 && (
            <section>
              <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
                <PartyPopper className="h-[18px] w-[18px] text-accent-500" />
                Today&apos;s Birthdays
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {stats.todaysBirthdays.map((friend) => (
                  <div
                    key={friend._id}
                    className="card flex items-center justify-between gap-3 border-accent-200 bg-gradient-to-r from-accent-50/70 to-brand-50/50 p-4 dark:border-accent-900/60 dark:from-accent-950/30 dark:to-brand-950/20"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <FriendAvatar name={friend.friendName} photo={friend.photo} />
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-slate-900 dark:text-white">
                          {formatDisplayName(friend.friendName)}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {friend.relationship}
                          {friend.countdown.turningAge
                            ? ` · Turns ${friend.countdown.turningAge}`
                            : ''}
                        </p>
                        <AgeElapsedText
                          birthYear={friend.birthYear}
                          birthMonth={friend.birthMonth}
                          birthDay={friend.birthDay}
                          timezone={user?.timezone}
                          suffix="old"
                          className="mt-0.5 block text-[11px] font-medium text-[#138808] dark:text-[#4ade80]"
                        />
                      </div>
                    </div>
                    <Link
                      href={`/wishes?friendId=${friend._id}`}
                      className="btn-primary shrink-0 px-3.5 py-2 text-xs"
                    >
                      Wish Now
                    </Link>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Upcoming & Recently Added */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Upcoming Birthdays */}
            <section className="card p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Upcoming Birthdays
                </h2>
                <Link
                  href="/birthdays"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:underline dark:text-brand-400"
                >
                  View all <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              {stats.upcomingBirthdays.length === 0 ? (
                <p className="py-6 text-center text-sm text-slate-400">
                  All birthdays are today! 🎉
                </p>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {stats.upcomingBirthdays.map((friend) => (
                    <div
                      key={friend._id}
                      className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                    >
                      <Link
                        href={`/birthdays/${friend._id}/edit`}
                        className="flex min-w-0 items-center gap-3"
                      >
                        <FriendAvatar name={friend.friendName} photo={friend.photo} size="sm" />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                            {formatDisplayName(friend.friendName)}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {formatShortBirthDate(friend.birthDay, friend.birthMonth)} ·{' '}
                            {friend.relationship}
                          </p>
                          <AgeElapsedText
                            birthYear={friend.birthYear}
                            birthMonth={friend.birthMonth}
                            birthDay={friend.birthDay}
                            timezone={user?.timezone}
                            suffix="old"
                            className="block text-[10.5px] font-medium text-[#138808] dark:text-[#4ade80]"
                          />
                        </div>
                      </Link>
                      <CountdownDisplay
                        birthMonth={friend.birthMonth}
                        birthDay={friend.birthDay}
                        birthYear={friend.birthYear}
                        timezone={user?.timezone}
                      />
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Recently Added Friends */}
            <section className="card p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Recently Added
                </h2>
                <Link
                  href="/birthdays/add"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:underline dark:text-brand-400"
                >
                  Add new <Plus className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {stats.recentlyAdded.map((friend) => (
                  <div
                    key={friend._id}
                    className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                  >
                    <Link
                      href={`/birthdays/${friend._id}/edit`}
                      className="flex min-w-0 items-center gap-3"
                    >
                      <FriendAvatar name={friend.friendName} photo={friend.photo} size="sm" />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                          {formatDisplayName(friend.friendName)}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {formatShortBirthDate(friend.birthDay, friend.birthMonth)}
                          <AgeElapsedText
                            birthYear={friend.birthYear}
                            birthMonth={friend.birthMonth}
                            birthDay={friend.birthDay}
                            timezone={user?.timezone}
                            prefix=" · "
                            suffix="old"
                            className="text-[10.5px] font-medium text-[#138808] dark:text-[#4ade80]"
                          />
                        </p>
                      </div>
                    </Link>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${RELATIONSHIP_COLORS[friend.relationship] || RELATIONSHIP_COLORS.Other
                        }`}
                    >
                      {friend.relationship}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      )}
    </AppShell>
  );
}
