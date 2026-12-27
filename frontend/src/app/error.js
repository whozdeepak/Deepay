'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { RefreshCw, Home, AlertTriangle } from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';

export default function ErrorPage({ error, reset }) {
  useEffect(() => {
    console.error('Deepay runtime error:', error);
  }, [error]);

  return (
    <div className="royal-surface relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-white px-4 py-10 text-center dark:bg-[#07112e]">
      {/* Soft ambient celebration glows */}
      <div className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-[#ff6f00]/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-1/4 h-72 w-72 rounded-full bg-[#138808]/15 blur-3xl" />

      <div className="animate-fade-up relative z-10 flex w-full max-w-lg flex-col items-center">
        {/* Brand Header */}
        <BrandLogo href="/" showTagline size="sm" />

        {/* Birthday Cake Image */}
        <div className="animate-float-slow mt-6 w-full max-w-[280px] overflow-hidden rounded-3xl bg-white dark:p-2 dark:shadow-2xl dark:shadow-black/40 dark:ring-1 dark:ring-white/15 sm:max-w-[340px]">
          <img
            src="/hero-birthday.jpg"
            alt="Deepay birthday celebration cake"
            className="block h-auto w-full object-contain mix-blend-multiply dark:rounded-2xl dark:mix-blend-normal"
          />
        </div>

        {/* Status Badge */}
        <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3.5 py-1 text-xs font-bold text-rose-600 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-300">
          <AlertTriangle className="h-3.5 w-3.5" />
          <span>Something Went Wrong</span>
        </div>

        <h1 className="mt-3 text-3xl font-black tracking-tight text-[#0b1e5b] dark:text-white sm:text-4xl">
          Hold on, let&apos;s <span className="text-[#ff6f00]">fix this!</span>
        </h1>

        <p className="mt-2.5 max-w-md text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
          We hit a small hiccup while loading this page. Your birthdays and memories are completely
          safe — try refreshing or head back home.
        </p>

        {/* Action Buttons */}
        <div className="mt-7 flex w-full max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={() => reset()}
            className="btn-primary px-6 py-3 text-sm"
          >
            <RefreshCw className="h-4 w-4" />
            Try Again
          </button>
          <Link href="/" className="btn-green px-6 py-3 text-sm">
            <Home className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
