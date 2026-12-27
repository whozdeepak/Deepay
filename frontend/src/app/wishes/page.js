'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  Sparkles,
  Copy,
  Check,
  MessageCircle,
  RefreshCw,
  Download,
  BookmarkPlus,
  CreditCard,
  Loader2,
} from 'lucide-react';
import AppShell from '@/components/AppShell';
import Toast from '@/components/Toast';
import { useAppUser } from '@/components/Providers';
import { useLanguage } from '@/components/LanguageProvider';
import { apiFetch } from '@/lib/api';
import { RELATIONSHIPS } from '@/lib/constants';
import { WISH_STYLES, generateWish } from '@/utils/wishTemplates';
import { CARD_TEMPLATES, renderBirthdayCard } from '@/utils/canvasRender';
import { buildWhatsAppUrl, getFirstName } from '@/utils/birthday';
import { downloadDataUrl } from '@/utils/image';

function WishesContent() {
  const searchParams = useSearchParams();
  const initialFriendId = searchParams.get('friendId') || '';
  const { token } = useAppUser();
  const { language, t } = useLanguage();

  const [friends, setFriends] = useState([]);
  const [selectedFriendId, setSelectedFriendId] = useState(initialFriendId);
  const [friendName, setFriendName] = useState('');
  const [relationship, setRelationship] = useState('Friend');
  const [style, setStyle] = useState('Friendly');
  const [seedIndex, setSeedIndex] = useState(0);
  const [wishText, setWishText] = useState('');
  const [copied, setCopied] = useState(false);

  const [activeTab, setActiveTab] = useState('wish'); // 'wish' | 'card'
  const [cardTemplate, setCardTemplate] = useState('deepay-tricolor');
  const [savingMemory, setSavingMemory] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const canvasRef = useRef(null);

  // Load saved friends list (also keeps default wish synced to active language for guests)
  useEffect(() => {
    if (!token) {
      setWishText(
        generateWish({
          friendName: friendName || 'Friend',
          relationship,
          style,
          seedIndex: 0,
          language,
        })
      );
      return;
    }
    apiFetch('/api/birthdays', { token })
      .then((data) => {
        const list = data.birthdays || [];
        setFriends(list);
        if (initialFriendId) {
          const found = list.find((f) => f._id === initialFriendId);
          if (found) {
            const first = getFirstName(found.friendName);
            setFriendName(first);
            setRelationship(found.relationship);
            setWishText(
              generateWish({
                friendName: first,
                relationship: found.relationship,
                style: 'Friendly',
                seedIndex: 0,
                language,
              })
            );
            return;
          }
        }
        setWishText(
          generateWish({
            friendName: 'Friend',
            relationship: 'Friend',
            style: 'Friendly',
            seedIndex: 0,
            language,
          })
        );
      })
      .catch(() => {});
  }, [token, initialFriendId, language]);

  const selectedFriend = friends.find((f) => f._id === selectedFriendId) || null;

  const handleSelectFriend = (id) => {
    setSelectedFriendId(id);
    const found = friends.find((f) => f._id === id);
    if (found) {
      const first = getFirstName(found.friendName);
      setFriendName(first);
      setRelationship(found.relationship);
      setWishText(
        generateWish({
          friendName: first,
          relationship: found.relationship,
          style,
          seedIndex: 0,
          language,
        })
      );
    }
  };

  const handleGenerate = (nextStyle = style, nextSeed = seedIndex) => {
    setStyle(nextStyle);
    setSeedIndex(nextSeed);
    setWishText(
      generateWish({
        friendName: friendName || 'Friend',
        relationship,
        style: nextStyle,
        seedIndex: nextSeed,
        language,
      })
    );
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(wishText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setFeedback({ type: 'error', message: 'Could not copy to clipboard.' });
    }
  };

  // Render live digital card on canvas whenever inputs change
  useEffect(() => {
    if (activeTab !== 'card' || !canvasRef.current) return;
    renderBirthdayCard(canvasRef.current, {
      templateId: cardTemplate,
      friendName: friendName || 'Friend',
      message: wishText,
    });
  }, [activeTab, cardTemplate, friendName, wishText]);

  const handleDownloadCard = () => {
    if (!canvasRef.current) return;
    const dataUrl = canvasRef.current.toDataURL('image/png');
    const safeName = (friendName || 'birthday').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    downloadDataUrl(dataUrl, `birthday-card-${safeName}.png`);
  };

  const handleSaveMemory = async (includeCard = false) => {
    setFeedback(null);
    if (!selectedFriendId) {
      setFeedback({
        type: 'error',
        message: 'Please select a saved friend from your list above to save a memory.',
      });
      return;
    }
    if (!wishText.trim()) {
      setFeedback({ type: 'error', message: 'Please write or generate a wish message first.' });
      return;
    }

    setSavingMemory(true);
    try {
      let cardImage = '';
      if (includeCard && canvasRef.current) {
        cardImage = canvasRef.current.toDataURL('image/jpeg', 0.72);
      }

      await apiFetch('/api/memories', {
        token,
        method: 'POST',
        body: {
          birthdayId: selectedFriendId,
          message: wishText.trim(),
          cardImage,
          year: new Date().getFullYear(),
        },
      });
      setFeedback({
        type: 'success',
        message: includeCard
          ? 'Birthday card & wish saved to your Memories!'
          : 'Birthday wish saved to your Memories!',
      });
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
    } finally {
      setSavingMemory(false);
    }
  };

  return (
    <AppShell>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {t('wishesCards')}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t('wishesSubtitle')}
          </p>
        </div>

        <div className="inline-flex w-full rounded-full border border-slate-200 bg-white p-1 dark:border-white/15 dark:bg-white/5 sm:w-auto">
          <button
            type="button"
            onClick={() => setActiveTab('wish')}
            className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition sm:flex-none ${
              activeTab === 'wish'
                ? 'bg-[#ff6f00] text-white shadow-sm'
                : 'text-[#0b1e5b] hover:text-[#ff6f00] dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Wish Generator
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('card')}
            className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition sm:flex-none ${
              activeTab === 'card'
                ? 'bg-[#138808] text-white shadow-sm'
                : 'text-[#0b1e5b] hover:text-[#138808] dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            <CreditCard className="h-3.5 w-3.5" />
            Card Maker
          </button>
        </div>
      </div>

      <div className="mt-4">
        <Toast
          type={feedback?.type}
          message={feedback?.message}
          onClose={() => setFeedback(null)}
        />
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-5">
        {/* Controls Column */}
        <div className="card space-y-5 p-5 lg:col-span-2">
          <div>
            <label htmlFor="select-friend" className="label-text">
              Choose from saved friends <span className="font-normal text-slate-400">(optional)</span>
            </label>
            <select
              id="select-friend"
              value={selectedFriendId}
              onChange={(e) => handleSelectFriend(e.target.value)}
              className="input-field"
            >
              <option value="">-- Enter name manually --</option>
              {friends.map((f) => (
                <option key={f._id} value={f._id}>
                  {f.friendName} ({f.relationship})
                </option>
              ))}
            </select>
            {friends.length === 0 && (
              <p className="mt-1.5 text-xs text-slate-400">
                <Link href="/birthdays/add" className="text-brand-600 underline dark:text-brand-400">
                  Add a birthday
                </Link>{' '}
                to save wishes directly to Memories.
              </p>
            )}
          </div>

          <div>
            <label htmlFor="wish-name" className="label-text">
              Friend&apos;s Name
            </label>
            <input
              id="wish-name"
              type="text"
              placeholder="e.g., Rohan"
              value={friendName}
              onChange={(e) => setFriendName(e.target.value)}
              className="input-field"
            />
          </div>

          <div>
            <label htmlFor="wish-rel" className="label-text">
              Relationship
            </label>
            <select
              id="wish-rel"
              value={relationship}
              onChange={(e) => setRelationship(e.target.value)}
              className="input-field"
            >
              {RELATIONSHIPS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          <div>
            <span className="label-text">Wish Style</span>
            <div className="grid grid-cols-2 gap-2">
              {WISH_STYLES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => handleGenerate(s.id, seedIndex + 1)}
                  className={`rounded-xl border px-3 py-2.5 text-left transition ${
                    style === s.id
                      ? 'border-brand-500 bg-brand-50 text-brand-700 dark:border-brand-400 dark:bg-brand-950/60 dark:text-brand-300'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300'
                  }`}
                >
                  <p className="text-xs font-semibold">{s.label}</p>
                  <p className="text-[11px] opacity-75">{s.description}</p>
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleGenerate(style, seedIndex + 1)}
            className="btn-primary w-full"
          >
            <RefreshCw className="h-4 w-4" />
            Generate New Wish
          </button>

          {activeTab === 'card' && (
            <div>
              <span className="label-text">Card Design</span>
              <div className="grid grid-cols-2 gap-2">
                {CARD_TEMPLATES.map((tpl) => (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => setCardTemplate(tpl.id)}
                    className={`flex items-center gap-2 rounded-xl border p-2.5 text-xs font-semibold transition ${
                      cardTemplate === tpl.id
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
          )}
        </div>

        {/* Preview / Editor Column */}
        <div className="card space-y-5 p-5 lg:col-span-3">
          {activeTab === 'wish' ? (
            <>
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Personalized Message
                </h2>
                <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-700 dark:bg-brand-950/60 dark:text-brand-300">
                  {style}
                </span>
              </div>

              <textarea
                rows={7}
                value={wishText}
                onChange={(e) => setWishText(e.target.value)}
                maxLength={1000}
                placeholder="Your generated birthday wish will appear here..."
                className="input-field resize-none text-base leading-relaxed"
              />

              <div className="flex flex-wrap gap-2.5">
                <button type="button" onClick={handleCopy} className="btn-secondary">
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-500" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy Wish
                    </>
                  )}
                </button>

                <a
                  href={buildWhatsAppUrl(selectedFriend?.friendWhatsapp || '', wishText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  Share on WhatsApp
                </a>

                <button
                  type="button"
                  onClick={() => handleSaveMemory(false)}
                  disabled={savingMemory}
                  className="btn-primary"
                >
                  {savingMemory ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <BookmarkPlus className="h-4 w-4" />
                  )}
                  Save to Memories
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Digital Card Preview
                </h2>
                <span className="text-xs text-slate-400">1200 × 800 px</span>
              </div>

              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800">
                <canvas
                  ref={canvasRef}
                  className="block h-auto w-full"
                  aria-label="Birthday card preview"
                />
              </div>

              <div>
                <label htmlFor="card-message" className="label-text">
                  Edit Card Message
                </label>
                <textarea
                  id="card-message"
                  rows={3}
                  value={wishText}
                  onChange={(e) => setWishText(e.target.value)}
                  maxLength={1000}
                  className="input-field resize-none"
                />
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button type="button" onClick={handleDownloadCard} className="btn-primary">
                  <Download className="h-4 w-4" />
                  Download Card (PNG)
                </button>
                <button
                  type="button"
                  onClick={() => handleSaveMemory(true)}
                  disabled={savingMemory}
                  className="btn-secondary"
                >
                  {savingMemory ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <BookmarkPlus className="h-4 w-4" />
                  )}
                  Save Card to Memories
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </AppShell>
  );
}

export default function WishesPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <Loader2 className="h-7 w-7 animate-spin text-brand-600" />
        </div>
      }
    >
      <WishesContent />
    </Suspense>
  );
}
