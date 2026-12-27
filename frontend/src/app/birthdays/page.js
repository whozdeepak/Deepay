'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  Sparkles,
  Loader2,
  Cake,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import AppShell from '@/components/AppShell';
import { useAppUser } from '@/components/Providers';
import { apiFetch } from '@/lib/api';
import { RELATIONSHIPS, RELATIONSHIP_COLORS } from '@/lib/constants';
import { formatBirthDate, buildWhatsAppUrl, formatDisplayName, getFirstName } from '@/utils/birthday';
import FriendAvatar from '@/components/FriendAvatar';
import CountdownDisplay from '@/components/CountdownDisplay';
import AgeElapsedText from '@/components/AgeElapsedText';
import ConfirmModal from '@/components/ConfirmModal';
import Toast from '@/components/Toast';

export default function BirthdaysPage() {
  const { user, token } = useAppUser();
  const PAGE_SIZE = 4;
  const [birthdays, setBirthdays] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [relationship, setRelationship] = useState('All');
  const [feedback, setFeedback] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadBirthdays = useCallback(async (targetPage = page) => {
    if (!token) {
      setBirthdays([]);
      setTotal(0);
      setTotalPages(1);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.set('page', String(targetPage));
      params.set('limit', String(PAGE_SIZE));
      if (search.trim()) params.set('search', search.trim());
      if (relationship !== 'All') params.set('relationship', relationship);
      const data = await apiFetch(`/api/birthdays?${params.toString()}`, { token });
      setBirthdays(data.birthdays || []);
      setTotal(data.total ?? (data.birthdays?.length || 0));
      setPage(data.page || 1);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  }, [token, search, relationship, page]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadBirthdays(page);
    }, 200);
    return () => clearTimeout(timer);
  }, [loadBirthdays, page]);

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await apiFetch(`/api/birthdays/${deleteTarget._id}`, {
        token,
        method: 'DELETE',
      });
      setFeedback({ type: 'success', message: `${deleteTarget.friendName} was deleted.` });
      setDeleteTarget(null);
      await loadBirthdays(page);
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <AppShell>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Birthdays
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Search, filter, and manage everyone you celebrate.
          </p>
        </div>
        <Link href="/birthdays/add" className="btn-primary self-start sm:self-auto">
          <Plus className="h-4 w-4" />
          Add Birthday
        </Link>
      </div>

      <div className="mt-4">
        <Toast
          type={feedback?.type}
          message={feedback?.message}
          onClose={() => setFeedback(null)}
        />
      </div>

      {/* Search & Relationship Filter */}
      <div className="card mt-4 space-y-3 p-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search by name or note..."
            className="input-field pl-10"
          />
        </div>
        <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible">
          {['All', ...RELATIONSHIPS].map((rel) => (
            <button
              key={rel}
              type="button"
              onClick={() => {
                setRelationship(rel);
                setPage(1);
              }}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                relationship === rel
                  ? 'bg-[#ff6f00] text-white shadow-sm'
                  : 'bg-slate-100 text-[#0b1e5b] hover:bg-orange-50 hover:text-[#ff6f00] dark:bg-white/10 dark:text-slate-300 dark:hover:bg-white/15'
              }`}
            >
              {rel}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="mt-5">
        {loading ? (
          <div className="flex min-h-[240px] items-center justify-center">
            <Loader2 className="h-7 w-7 animate-spin text-brand-600" />
          </div>
        ) : birthdays.length === 0 ? (
          <div className="card flex flex-col items-center px-6 py-14 text-center">
            <Cake className="h-10 w-10 text-brand-400" />
            <h2 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
              {search || relationship !== 'All' ? 'No matching birthdays' : 'No birthdays yet'}
            </h2>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
              {search || relationship !== 'All'
                ? 'Try clearing your search or selecting another relationship.'
                : 'Add your first friend to start counting down to their big day.'}
            </p>
            <Link href="/birthdays/add" className="btn-primary mt-5">
              <Plus className="h-4 w-4" />
              Add Birthday
            </Link>
          </div>
        ) : (
          <>
          <div className="grid gap-4 sm:grid-cols-2">
            {birthdays.map((friend) => (
              <div
                key={friend._id}
                className={`card flex flex-col justify-between gap-4 p-5 transition hover:shadow-soft ${
                  friend.countdown?.isToday
                    ? 'border-accent-300 ring-1 ring-accent-200 dark:border-accent-700 dark:ring-accent-900'
                    : ''
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <FriendAvatar name={friend.friendName} photo={friend.photo} size="md" />
                    <div className="min-w-0">
                      <h3 className="truncate text-base font-semibold text-slate-900 dark:text-white">
                        {formatDisplayName(friend.friendName)}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {formatBirthDate(friend.birthDay, friend.birthMonth, friend.birthYear)}
                        {friend.countdown?.turningAge
                          ? ` · Turning ${friend.countdown.turningAge}`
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
                      <span
                        className={`mt-1.5 inline-block rounded-full px-2 py-0.5 text-[11px] font-medium ${
                          RELATIONSHIP_COLORS[friend.relationship] || RELATIONSHIP_COLORS.Other
                        }`}
                      >
                        {friend.relationship}
                      </span>
                    </div>
                  </div>
                  <CountdownDisplay
                    birthMonth={friend.birthMonth}
                    birthDay={friend.birthDay}
                    birthYear={friend.birthYear}
                    timezone={user?.timezone}
                  />
                </div>

                {friend.personalNote && (
                  <p className="line-clamp-2 rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-600 dark:bg-slate-800/60 dark:text-slate-300">
                    {friend.personalNote}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                  <div className="flex items-center gap-1.5">
                    <Link
                      href={`/wishes?friendId=${friend._id}`}
                      className="inline-flex items-center gap-1 rounded-lg bg-brand-50 px-2.5 py-1.5 text-xs font-semibold text-brand-700 hover:bg-brand-100 dark:bg-brand-950/60 dark:text-brand-300"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Wish
                    </Link>
                    {friend.friendWhatsapp && (
                      <a
                        href={buildWhatsAppUrl(
                          friend.friendWhatsapp,
                          `Happy Birthday, ${getFirstName(friend.friendName)}! Wishing you a joyful year ahead!`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-300"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        WhatsApp
                      </a>
                    )}
                  </div>

                  <div className="flex items-center gap-1">
                    <Link
                      href={`/birthdays/${friend._id}/edit`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                      aria-label={`Edit ${friend.friendName}`}
                    >
                      <Pencil className="h-4 w-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(friend)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-rose-500 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40"
                      aria-label={`Delete ${friend.friendName}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Lightweight Pagination Bar (4 upcoming birthdays per page) */}
          {total > PAGE_SIZE && (
            <div className="card mt-5 flex flex-col items-center justify-between gap-3 px-4 py-3 sm:flex-row">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Showing{' '}
                <strong className="text-[#0b1e5b] dark:text-white">
                  {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, total)}
                </strong>{' '}
                of <strong className="text-[#0b1e5b] dark:text-white">{total}</strong> birthdays
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={page <= 1 || loading}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="btn-secondary px-3 py-1.5 text-xs disabled:opacity-40"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Prev
                </button>
                <span className="px-2 text-xs font-bold text-[#0b1e5b] tabular-nums dark:text-white">
                  {page} / {totalPages}
                </span>
                <button
                  type="button"
                  disabled={page >= totalPages || loading}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="btn-secondary px-3 py-1.5 text-xs disabled:opacity-40"
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
          </>
        )}
      </div>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title={`Delete ${deleteTarget?.friendName}?`}
        message="This will permanently remove this birthday and any saved memories linked to it."
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </AppShell>
  );
}
