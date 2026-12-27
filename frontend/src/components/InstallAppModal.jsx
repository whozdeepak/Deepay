'use client';

import { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Download,
  Share,
  MoreVertical,
  ShieldCheck,
  Sparkles,
  PartyPopper,
} from 'lucide-react';
import { usePwaInstall } from '@/hooks/usePwaInstall';

export default function InstallAppModal({ open, friendName = '', onClose }) {
  const { canPromptNative, isInstalled, isIos, promptInstall } = usePwaInstall();
  const [installing, setInstalling] = useState(false);
  const [installMessage, setInstallMessage] = useState('');
  const [showManualGuide, setShowManualGuide] = useState(false);

  if (!open || isInstalled) return null;

  const handleInstallClick = async () => {
    setInstallMessage('');
    if (!canPromptNative) {
      setShowManualGuide(true);
      return;
    }

    setInstalling(true);
    try {
      const result = await promptInstall();
      if (result?.outcome === 'accepted') {
        setInstallMessage('Deepay installed! Open it directly from your Home Screen.');
        setTimeout(() => onClose?.(), 1100);
      } else if (result?.outcome === 'dismissed') {
        setInstallMessage('No problem! You can install anytime from the Install button.');
      }
    } finally {
      setInstalling(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3.5 backdrop-blur-sm sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-modal-title"
    >
      <div className="animate-fade-up card relative max-h-[92vh] w-full max-w-sm overflow-hidden bg-white shadow-2xl shadow-[#0b1e5b]/30 dark:bg-[#0b183d]">
        <div className="brand-ribbon h-1.5 w-full" />

        <div className="max-h-[calc(92vh-6px)] overflow-y-auto p-5 sm:p-6">
          {/* Top Saved Badge (no close × button) */}
          <div className="mb-4 flex justify-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold text-[#138808] dark:bg-emerald-500/20 dark:text-[#4ade80]">
              <PartyPopper className="h-3.5 w-3.5" />
              {friendName ? `${friendName}'s Birthday Saved!` : 'Install Deepay'}
            </span>
          </div>

          {/* Play Store–Style App Card (Full Name, Zero Truncation) */}
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="flex items-center gap-3.5">
              <img
                src="/logo2.png"
                alt="Deepay app icon"
                className="h-16 w-16 shrink-0 rounded-2xl object-cover shadow-md ring-1 ring-slate-200/80 dark:ring-white/20"
              />

              <div className="min-w-0 flex-1">
                <h2
                  id="install-modal-title"
                  className="text-xl font-extrabold leading-tight text-[#0b1e5b] dark:text-white"
                >
                  Deepay
                </h2>
                <p className="text-xs font-semibold text-[#138808] dark:text-[#4ade80]">
                  deepay.ai
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Birthday &amp; Memories · Web App
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleInstallClick}
              disabled={installing}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#138808] px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-emerald-700/25 transition hover:brightness-110 active:scale-[0.98] disabled:opacity-60"
            >
              <Download className="h-4 w-4" />
              {installing ? 'Opening Install...' : 'Install'}
            </button>
          </div>

          {/* Factual 3-Column Trust Strip */}
          <div className="mt-3.5 grid grid-cols-3 divide-x divide-slate-200/80 rounded-xl border border-slate-100 py-2 text-center dark:divide-white/10 dark:border-white/10">
            <div>
              <p className="text-xs font-extrabold text-[#0b1e5b] dark:text-white">Free</p>
              <p className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">₹0 Cost</p>
            </div>
            <div>
              <p className="text-xs font-extrabold text-[#0b1e5b] dark:text-white">Instant</p>
              <p className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">Web App (PWA)</p>
            </div>
            <div className="flex flex-col items-center">
              <p className="flex items-center gap-1 text-xs font-extrabold text-[#138808] dark:text-[#4ade80]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Private
              </p>
              <p className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">Your Data Only</p>
            </div>
          </div>

          {/* Feedback / Manual Browser Guide */}
          {installMessage && (
            <p className="mt-3 rounded-xl bg-emerald-50 px-3 py-2 text-center text-xs font-semibold text-[#138808] dark:bg-emerald-500/15 dark:text-[#4ade80]">
              {installMessage}
            </p>
          )}

          {showManualGuide && !canPromptNative && (
            isIos ? (
              <div className="mt-3 rounded-xl border border-blue-200 bg-blue-50/70 p-3 text-center text-xs text-[#0b1e5b] dark:border-blue-400/30 dark:bg-blue-500/10 dark:text-blue-200">
                <p className="flex items-center justify-center gap-1.5 font-bold">
                  <Share className="h-4 w-4" />
                  iPhone / iPad par install karein
                </p>
                <p className="mt-1 text-[11px]">
                  Safari me <strong>Share</strong> icon dabao → <strong>Add to Home Screen</strong> tap karo.
                </p>
              </div>
            ) : (
              <div className="mt-3 rounded-xl border border-blue-200 bg-blue-50/70 p-3 text-center text-xs text-[#0b1e5b] dark:border-blue-400/30 dark:bg-blue-500/10 dark:text-blue-200">
                <p className="flex items-center justify-center gap-1.5 font-bold">
                  <MoreVertical className="h-4 w-4" />
                  Browser Menu se Install karein
                </p>
                <p className="mt-1 text-[11px]">
                  Menu (<strong>⋮</strong>) kholo → <strong>Install app</strong> /{' '}
                  <strong>Add to Home screen</strong> tap karo. (Direct 1-click popup{' '}
                  <strong>HTTPS / localhost</strong> par chalta hai.)
                </p>
              </div>
            )
          )}

          {/* Engaging Hook Banner */}
          <div className="mt-4 rounded-2xl border border-orange-200/80 bg-gradient-to-r from-orange-50/80 via-white to-emerald-50/80 p-3.5 text-center dark:border-orange-400/25 dark:from-orange-500/10 dark:via-[#0b183d] dark:to-emerald-500/10">
            <p className="flex items-center justify-center gap-1.5 text-xs font-extrabold text-[#0b1e5b] dark:text-white">
              <Sparkles className="h-3.5 w-3.5 text-[#ff6f00]" />
              Agar aap birthday bhool jaate hain…
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
              To <strong>Deepay</strong> aapke liye hi hai! Apno ke special din kabhi miss mat
              karo — <span className="font-semibold text-[#138808] dark:text-[#4ade80]">1 click</span>{' '}
              me pyaara wish &amp; story ready.
            </p>
          </div>

          {/* Crisp With vs Without Install Comparison */}
          <div className="mt-3 space-y-2.5">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 dark:border-emerald-500/30 dark:bg-emerald-500/10">
              <p className="text-[11px] font-extrabold uppercase tracking-wide text-[#138808] dark:text-[#4ade80]">
                Install karne ke fayde
              </p>
              <ul className="mt-2 space-y-1.5 text-[11px] leading-snug text-slate-700 dark:text-slate-200">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#138808] dark:text-[#4ade80]" />
                  <span>
                    <strong>1-Click Birthday Wish:</strong> Home Screen se app kholo aur seedha
                    WhatsApp par ready wish bhejo.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#138808] dark:text-[#4ade80]" />
                  <span>
                    <strong>No More Forgetting:</strong> Web Push reminder support ready hai
                    (live alerts next update me active honge).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#138808] dark:text-[#4ade80]" />
                  <span>
                    <strong>100% Free &amp; Private:</strong> Play Store ki zaroorat nahi — sirf
                    aapke saved birthdays aapke account me.
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-orange-200 bg-orange-50/60 p-3 dark:border-orange-500/30 dark:bg-orange-500/10">
              <p className="text-[11px] font-extrabold uppercase tracking-wide text-[#c2410c] dark:text-orange-300">
                Bina install kiye kya hoga
              </p>
              <ul className="mt-2 space-y-1.5 text-[11px] leading-snug text-slate-700 dark:text-slate-200">
                <li className="flex items-start gap-2">
                  <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ff6f00]" />
                  <span>Har baar browser khol kar link dhundhna padega — slow access.</span>
                </li>
                <li className="flex items-start gap-2">
                  <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ff6f00]" />
                  <span>Reminder na milne par kisi khaas ka birthday miss ho sakta hai.</span>
                </li>
                <li className="flex items-start gap-2">
                  <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ff6f00]" />
                  <span>iPhone par bina Home Screen install kiye push notifications nahi aate.</span>
                </li>
              </ul>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="btn-secondary mt-4 w-full py-2.5 text-xs"
          >
            Continue to Birthdays
          </button>
        </div>
      </div>
    </div>
  );
}
