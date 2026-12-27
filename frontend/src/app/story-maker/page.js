'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Upload, Download, BookmarkPlus, Loader2, X } from 'lucide-react';
import AppShell from '@/components/AppShell';
import Toast from '@/components/Toast';
import { useAppUser } from '@/components/Providers';
import { apiFetch } from '@/lib/api';
import { CARD_TEMPLATES, renderStoryCanvas } from '@/utils/canvasRender';
import { compressImageFile, downloadDataUrl } from '@/utils/image';
import { getFirstName } from '@/utils/birthday';

function StoryMakerContent() {
  const searchParams = useSearchParams();
  const initialFriendId = searchParams.get('friendId') || '';
  const { token } = useAppUser();

  const [friends, setFriends] = useState([]);
  const [selectedFriendId, setSelectedFriendId] = useState(initialFriendId);
  const [friendName, setFriendName] = useState('');
  const [message, setMessage] = useState(
    'Wishing you endless laughter, sweet memories, and the brightest year ahead!'
  );
  const [photo, setPhoto] = useState('');
  const [templateId, setTemplateId] = useState('deepay-tricolor');
  const [format, setFormat] = useState('png'); // 'png' | 'jpeg'
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const canvasRef = useRef(null);

  useEffect(() => {
    if (!token) return;
    apiFetch('/api/birthdays', { token })
      .then((data) => {
        const list = data.birthdays || [];
        setFriends(list);
        if (initialFriendId) {
          const found = list.find((f) => f._id === initialFriendId);
          if (found) {
            setFriendName(getFirstName(found.friendName));
            setPhoto(found.photo || '');
          }
        }
      })
      .catch(() => {});
  }, [token, initialFriendId]);

  useEffect(() => {
    if (!canvasRef.current) return;
    renderStoryCanvas(canvasRef.current, {
      templateId,
      friendName: friendName || 'Friend',
      message,
      photo,
    });
  }, [templateId, friendName, message, photo]);

  const handleSelectFriend = (id) => {
    setSelectedFriendId(id);
    const found = friends.find((f) => f._id === id);
    if (found) {
      setFriendName(getFirstName(found.friendName));
      setPhoto(found.photo || '');
    }
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, { maxSize: 800, quality: 0.85 });
      setPhoto(dataUrl);
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
    } finally {
      e.target.value = '';
    }
  };

  const handleDownload = () => {
    if (!canvasRef.current) return;
    const mime = format === 'jpeg' ? 'image/jpeg' : 'image/png';
    const dataUrl = canvasRef.current.toDataURL(mime, 0.92);
    const safeName = (friendName || 'story').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    downloadDataUrl(dataUrl, `birthday-story-${safeName}.${format}`);
  };

  const handleSaveToMemories = async () => {
    setFeedback(null);
    if (!selectedFriendId) {
      setFeedback({
        type: 'error',
        message: 'Select a saved friend first to archive this story in Memories.',
      });
      return;
    }
    if (!canvasRef.current) return;

    setSaving(true);
    try {
      // Export compact thumbnail for lightweight DB storage
      const tempCanvas = document.createElement('canvas');
      tempCanvas.width = 432;
      tempCanvas.height = 768;
      tempCanvas.getContext('2d').drawImage(canvasRef.current, 0, 0, 432, 768);
      const thumb = tempCanvas.toDataURL('image/jpeg', 0.72);

      await apiFetch('/api/memories', {
        token,
        method: 'POST',
        body: {
          birthdayId: selectedFriendId,
          message: message.trim() || `Happy Birthday, ${friendName}!`,
          cardImage: thumb,
          year: new Date().getFullYear(),
        },
      });
      setFeedback({ type: 'success', message: 'Story saved to your Memories!' });
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppShell>
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          One-Click Story Maker
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Create vertical 9:16 stories ready for Instagram or WhatsApp Status.
        </p>
      </div>

      <div className="mt-4">
        <Toast
          type={feedback?.type}
          message={feedback?.message}
          onClose={() => setFeedback(null)}
        />
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-5">
        {/* Controls */}
        <div className="card space-y-5 p-5 lg:col-span-2">
          <div>
            <label htmlFor="story-friend" className="label-text">
              Select Friend <span className="font-normal text-slate-400">(optional)</span>
            </label>
            <select
              id="story-friend"
              value={selectedFriendId}
              onChange={(e) => handleSelectFriend(e.target.value)}
              className="input-field"
            >
              <option value="">-- Custom story --</option>
              {friends.map((f) => (
                <option key={f._id} value={f._id}>
                  {f.friendName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="story-name" className="label-text">
              Friend&apos;s Name
            </label>
            <input
              id="story-name"
              type="text"
              placeholder="e.g., Ananya"
              value={friendName}
              onChange={(e) => setFriendName(e.target.value)}
              className="input-field"
            />
          </div>

          <div>
            <span className="label-text">Photo</span>
            <div className="flex flex-wrap items-center gap-2">
              <label className="btn-secondary cursor-pointer py-2 text-xs">
                <Upload className="h-3.5 w-3.5" />
                {photo ? 'Replace Photo' : 'Upload Photo'}
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
              {photo && (
                <button
                  type="button"
                  onClick={() => setPhoto('')}
                  className="inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
                >
                  <X className="h-3.5 w-3.5" />
                  Clear
                </button>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="story-msg" className="label-text">
              Birthday Message
            </label>
            <textarea
              id="story-msg"
              rows={4}
              maxLength={400}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="input-field resize-none"
            />
          </div>

          <div>
            <span className="label-text">Story Template</span>
            <div className="grid grid-cols-2 gap-2">
              {CARD_TEMPLATES.map((tpl) => (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => setTemplateId(tpl.id)}
                  className={`flex items-center gap-2 rounded-xl border p-2.5 text-xs font-semibold transition ${
                    templateId === tpl.id
                      ? 'border-brand-500 ring-2 ring-brand-500/20'
                      : 'border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <span
                    className="h-5 w-5 shrink-0 rounded-full"
                    style={{
                      background: `linear-gradient(135deg, ${tpl.bgStart}, ${tpl.bgEnd})`,
                    }}
                  />
                  <span className="truncate text-slate-800 dark:text-slate-200">{tpl.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="label-text">Download Format</span>
            <div className="grid grid-cols-2 gap-2">
              {['png', 'jpeg'].map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => setFormat(fmt)}
                  className={`rounded-xl border py-2 text-xs font-semibold uppercase transition ${
                    format === fmt
                      ? 'border-brand-500 bg-brand-50 text-brand-700 dark:border-brand-400 dark:bg-brand-950/60 dark:text-brand-300'
                      : 'border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300'
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5 pt-1">
            <button type="button" onClick={handleDownload} className="btn-primary w-full">
              <Download className="h-4 w-4" />
              Download 9:16 Story ({format.toUpperCase()})
            </button>
            <button
              type="button"
              onClick={handleSaveToMemories}
              disabled={saving}
              className="btn-secondary w-full"
            >
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <BookmarkPlus className="h-4 w-4" />
              )}
              Save to Memories
            </button>
          </div>
        </div>

        {/* 9:16 Preview */}
        <div className="card flex flex-col items-center justify-center p-5 lg:col-span-3">
          <p className="mb-3 text-xs font-medium text-slate-400">
            Live Preview · 9:16 Vertical (1080 × 1920 export)
          </p>
          <div className="w-full max-w-[260px] overflow-hidden rounded-3xl border border-zinc-200 shadow-2xl shadow-violet-950/20 dark:border-white/15 sm:max-w-[300px]">
            <canvas
              ref={canvasRef}
              className="block h-auto w-full"
              aria-label="9:16 birthday story preview"
            />
          </div>
        </div>
      </div>
    </AppShell>
  );
}

export default function StoryMakerPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <Loader2 className="h-7 w-7 animate-spin text-brand-600" />
        </div>
      }
    >
      <StoryMakerContent />
    </Suspense>
  );
}
