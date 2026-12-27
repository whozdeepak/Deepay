import Link from 'next/link';
import { BookOpen, Globe, Heart, Mail, ShieldCheck } from 'lucide-react';
import BrandLogo from './BrandLogo';
import ThemeToggle from './ThemeToggle';
import { BRAND_DOMAIN, BRAND_NAME } from '@/lib/constants';

export default function PublicPageShell({ children }) {
  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-[#07112e] dark:text-slate-100">
      {/* Tricolor top accent bar */}
      <div className="h-1 w-full bg-gradient-to-r from-[#ff6f00] via-white to-[#138808]" />

      <header className="sticky top-0 z-30 border-b border-slate-100 bg-white/95 backdrop-blur-lg dark:border-white/10 dark:bg-[#07112e]/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <BrandLogo href="/" showTagline size="sm" />

          <nav className="hidden items-center gap-1 rounded-full bg-slate-50 p-1 ring-1 ring-slate-200/70 dark:bg-white/5 dark:ring-white/10 md:flex">
            <Link
              href="/"
              className="rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#0b1e5b] transition hover:bg-orange-50 hover:text-[#ff6f00] dark:text-slate-200 dark:hover:bg-white/10"
            >
              Home
            </Link>
            <Link
              href="/guides"
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#0b1e5b] transition hover:bg-orange-50 hover:text-[#ff6f00] dark:text-slate-200 dark:hover:bg-white/10"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Guides
            </Link>
            <Link
              href="/about"
              className="rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#0b1e5b] transition hover:bg-orange-50 hover:text-[#ff6f00] dark:text-slate-200 dark:hover:bg-white/10"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#0b1e5b] transition hover:bg-orange-50 hover:text-[#ff6f00] dark:text-slate-200 dark:hover:bg-white/10"
            >
              Contact
            </Link>
            <Link
              href="/privacy-policy"
              className="rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#0b1e5b] transition hover:bg-orange-50 hover:text-[#ff6f00] dark:text-slate-200 dark:hover:bg-white/10"
            >
              Privacy
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle className="h-9 w-9 rounded-full" />
            <Link
              href="/guides"
              className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0b1e5b] transition hover:border-orange-300 dark:border-white/15 dark:bg-white/5 dark:text-white md:hidden"
            >
              Guides
            </Link>
            <Link href="/login" className="btn-green px-4 py-2 text-xs">
              Open App
            </Link>
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer className="relative mt-16 overflow-hidden border-t border-slate-200/80 bg-gradient-to-b from-slate-50/70 via-white to-orange-50/30 dark:border-white/10 dark:from-[#07112e] dark:via-[#081538] dark:to-[#060e24]">
        <div className="h-1 w-full bg-gradient-to-r from-[#ff6f00] via-white to-[#138808]" />
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="space-y-2">
              <BrandLogo href="/" showTagline size="sm" />
              <p className="max-w-md text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Smart birthday countdowns, personalized wishes, 9:16 social stories, and private
                celebration memories built for families and friends.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <Link href="/guides" className="hover:text-[#ff6f00]">
                Birthday Guides
              </Link>
              <Link href="/about" className="hover:text-[#ff6f00]">
                About Us
              </Link>
              <Link href="/contact" className="hover:text-[#ff6f00]">
                Contact Us
              </Link>
              <Link href="/privacy-policy" className="hover:text-[#138808] dark:hover:text-[#4ade80]">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-[#138808] dark:hover:text-[#4ade80]">
                Terms &amp; Conditions
              </Link>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-slate-200/80 pt-5 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400 sm:flex-row">
            <p>
              © {new Date().getFullYear()} <strong className="text-[#0b1e5b] dark:text-white">{BRAND_NAME}</strong> ·{' '}
              {BRAND_DOMAIN}. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={`mailto:hello@${BRAND_DOMAIN}`}
                className="inline-flex items-center gap-1.5 hover:text-[#138808] dark:hover:text-[#4ade80]"
              >
                <Mail className="h-3.5 w-3.5" />
                hello@{BRAND_DOMAIN}
              </a>
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-[#138808] dark:text-[#4ade80]" />
                AdSense-Ready Public Info
              </span>
              <span className="inline-flex items-center gap-1">
                <Globe className="h-3.5 w-3.5 text-[#ff6f00]" />
                Made with <Heart className="h-3 w-3 fill-rose-500 text-rose-500" /> in India
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
