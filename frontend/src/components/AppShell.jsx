'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { signOut } from 'next-auth/react';
import {
  Home,
  Users,
  Plus,
  CalendarDays,
  Sparkles,
  Image as ImageIcon,
  BookHeart,
  User,
  Settings,
  LogOut,
  Menu,
  X,
  Download,
} from 'lucide-react';
import { useAppUser } from './Providers';
import { useLanguage } from './LanguageProvider';
import { usePwaInstall } from '@/hooks/usePwaInstall';
import BrandLogo from './BrandLogo';
import ThemeToggle from './ThemeToggle';
import LanguageSwitcher from './LanguageSwitcher';
import FriendAvatar from './FriendAvatar';
import WhatsAppOnboardingModal from './WhatsAppOnboardingModal';
import InstallAppModal from './InstallAppModal';
import PageLoader from './PageLoader';
import { BRAND_TAGLINE } from '@/lib/constants';

const SIDEBAR_LINKS = [
  { href: '/dashboard', label: 'Dashboard', icon: Home },
  { href: '/birthdays', label: 'Birthdays', icon: Users },
  { href: '/calendar', label: 'Calendar', icon: CalendarDays },
  { href: '/wishes', label: 'Wishes & Cards', icon: Sparkles },
  { href: '/story-maker', label: 'Story Maker', icon: ImageIcon },
  { href: '/memories', label: 'Memories', icon: BookHeart },
  { href: '/profile', label: 'Profile', icon: User },
  { href: '/settings', label: 'Settings', icon: Settings },
];

const MOBILE_BOTTOM_LINKS = [
  { href: '/dashboard', label: 'Home', icon: Home },
  { href: '/birthdays', label: 'Birthdays', icon: Users },
  { href: '/memories', label: 'Memories', icon: BookHeart },
  { href: '/profile', label: 'Profile', icon: User },
];

const MOBILE_DRAWER_LINKS = [
  { href: '/calendar', label: 'Calendar', icon: CalendarDays },
  { href: '/wishes', label: 'Wishes & Cards', icon: Sparkles },
  { href: '/story-maker', label: 'Story Maker', icon: ImageIcon },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export default function AppShell({ children, requireVerifiedPhone = true }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, token, loadingUser } = useAppUser();
  const { t } = useLanguage();
  const { canPromptNative, isInstalled, promptInstall } = usePwaInstall();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showInstallModal, setShowInstallModal] = useState(false);

  const handleInstallApp = async () => {
    if (canPromptNative) {
      await promptInstall();
    } else {
      setShowInstallModal(true);
    }
  };

  const navLabel = (href, fallback) => {
    const map = {
      '/dashboard': t('dashboard'),
      '/birthdays': t('birthdays'),
      '/calendar': t('calendar'),
      '/wishes': t('wishesCards'),
      '/story-maker': t('storyMaker'),
      '/memories': t('memories'),
      '/profile': t('profile'),
      '/settings': t('settings'),
    };
    return map[href] || fallback;
  };

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  const isGuest = !token || !user;
  const activeUser = user || {
    name: 'Guest',
    email: 'Preview Mode',
    profileImage: '',
    whatsappNumber: '',
    isPhoneVerified: false,
    timezone: 'Asia/Kolkata',
  };

  if (loadingUser) {
    return <PageLoader message="Loading your dashboard..." />;
  }

  const isPhoneGateActive =
    !isGuest && requireVerifiedPhone && !activeUser.whatsappNumber;

  return (
    <div className="royal-surface min-h-screen bg-white dark:bg-[#07112e]">
      <div className="brand-ribbon fixed left-0 right-0 top-0 z-50 h-[3px]" />
      <div
        className={`flex min-h-screen pt-[3px] transition duration-200 ${isPhoneGateActive ? 'pointer-events-none select-none blur-sm' : ''
          }`}
      >
        {/* Desktop Sidebar */}
        <aside className="sticky top-[3px] hidden h-[calc(100vh-3px)] w-64 shrink-0 flex-col border-r border-slate-200/80 bg-white/95 backdrop-blur-md dark:border-white/10 dark:bg-[#0b183d]/95 md:flex">
          <div className="border-b border-slate-100 p-5 dark:border-white/10">
            <BrandLogo href="/" />
            <p className="mt-2 text-[11px] font-medium text-slate-400 dark:text-slate-500">
              {BRAND_TAGLINE}
            </p>
          </div>

          <div className="p-3">
            <Link href="/birthdays/add" className="btn-primary w-full">
              <Plus className="h-4 w-4" />
              {t('addBirthday')}
            </Link>
            {!isInstalled && (
              <button
                type="button"
                onClick={handleInstallApp}
                className="btn-green mt-2 w-full py-2 text-xs"
              >
                <Download className="h-3.5 w-3.5" />
                Install App
              </button>
            )}
          </div>

          <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-1">
            {SIDEBAR_LINKS.map((item) => {
              const Icon = item.icon;
              const isActive =
                pathname === item.href ||
                (item.href !== '/dashboard' && pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${isActive
                    ? 'bg-[#ff6f00] text-white shadow-sm shadow-orange-500/25'
                    : 'text-[#0b1e5b]/80 hover:bg-orange-50 hover:text-[#ff6f00] dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white'
                    }`}
                >
                  <Icon className="h-[18px] w-[18px] shrink-0" />
                  <span>{navLabel(item.href, item.label)}</span>
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-slate-100 p-3 dark:border-slate-800">
            <div className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 p-2.5 dark:bg-slate-800/60">
              <Link href="/profile" className="flex min-w-0 items-center gap-2.5">
                <FriendAvatar name={activeUser.name} photo={activeUser.profileImage} size="sm" />
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-slate-900 dark:text-white">
                    {activeUser.name}
                  </p>
                  <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                    {activeUser.email}
                  </p>
                </div>
              </Link>
              <ThemeToggle className="h-8 w-8 shrink-0" />
            </div>
            <div className="mt-2 flex items-center justify-between gap-2 px-1">
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {t('language')}
              </span>
              <LanguageSwitcher compact align="left" />
            </div>
            {isGuest ? (
              <Link
                href="/login"
                className="btn-primary mt-2 w-full py-2 text-xs"
              >
                Sign in with Google
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => signOut({ callbackUrl: '/login' })}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-rose-600 transition hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
              >
                <LogOut className="h-3.5 w-3.5" />
                Logout
              </button>
            )}
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Mobile Top Header */}
          <header className="sticky top-[3px] z-30 flex items-center justify-between gap-2 border-b border-slate-200/80 bg-white/95 px-3.5 py-2.5 backdrop-blur-md dark:border-white/10 dark:bg-[#0b183d]/95 md:hidden">
            <div className="min-w-0">
              <BrandLogo href="/" showTagline size="sm" />
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <ThemeToggle className="h-8 w-8 rounded-full" />
              <button
                type="button"
                onClick={() => setDrawerOpen((v) => !v)}
                aria-label="Open menu"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0b1e5b] dark:border-white/15 dark:bg-white/5 dark:text-white"
              >
                {drawerOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </header>

          {/* Mobile Secondary Menu Drawer */}
          {drawerOpen && (
            <div className="border-b border-slate-200/80 bg-white/95 px-4 py-4 backdrop-blur-xl dark:border-white/10 dark:bg-[#0b183d]/95 md:hidden">
              <p className="mb-3 truncate text-[11px] font-semibold text-slate-500 dark:text-slate-300">
                {BRAND_TAGLINE}
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {MOBILE_DRAWER_LINKS.map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${active
                        ? 'border-[#ff6f00] bg-orange-50 text-[#ff6f00] dark:bg-orange-500/15 dark:text-orange-300'
                        : 'border-slate-200/80 text-[#0b1e5b] hover:bg-slate-50 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/5'
                        }`}
                    >
                      <Icon className="h-4 w-4 shrink-0 text-[#138808] dark:text-[#4ade80]" />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  );
                })}
              </div>
              {!isInstalled && (
                <button
                  type="button"
                  onClick={handleInstallApp}
                  className="btn-green mt-3 w-full py-2.5 text-xs"
                >
                  <Download className="h-3.5 w-3.5" />
                  Install Deepay App
                </button>
              )}
              {isGuest ? (
                <Link
                  href="/login"
                  className="btn-primary mt-3 w-full py-2.5 text-xs"
                >
                  Sign in with Google
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => signOut({ callbackUrl: '/login' })}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-rose-200 py-2.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-50 dark:border-rose-900/60 dark:text-rose-400 dark:hover:bg-rose-950/30"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Logout
                </button>
              )}
            </div>
          )}

          {/* Page Content */}
          <main className="mx-auto w-full max-w-6xl flex-1 px-3.5 py-4 pb-24 sm:px-6 sm:py-7 md:pb-10">
            {isGuest && (
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-orange-200/80 bg-gradient-to-r from-orange-50 via-white to-emerald-50 px-3.5 py-2.5 text-xs dark:border-orange-400/25 dark:from-orange-500/10 dark:via-[#0b183d] dark:to-emerald-500/10">
                <p className="font-medium text-[#0b1e5b] dark:text-slate-200">
                  <strong className="text-[#ff6f00]">Preview Mode</strong> — Sign in with Google to save birthdays &amp; memories.
                </p>
                <Link
                  href="/login"
                  className="inline-flex shrink-0 items-center rounded-full bg-[#138808] px-3 py-1 text-[11px] font-bold text-white transition hover:brightness-105"
                >
                  Sign In
                </Link>
              </div>
            )}
            {children}
          </main>
        </div>
      </div>

      {/* Compact Floating Pill Mobile Bottom Navbar (4 clean items) */}
      <nav
        className={`fixed bottom-2.5 left-3 right-3 z-40 mx-auto max-w-sm rounded-2xl border border-slate-200/85 bg-white/95 px-2 py-1 shadow-[0_10px_30px_-8px_rgba(11,30,91,0.2)] backdrop-blur-xl dark:border-white/15 dark:bg-[#0b183d]/95 dark:shadow-black/60 md:hidden ${isPhoneGateActive ? 'pointer-events-none blur-sm' : ''
          }`}
        aria-label="Mobile navigation"
      >
        <div className="grid h-[50px] grid-cols-4 items-center">
          {MOBILE_BOTTOM_LINKS.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href ||
              (item.href !== '/dashboard' &&
                pathname.startsWith(`${item.href}/`));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1 text-[9.5px] font-semibold transition active:scale-95 ${isActive
                  ? 'text-[#ff6f00]'
                  : 'text-slate-500 hover:text-[#0b1e5b] dark:text-slate-400 dark:hover:text-white'
                  }`}
              >
                <span
                  className={`flex h-6 w-10 items-center justify-center rounded-full transition ${isActive
                    ? 'bg-orange-100 text-[#ff6f00] dark:bg-orange-500/20 dark:text-orange-300'
                    : ''
                    }`}
                >
                  <Icon className="h-4 w-4" strokeWidth={isActive ? 2.4 : 2} />
                </span>
                <span className="leading-none">{navLabel(item.href, item.label)}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Mandatory WhatsApp Onboarding Modal */}
      {isPhoneGateActive && <WhatsAppOnboardingModal />}

      {/* Install App Modal (triggered from sidebar / mobile drawer) */}
      <InstallAppModal
        open={showInstallModal}
        onClose={() => setShowInstallModal(false)}
      />
    </div>
  );
}
