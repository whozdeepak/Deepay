'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { signIn, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import {
  Loader2,
  AlertCircle,
  ShieldCheck,
  Lock,
  Smartphone,
  Sparkles,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';
import ThemeToggle from '@/components/ThemeToggle';
import { BRAND_NAME } from '@/lib/constants';

export default function LoginPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [signingIn, setSigningIn] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    // Pre-warm sleeping Render free-tier backend as soon as login page opens
    const apiBase = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000').replace(/\/$/, '');
    fetch(`${apiBase}/api/health`, { mode: 'cors', cache: 'no-store' }).catch(() => {});
  }, []);

  useEffect(() => {
    if (status === 'authenticated') {
      if (session?.authError) {
        setErrorMsg(session.authError);
      } else if (session?.backendToken) {
        router.replace('/dashboard');
      }
    }
  }, [status, session, router]);

  const handleGoogleLogin = async () => {
    setErrorMsg('');
    setSigningIn(true);
    try {
      await signIn('google', { callbackUrl: '/dashboard' });
    } catch {
      setErrorMsg('Unable to start Google Sign-In. Please try again.');
      setSigningIn(false);
    }
  };

  return (
    <div className="royal-surface relative flex min-h-screen flex-col items-center justify-center bg-white px-3.5 py-6 dark:bg-[#07112e] sm:px-6 sm:py-10">
      <div className="brand-ribbon fixed left-0 right-0 top-0 z-30 h-1" />

      <div className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-[#ff6f00]/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-1/4 h-72 w-72 rounded-full bg-[#138808]/15 blur-3xl" />

      {/* Top Controls */}
      <div className="mx-auto mb-4 flex w-full max-w-5xl items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#0b1e5b] shadow-sm transition hover:border-orange-300 hover:text-[#ff6f00] dark:border-white/15 dark:bg-white/5 dark:text-slate-200"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </Link>
        <ThemeToggle className="h-9 w-9 rounded-full" />
      </div>

      {/* Split Card: Left Celebration Visual + Right Login Panel */}
      <div className="animate-fade-up card relative w-full max-w-5xl overflow-hidden shadow-2xl shadow-[#0b1e5b]/15 dark:shadow-black/60">
        <div className="brand-ribbon h-1.5 w-full" />

        <div className="grid lg:grid-cols-12">
          {/* LEFT: Seamless White Celebration Visual */}
          <div className="relative flex flex-col items-center justify-center overflow-hidden bg-white p-6 text-center dark:bg-[#07112e] sm:p-8 lg:col-span-6 lg:border-r lg:border-slate-100 dark:lg:border-white/10">
            {/* Subtle corner wave */}
            <svg
              aria-hidden="true"
              viewBox="0 0 220 140"
              className="pointer-events-none absolute -left-2 -top-2 h-24 w-36 opacity-85"
              fill="none"
            >
              <path d="M0 0 H160 C110 50 55 75 0 115 Z" fill="#FF6F00" />
              <path d="M0 110 C65 80 120 50 175 0 H205 C140 65 75 105 0 140 Z" fill="#138808" />
            </svg>

            <span className="relative z-10 inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50/90 px-3.5 py-1 text-[11px] font-bold text-[#c2410c] dark:border-orange-400/30 dark:bg-orange-500/15 dark:text-orange-300">
              <Sparkles className="h-3.5 w-3.5" />
              Celebrate Smarter
            </span>

            <div className="animate-float-slow relative z-10 mt-4 w-full max-w-[260px] overflow-hidden rounded-3xl bg-white dark:p-2 dark:ring-1 dark:ring-white/15 sm:max-w-[380px]">
              <img
                src="/hero-birthday.jpg"
                alt="Deepay birthday celebration cake"
                className="block h-auto w-full object-contain mix-blend-multiply dark:rounded-2xl dark:mix-blend-normal"
              />
            </div>

            <h2 className="mt-4 text-xl font-black tracking-tight text-[#0b1e5b] dark:text-white sm:text-2xl">
              Every Birthday <span className="text-[#ff6f00]">Matters.</span>
            </h2>
            <p className="mt-1 text-xs font-semibold text-[#0b1e5b]/80 dark:text-slate-300">
              Birthday <span className="text-[#ff6f00]">Never</span> Forget. just{' '}
              <span className="text-[#138808] dark:text-[#4ade80]">Always</span> Celebrate.
            </p>

            <div className="mt-4 hidden flex-wrap justify-center gap-2 text-[11px] font-semibold sm:flex">
              <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[#0b1e5b] dark:border-white/15 dark:bg-white/5 dark:text-white">
                Live Countdowns
              </span>
              <span className="rounded-full border border-orange-200 bg-orange-50/70 px-3 py-1 text-[#c2410c] dark:border-orange-400/30 dark:bg-orange-500/10 dark:text-orange-300">
                Cards &amp; 9:16 Stories
              </span>
              <span className="rounded-full border border-emerald-200 bg-emerald-50/70 px-3 py-1 text-[#138808] dark:border-emerald-400/30 dark:bg-emerald-500/10 dark:text-[#4ade80]">
                Private Memories
              </span>
            </div>
          </div>

          {/* RIGHT: Clean Modern Login Panel (Single Logo Only) */}
          <div className="flex flex-col justify-center bg-gradient-to-b from-slate-50/70 via-white to-orange-50/30 p-6 dark:from-[#0e1b42] dark:via-[#0b183d] dark:to-[#07112e] sm:p-10 lg:col-span-6">
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
              <BrandLogo href="/" showTagline={false} size="md" />

              <h1 className="mt-6 text-2xl font-black tracking-tight text-[#0b1e5b] dark:text-white sm:text-3xl">
                Welcome to <span className="text-[#ff6f00]">{BRAND_NAME}</span>
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-300">
                Sign in with Google to manage birthdays, track live countdowns, craft wishes &amp;
                stories, and preserve private memories.
              </p>
            </div>

            {errorMsg && (
              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-3 text-xs text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/50 dark:text-rose-300">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Google Sign-In Button */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={signingIn || status === 'loading'}
              className="mt-7 flex w-full items-center justify-center gap-3 rounded-full border-2 border-slate-200 bg-white px-5 py-3.5 text-sm font-bold text-[#0b1e5b] shadow-md shadow-slate-200/60 transition hover:-translate-y-0.5 hover:border-[#ff6f00] hover:shadow-orange-500/15 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/20 dark:bg-white dark:text-[#0b1e5b] dark:shadow-none dark:hover:border-orange-400"
            >
              {signingIn ? (
                <Loader2 className="h-5 w-5 animate-spin text-[#ff6f00]" />
              ) : (
                <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
                  />
                </svg>
              )}
              <span>{signingIn ? 'Connecting to Google...' : 'Continue with Google'}</span>
            </button>

            <div className="my-5 flex items-center gap-3">
              <span className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                or
              </span>
              <span className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
            </div>

            <Link
              href="/dashboard"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/70 px-5 py-2.5 text-xs font-bold text-[#138808] transition hover:bg-emerald-100/80 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-[#4ade80]"
            >
              Preview Dashboard without Login
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            <div className="mt-7 grid grid-cols-3 gap-2">
              <div className="flex flex-col items-center gap-1 rounded-xl border border-slate-100 bg-white/80 py-2.5 text-center text-[11px] font-semibold text-[#0b1e5b] dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
                <ShieldCheck className="h-4 w-4 text-[#138808] dark:text-[#4ade80]" />
                <span>OAuth Safe</span>
              </div>
              <div className="flex flex-col items-center gap-1 rounded-xl border border-slate-100 bg-white/80 py-2.5 text-center text-[11px] font-semibold text-[#0b1e5b] dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
                <Lock className="h-4 w-4 text-[#ff6f00]" />
                <span>Private</span>
              </div>
              <div className="flex flex-col items-center gap-1 rounded-xl border border-slate-100 bg-white/80 py-2.5 text-center text-[11px] font-semibold text-[#0b1e5b] dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
                <Smartphone className="h-4 w-4 text-[#0b1e5b] dark:text-blue-300" />
                <span>All Devices</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
