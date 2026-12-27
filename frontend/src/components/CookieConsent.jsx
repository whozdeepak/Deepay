'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Cookie, X } from 'lucide-react';

const STORAGE_KEY = 'deepay_cookie_consent_v1';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) setVisible(true);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const accept = () => {
    try {
      localStorage.setItem(STORAGE_KEY, 'accepted');
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie notice"
      className="fixed bottom-3 left-3 right-3 z-40 mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white/95 p-3.5 shadow-xl backdrop-blur-md dark:border-white/15 dark:bg-[#0d1b45]/95 sm:bottom-5 sm:left-5 sm:right-auto sm:p-4"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#ff6f00] dark:bg-orange-500/15">
          <Cookie className="h-4 w-4" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            We use essential cookies and third-party advertising cookies to improve your experience.
            Read our{' '}
            <Link href="/privacy-policy" className="font-semibold text-[#ff6f00] underline">
              Privacy Policy
            </Link>
            .
          </p>
          <div className="mt-2.5 flex items-center gap-2">
            <button
              type="button"
              onClick={accept}
              className="rounded-full bg-[#138808] px-3.5 py-1 text-[11px] font-bold text-white transition hover:opacity-90"
            >
              Got it
            </button>
            <Link
              href="/privacy-policy"
              className="rounded-full border border-slate-200 px-3 py-1 text-[11px] font-semibold text-[#0b1e5b] hover:bg-slate-50 dark:border-white/15 dark:text-slate-200 dark:hover:bg-white/10"
            >
              Learn more
            </Link>
          </div>
        </div>
        <button
          type="button"
          onClick={accept}
          aria-label="Dismiss cookie notice"
          className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-white/10"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
