'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Home, Star, Settings, Info, User, ArrowRight, Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import ThemeToggle from './ThemeToggle';
import LanguageSwitcher from './LanguageSwitcher';
import { useLanguage } from './LanguageProvider';

const NAV_LINKS = [
  { href: '#top', label: 'Home', icon: Home, active: true },
  { href: '#features', label: 'Features', icon: Star },
  { href: '#how-it-works', label: 'How It Works', icon: Settings },
  { href: '#about', label: 'About', icon: Info },
];

export default function LandingNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t } = useLanguage();

  const labelMap = {
    '#top': t('home'),
    '#features': t('features'),
    '#how-it-works': t('howItWorks'),
    '#about': t('about'),
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-100 bg-white/95 backdrop-blur-lg dark:border-white/10 dark:bg-[#07112e]/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3.5 py-2.5 sm:px-6 sm:py-3">
        <div className="min-w-0">
          <BrandLogo href="/" showTagline size="sm" />
        </div>

        {/* Desktop Center Pill Navigation */}
        <nav className="hidden items-center gap-1 rounded-full bg-slate-50 p-1 ring-1 ring-slate-200/70 dark:bg-white/5 dark:ring-white/10 lg:flex">
          {NAV_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.href}
                href={item.href}
                className={
                  item.active
                    ? 'inline-flex items-center gap-1.5 rounded-full bg-[#ff6f00] px-4 py-1.5 text-xs font-semibold text-white shadow-sm shadow-orange-500/25'
                    : 'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#0b1e5b] transition hover:bg-orange-50 hover:text-[#ff6f00] dark:text-slate-200 dark:hover:bg-white/10'
                }
              >
                <Icon className="h-3.5 w-3.5" />
                {labelMap[item.href] || item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <div className="hidden sm:block">
            <LanguageSwitcher compact />
          </div>
          <ThemeToggle className="h-9 w-9 rounded-full" />

          <Link
            href="/login"
            className="hidden items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#0b1e5b] transition hover:border-[#0b1e5b] dark:border-white/20 dark:bg-white/5 dark:text-white sm:inline-flex"
          >
            <User className="h-3.5 w-3.5" />
            {t('login')}
          </Link>

          <Link
            href="/login"
            className="btn-green hidden px-4 py-2 text-xs sm:inline-flex sm:px-5 sm:text-sm"
          >
            <span>{t('getStarted')}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          {/* Mobile / Tablet Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0b1e5b] transition hover:border-orange-300 dark:border-white/15 dark:bg-white/5 dark:text-white lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Attractive Mobile Slide-Down Drawer */}
      {menuOpen && (
        <div className="animate-fade-up border-t border-slate-100 bg-gradient-to-b from-white to-orange-50/40 px-4 pb-4 pt-3 shadow-lg dark:border-white/10 dark:from-[#07112e] dark:to-[#0b183d] lg:hidden">
          <p className="mb-3 text-center text-[10px] font-semibold text-[#0b1e5b]/80 dark:text-slate-300">
            Birthday <span className="text-[#ff6f00]">Never</span> Forget. just{' '}
            <span className="text-[#138808] dark:text-[#4ade80]">Always</span> Celebrate.
          </p>

          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={
                    item.active
                      ? 'flex items-center gap-2 rounded-xl bg-[#ff6f00] px-3.5 py-2.5 text-xs font-bold text-white shadow-sm shadow-orange-500/25'
                      : 'flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0b1e5b] transition hover:border-orange-300 dark:border-white/10 dark:bg-white/5 dark:text-slate-200'
                  }
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-200/70 pt-3 dark:border-white/10">
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-300 bg-white py-2.5 text-xs font-semibold text-[#0b1e5b] dark:border-white/20 dark:bg-white/5 dark:text-white"
            >
              <User className="h-3.5 w-3.5" />
              Login
            </Link>
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="btn-green py-2.5 text-xs"
            >
              Get Started
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
