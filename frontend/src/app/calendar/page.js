'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Sparkles,
  Loader2,
  Plus,
} from 'lucide-react';
import AppShell from '@/components/AppShell';
import { useAppUser } from '@/components/Providers';
import { apiFetch } from '@/lib/api';
import { MONTHS, RELATIONSHIP_COLORS } from '@/lib/constants';
import { isLeapYear, formatShortBirthDate, formatDisplayName } from '@/utils/birthday';
import FriendAvatar from '@/components/FriendAvatar';
import CountdownDisplay from '@/components/CountdownDisplay';
import AgeElapsedText from '@/components/AgeElapsedText';
import Toast from '@/components/Toast';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function CalendarPage() {
  const { user, token } = useAppUser();
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth() + 1); // 1-12
  const [selectedDay, setSelectedDay] = useState(today.getDate());
  const [birthdays, setBirthdays] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!token) {
      setBirthdays([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    apiFetch('/api/birthdays', { token })
      .then((data) => setBirthdays(data.birthdays || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [token]);

  const daysInViewMonth = new Date(viewYear, viewMonth, 0).getDate();
  const firstWeekday = new Date(viewYear, viewMonth - 1, 1).getDay();

  // Map day -> list of birthdays in viewed month (adjusting Feb 29 in non-leap years)
  const birthdaysByDay = useMemo(() => {
    const map = {};
    for (const b of birthdays) {
      if (b.birthMonth !== viewMonth) continue;
      const observedDay =
        b.birthMonth === 2 && b.birthDay === 29 && !isLeapYear(viewYear) ? 28 : b.birthDay;
      if (!map[observedDay]) map[observedDay] = [];
      map[observedDay].push(b);
    }
    return map;
  }, [birthdays, viewMonth, viewYear]);

  const selectedList = birthdaysByDay[selectedDay] || [];
  const upcomingList = birthdays.slice(0, 4);

  const handlePrevMonth = () => {
    if (viewMonth === 1) {
      setViewMonth(12);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
    setSelectedDay(1);
  };

  const handleNextMonth = () => {
    if (viewMonth === 12) {
      setViewMonth(1);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
    setSelectedDay(1);
  };

  const isTodayCell = (day) =>
    day === today.getDate() &&
    viewMonth === today.getMonth() + 1 &&
    viewYear === today.getFullYear();

  return (
    <AppShell>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Birthday Calendar
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Browse every celebration month by month.
          </p>
        </div>
        <Link href="/birthdays/add" className="btn-primary self-start sm:self-auto">
          <Plus className="h-4 w-4" />
          Add Birthday
        </Link>
      </div>

      <div className="mt-4">
        <Toast type="error" message={error} onClose={() => setError('')} />
      </div>

      {loading ? (
        <div className="flex min-h-[300px] items-center justify-center">
          <Loader2 className="h-7 w-7 animate-spin text-brand-600" />
        </div>
      ) : (
        <div className="mt-5 grid gap-6 lg:grid-cols-3">
          {/* Monthly Grid */}
          <div className="card p-4 sm:p-6 lg:col-span-2">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {MONTHS[viewMonth - 1]} {viewYear}
              </h2>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrevMonth}
                  aria-label="Previous month"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setViewMonth(today.getMonth() + 1);
                    setViewYear(today.getFullYear());
                    setSelectedDay(today.getDate());
                  }}
                  className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Today
                </button>
                <button
                  type="button"
                  onClick={handleNextMonth}
                  aria-label="Next month"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-semibold text-zinc-400 sm:text-xs">
              {WEEKDAYS.map((wd) => (
                <div key={wd} className="py-1.5 sm:py-2">
                  <span className="sm:hidden">{wd.slice(0, 2)}</span>
                  <span className="hidden sm:inline">{wd}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
              {Array.from({ length: firstWeekday }).map((_, idx) => (
                <div key={`empty-${idx}`} className="h-11 sm:h-20" />
              ))}

              {Array.from({ length: daysInViewMonth }, (_, idx) => idx + 1).map((day) => {
                const dayFriends = birthdaysByDay[day] || [];
                const hasBday = dayFriends.length > 0;
                const isSelected = selectedDay === day;

                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setSelectedDay(day)}
                    className={`flex h-11 flex-col items-start justify-between rounded-lg border p-1 text-left transition sm:h-20 sm:rounded-xl sm:p-2 ${
                      isSelected
                        ? 'border-[#ff6f00] bg-orange-50 ring-2 ring-orange-500/20 dark:bg-orange-500/15'
                        : hasBday
                          ? 'border-emerald-300 bg-emerald-50/70 hover:border-[#138808] dark:border-emerald-400/40 dark:bg-emerald-500/10'
                          : 'border-slate-100 bg-white hover:bg-slate-50 dark:border-white/5 dark:bg-white/[0.02] dark:hover:bg-white/5'
                    }`}
                  >
                    <span
                      className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-semibold sm:text-xs ${
                        isTodayCell(day)
                          ? 'bg-[#0b1e5b] text-white dark:bg-[#ff6f00] dark:text-white'
                          : 'text-[#0b1e5b] dark:text-slate-200'
                      }`}
                    >
                      {day}
                    </span>

                    {hasBday && (
                      <div className="w-full overflow-hidden">
                        <span className="hidden truncate rounded bg-gradient-to-r from-brand-600 to-accent-500 px-1.5 py-0.5 text-[10px] font-semibold text-white sm:block">
                          {formatDisplayName(dayFriends[0].friendName)}
                        </span>
                        <div className="flex items-center gap-0.5 sm:hidden">
                          {dayFriends.slice(0, 3).map((f) => (
                            <span
                              key={f._id}
                              className="h-1.5 w-1.5 rounded-full bg-accent-500"
                            />
                          ))}
                        </div>
                        {dayFriends.length > 1 && (
                          <span className="hidden text-[9px] font-medium text-brand-600 dark:text-brand-300 sm:block">
                            +{dayFriends.length - 1} more
                          </span>
                        )}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Date & Upcoming Panel */}
          <div className="space-y-5">
            <div className="card p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <CalendarDays className="h-4 w-4 text-brand-600 dark:text-brand-400" />
                {selectedDay} {MONTHS[viewMonth - 1]}
              </div>

              {selectedList.length === 0 ? (
                <p className="mt-4 py-6 text-center text-sm text-slate-400">
                  No birthdays on this date.
                </p>
              ) : (
                <div className="mt-4 space-y-3">
                  {selectedList.map((friend) => (
                    <div
                      key={friend._id}
                      className="rounded-xl border border-slate-100 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/50"
                    >
                      <div className="flex items-center gap-3">
                        <FriendAvatar name={friend.friendName} photo={friend.photo} size="sm" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                            {formatDisplayName(friend.friendName)}
                          </p>
                          <AgeElapsedText
                            birthYear={friend.birthYear}
                            birthMonth={friend.birthMonth}
                            birthDay={friend.birthDay}
                            timezone={user?.timezone}
                            suffix="old"
                            className="block text-[10.5px] font-medium text-[#138808] dark:text-[#4ade80]"
                          />
                          <span
                            className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${
                              RELATIONSHIP_COLORS[friend.relationship] || RELATIONSHIP_COLORS.Other
                            }`}
                          >
                            {friend.relationship}
                          </span>
                        </div>
                      </div>
                      {friend.personalNote && (
                        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                          {friend.personalNote}
                        </p>
                      )}
                      <div className="mt-3 flex gap-2">
                        <Link
                          href={`/wishes?friendId=${friend._id}`}
                          className="btn-primary flex-1 py-1.5 text-xs"
                        >
                          <Sparkles className="h-3.5 w-3.5" />
                          Wish
                        </Link>
                        <Link
                          href={`/birthdays/${friend._id}/edit`}
                          className="btn-secondary flex-1 py-1.5 text-xs"
                        >
                          Edit
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Upcoming List */}
            <div className="card p-5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Upcoming Birthdays
              </h3>
              {upcomingList.length === 0 ? (
                <p className="mt-3 text-xs text-slate-400">No birthdays saved yet.</p>
              ) : (
                <div className="mt-3 space-y-3">
                  {upcomingList.map((friend) => (
                    <div key={friend._id} className="flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <FriendAvatar name={friend.friendName} photo={friend.photo} size="sm" />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-slate-900 dark:text-white">
                            {formatDisplayName(friend.friendName)}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {formatShortBirthDate(friend.birthDay, friend.birthMonth)}
                          </p>
                        </div>
                      </div>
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
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
