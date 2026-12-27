'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { BookHeart, Trash2, Sparkles, Loader2, X, Eye } from 'lucide-react';
import AppShell from '@/components/AppShell';
import ConfirmModal from '@/components/ConfirmModal';
import Toast from '@/components/Toast';
import FriendAvatar from '@/components/FriendAvatar';
import { useAppUser } from '@/components/Providers';
import { apiFetch } from '@/lib/api';
import { formatDisplayName } from '@/utils/birthday';

export default function MemoriesPage() {
  const { token } = useAppUser();
  const [memories, setMemories] = useState([]);
  const [years, setYears] = useState([]);
  const [selectedYear, setSelectedYear] = useState('All');
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [previewMemory, setPreviewMemory] = useState(null);

  const loadMemories = useCallback(async () => {
    if (!token) {
      setMemories([]);
      setYears([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const q = selectedYear !== 'All' ? `?year=${selectedYear}` : '';
      const data = await apiFetch(`/api/memories${q}`, { token });
      setMemories(data.memories || []);
      setYears(data.years || []);
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  }, [token, selectedYear]);

  useEffect(() => {
    loadMemories();
  }, [loadMemories]);

  const groupedByYear = useMemo(() => {
    const groups = {};
    for (const mem of memories) {
      if (!groups[mem.year]) groups[mem.year] = [];
      groups[mem.year].push(mem);
    }
    return Object.entries(groups).sort(([a], [b]) => Number(b) - Number(a));
  }, [memories]);

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await apiFetch(`/api/memories/${deleteTarget._id}`, {
        token,
        method: 'DELETE',
      });
      setMemories((prev) => prev.filter((m) => m._id !== deleteTarget._id));
      setFeedback({ type: 'success', message: 'Memory deleted.' });
      setDeleteTarget(null);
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
            Birthday Memories
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Your private year-wise vault of wishes, cards, and stories.
          </p>
        </div>
        <Link href="/wishes" className="btn-primary self-start sm:self-auto">
          <Sparkles className="h-4 w-4" />
          Create Wish or Card
        </Link>
      </div>

      <div className="mt-4">
        <Toast
          type={feedback?.type}
          message={feedback?.message}
          onClose={() => setFeedback(null)}
        />
      </div>

      {years.length > 0 && (
        <div className="no-scrollbar mt-4 flex flex-nowrap gap-2 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible">
          {['All', ...years.map(String)].map((yr) => (
            <button
              key={yr}
              type="button"
              onClick={() => setSelectedYear(yr)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                selectedYear === yr
                  ? 'bg-[#ff6f00] text-white shadow-sm'
                  : 'bg-white text-[#0b1e5b] ring-1 ring-slate-200 hover:bg-orange-50 dark:bg-white/5 dark:text-slate-300 dark:ring-white/15'
              }`}
            >
              {yr}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <div className="flex min-h-[260px] items-center justify-center">
          <Loader2 className="h-7 w-7 animate-spin text-brand-600" />
        </div>
      ) : memories.length === 0 ? (
        <div className="card mt-6 flex flex-col items-center px-6 py-16 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-950/60 dark:text-brand-300">
            <BookHeart className="h-8 w-8" />
          </div>
          <h2 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
            No memories saved yet
          </h2>
          <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
            Save heartfelt birthday wishes, generated cards, or 9:16 stories to revisit them year
            after year.
          </p>
          <Link href="/wishes" className="btn-primary mt-6">
            <Sparkles className="h-4 w-4" />
            Create Your First Memory
          </Link>
        </div>
      ) : (
        <div className="mt-6 space-y-8">
          {groupedByYear.map(([year, items]) => (
            <section key={year}>
              <div className="mb-3 flex items-center gap-3">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">{year}</h2>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                  {items.length} {items.length === 1 ? 'memory' : 'memories'}
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((mem) => {
                  const friend = mem.birthdayId;
                  return (
                    <div key={mem._id} className="card flex flex-col overflow-hidden">
                      {mem.cardImage && (
                        <button
                          type="button"
                          onClick={() => setPreviewMemory(mem)}
                          className="group relative h-44 w-full overflow-hidden bg-slate-100 dark:bg-slate-800"
                        >
                          <img
                            src={mem.cardImage}
                            alt={`Birthday memory for ${friend?.friendName || 'friend'}`}
                            loading="lazy"
                            className="h-full w-full object-cover transition group-hover:scale-[1.03]"
                          />
                        </button>
                      )}

                      <div className="flex flex-1 flex-col p-4">
                        <div className="flex items-center gap-2.5">
                          <FriendAvatar
                            name={friend?.friendName || 'Friend'}
                            photo={friend?.photo}
                            size="sm"
                          />
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                              {formatDisplayName(friend?.friendName || 'Friend')}
                            </p>
                            <p className="text-[11px] text-slate-400">
                              {new Date(mem.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                        </div>

                        <p className="mt-3 line-clamp-4 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {mem.message}
                        </p>

                        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
                          <button
                            type="button"
                            onClick={() => setPreviewMemory(mem)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:underline dark:text-brand-400"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            View
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(mem)}
                            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Preview Modal */}
      {previewMemory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="card max-h-[90vh] w-full max-w-lg overflow-y-auto p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {previewMemory.birthdayId?.friendName || 'Birthday Memory'} · {previewMemory.year}
                </h3>
                <p className="text-xs text-slate-400">
                  Saved on {new Date(previewMemory.createdAt).toLocaleDateString()}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewMemory(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Close preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {previewMemory.cardImage && (
              <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
                <img
                  src={previewMemory.cardImage}
                  alt="Saved birthday card"
                  className="mx-auto max-h-[380px] w-auto object-contain"
                />
              </div>
            )}

            <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              {previewMemory.message}
            </p>
          </div>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete this memory?"
        message="This birthday memory will be permanently removed from your account."
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </AppShell>
  );
}
