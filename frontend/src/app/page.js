import Link from 'next/link';
import {
  Star,
  User,
  ArrowRight,
  CalendarDays,
  Hourglass,
  Heart,
  Gift,
  Image as ImageIcon,
  PartyPopper,
  Cake,
  Sparkles,
  Mail,
  Globe,
} from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';
import LandingNavbar from '@/components/LandingNavbar';
import HeroTypewriter from '@/components/HeroTypewriter';
import { BRAND_NAME, BRAND_DOMAIN } from '@/lib/constants';

const FEATURES = [
  {
    title: 'Birthday Tracker',
    icon: CalendarDays,
    iconBg: 'bg-orange-100 text-[#ff6f00] dark:bg-orange-500/20 dark:text-orange-300',
  },
  {
    title: 'Smart Countdown',
    icon: Hourglass,
    iconBg: 'bg-emerald-100 text-[#138808] dark:bg-emerald-500/20 dark:text-emerald-300',
  },
  {
    title: 'Personalized Wishes',
    icon: Heart,
    iconBg: 'bg-rose-100 text-rose-500 dark:bg-rose-500/20 dark:text-rose-300',
  },
  {
    title: 'Birthday Card Creator',
    icon: Gift,
    iconBg: 'bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-300',
  },
  {
    title: 'Instagram Story Maker',
    icon: ImageIcon,
    iconBg: 'bg-emerald-100 text-[#138808] dark:bg-emerald-500/20 dark:text-emerald-300',
  },
  {
    title: 'Birthday Memories',
    icon: Star,
    iconBg: 'bg-yellow-100 text-amber-500 dark:bg-yellow-500/20 dark:text-yellow-300',
  },
];

const STEPS = [
  {
    num: '1',
    numBg: 'bg-[#ff6f00]',
    iconBg: 'bg-blue-50 text-[#0b1e5b] dark:bg-white/10 dark:text-white',
    icon: User,
    title: 'Create Your Account',
    desc: 'One-tap Google sign-in',
  },
  {
    num: '2',
    numBg: 'bg-[#138808]',
    iconBg: 'bg-emerald-50 text-[#138808] dark:bg-emerald-500/20 dark:text-emerald-300',
    icon: CalendarDays,
    title: 'Add Special Birthdays',
    desc: 'Save dates, notes & photos',
  },
  {
    num: '3',
    numBg: 'bg-[#0b1e5b]',
    iconBg: 'bg-orange-50 text-[#ff6f00] dark:bg-orange-500/20 dark:text-orange-300',
    icon: PartyPopper,
    title: 'Celebrate Every Moment',
    desc: 'Share wishes, cards & stories',
  },
];

const PREVIEW_BIRTHDAYS = [
  {
    initials: 'AS',
    name: 'Aarav Sharma',
    date: 'Dec 14',
    days: '5 Days',
    badge: 'bg-[#ff6f00] text-white',
    ring: 'from-orange-100 to-amber-100 text-[#c2410c]',
  },
  {
    initials: 'DV',
    name: 'Diya Verma',
    date: 'Dec 21',
    days: '12 Days',
    badge: 'bg-[#138808] text-white',
    ring: 'from-emerald-100 to-green-100 text-[#166534]',
  },
  {
    initials: 'RS',
    name: 'Rohan Singh',
    date: 'Dec 29',
    days: '20 Days',
    badge: 'bg-[#ff6f00] text-white',
    ring: 'from-blue-100 to-indigo-100 text-[#0b1e5b]',
  },
];

const CREATIVE_CARDS = [
  {
    bg: 'bg-gradient-to-br from-orange-50 via-white to-emerald-50 border-orange-200/80',
    titleColor: 'text-[#0b1e5b]',
    accent: 'text-[#ff6f00]',
    label: 'Classic Card',
  },
  {
    bg: 'bg-gradient-to-br from-[#07112e] via-[#0b1e5b] to-[#1e3a8a] border-blue-900',
    titleColor: 'text-amber-300',
    accent: 'text-white',
    label: 'Royal Navy',
  },
  {
    bg: 'bg-gradient-to-br from-amber-50 via-white to-orange-50 border-amber-200/80',
    titleColor: 'text-[#0b1e5b]',
    accent: 'text-[#138808]',
    label: 'Story Style',
  },
];

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-white text-[#0b1e5b] dark:bg-[#07112e] dark:text-white">
      {/* Subtle Tricolor Top Hairline */}
      <div className="brand-ribbon h-1 w-full" />

      {/* Responsive Navbar with Mobile Drawer */}
      <LandingNavbar />

      {/* Hero Section — Clean & Seamless Match to Screenshot */}
      <section id="top" className="relative overflow-hidden bg-white dark:bg-[#07112e]">
        {/* Soft Decorative Corner Waves */}
        <svg
          aria-hidden="true"
          viewBox="0 0 320 260"
          className="animate-wave-slide pointer-events-none absolute -left-6 -top-2 z-0 h-36 w-48 opacity-85 sm:h-52 sm:w-64"
          fill="none"
        >
          <path d="M0 0 H210 C150 65 75 105 0 165 Z" fill="#FF6F00" />
          <path d="M0 155 C85 110 155 75 235 0 H265 C175 95 95 145 0 205 Z" fill="#FFFFFF" className="dark:opacity-20" />
          <path d="M0 200 C85 160 155 120 225 55 C180 125 105 180 0 235 Z" fill="#138808" />
        </svg>

        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-8 px-4 pb-10 pt-8 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:pb-12 lg:pt-10">
          {/* Left Text Column with Staggered Animations */}
          <div className="text-center lg:col-span-5 lg:text-left">
            <div className="animate-fade-up inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50/90 px-3.5 py-1 text-[11px] font-semibold text-[#c2410c] shadow-sm dark:border-orange-400/30 dark:bg-orange-500/10 dark:text-orange-300">
              <Sparkles className="animate-sparkle h-3.5 w-3.5" />
              <span>Smart Birthday &amp; Celebration Manager</span>
            </div>

            <HeroTypewriter />

            <p className="animate-fade-up delay-300 mx-auto mt-4 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base lg:mx-0">
              Remember every special day, celebrate every special person. Manage birthdays, craft
              heartfelt wishes, and save unforgettable memories with{' '}
              <strong className="text-[#0b1e5b] dark:text-white">{BRAND_NAME}.</strong>
            </p>

            <div className="animate-fade-up delay-400 mt-7 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <Link
                href="/login"
                className="btn-primary group px-6 py-3 text-sm transition-transform hover:-translate-y-0.5 sm:text-base"
              >
                Get Started
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="#features"
                className="group inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#138808]/35 bg-white px-6 py-2.5 text-sm font-semibold text-[#0b1e5b] transition-all hover:-translate-y-0.5 hover:border-[#138808] hover:bg-emerald-50 dark:border-emerald-400/40 dark:bg-white/5 dark:text-white dark:hover:bg-emerald-500/10 sm:text-base"
              >
                <Star className="h-4 w-4 fill-[#138808] text-[#138808] transition-transform group-hover:rotate-12 group-hover:scale-110" />
                Explore Features
              </a>
            </div>
          </div>

          {/* Right Hero Celebration Image Column with Float + Ambient Sparkles */}
          <div className="relative flex items-center justify-center lg:col-span-7">
            {/* Subtle Ambient Confetti Dots */}
            <span
              aria-hidden="true"
              className="animate-confetti-1 pointer-events-none absolute left-4 top-6 h-3 w-3 rounded-sm bg-[#ff6f00] shadow-sm sm:left-8"
            />
            <span
              aria-hidden="true"
              className="animate-confetti-2 pointer-events-none absolute right-6 top-4 h-2.5 w-2.5 rounded-full bg-[#138808] shadow-sm sm:right-12"
            />
            <span
              aria-hidden="true"
              className="animate-confetti-3 pointer-events-none absolute bottom-10 left-2 h-2.5 w-2.5 rounded-full bg-[#0b1e5b]/70 dark:bg-amber-300"
            />
            <span
              aria-hidden="true"
              className="animate-confetti-1 pointer-events-none absolute bottom-6 right-4 h-3 w-3 rounded-sm bg-amber-400 shadow-sm sm:right-10"
            />

            <div className="animate-hero-enter w-full max-w-xl overflow-hidden rounded-3xl bg-white dark:p-2 dark:shadow-2xl dark:shadow-black/40 dark:ring-1 dark:ring-white/15 lg:max-w-none">
              <img
                src="/hero-birthday.jpg"
                alt="Deepay birthday celebration cake with orange, white and green balloons, gifts and Happy Birthday calendar"
                className="block h-auto w-full object-contain mix-blend-multiply transition-transform duration-500 ease-out hover:scale-[1.03] dark:rounded-2xl dark:mix-blend-normal"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Powerful Features */}
      <section
        id="features"
        className="mx-auto max-w-6xl scroll-mt-24 px-4 py-10 sm:px-6 sm:py-12"
      >
        <div className="flex items-center justify-center gap-3 text-center sm:gap-4">
          <span className="hidden h-1 w-16 rounded-full bg-gradient-to-r from-transparent to-[#ff6f00] sm:block md:w-28" />
          <h2 className="text-xl font-extrabold tracking-tight text-[#0b1e5b] dark:text-white sm:text-2xl">
            Our Powerful <span className="text-[#ff6f00]">Features</span>
          </h2>
          <span className="hidden h-1 w-16 rounded-full bg-gradient-to-l from-transparent to-[#138808] sm:block md:w-28" />
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {FEATURES.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                style={{ animationDelay: `${120 + idx * 70}ms` }}
                className="animate-fade-up card card-hover group flex items-center gap-2.5 px-3 py-3.5 sm:px-3.5"
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 ${feat.iconBg}`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <span className="text-xs font-bold leading-snug text-[#0b1e5b] transition-colors group-hover:text-[#ff6f00] dark:text-white">
                  {feat.title}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="border-y border-slate-100 bg-slate-50/50 py-10 dark:border-white/5 dark:bg-white/[0.02] sm:py-12"
      >
        <div className="mx-auto max-w-5xl scroll-mt-24 px-4 sm:px-6">
          <div className="flex items-center justify-center gap-3 text-center sm:gap-4">
            <span className="hidden h-1 w-20 rounded-full bg-gradient-to-r from-transparent to-[#ff6f00] sm:block" />
            <h2 className="text-xl font-extrabold tracking-tight text-[#0b1e5b] dark:text-white sm:text-2xl">
              How It <span className="text-[#138808]">Works</span>
            </h2>
            <span className="hidden h-1 w-20 rounded-full bg-gradient-to-l from-transparent to-[#138808] sm:block" />
          </div>

          <div className="mt-8 grid items-center gap-5 sm:grid-cols-3">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  style={{ animationDelay: `${150 + idx * 120}ms` }}
                  className="animate-fade-up group relative flex items-center gap-3.5 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-md dark:bg-[#0e1b42] dark:ring-white/10"
                >
                  <div className="relative shrink-0">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${step.iconBg}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span
                      className={`absolute -left-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-extrabold text-white shadow transition-transform duration-300 group-hover:scale-125 ${step.numBg}`}
                    >
                      {step.num}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#0b1e5b] dark:text-white">
                      {step.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{step.desc}</p>
                  </div>
                  {idx < STEPS.length - 1 && (
                    <ArrowRight className="absolute -right-4 top-1/2 z-10 hidden h-4 w-4 -translate-y-1/2 text-slate-300 dark:text-slate-600 sm:block" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Upcoming Birthdays & Creative Celebrations */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-5 lg:grid-cols-2">
          {/* Upcoming Birthdays Card */}
          <div className="card p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-extrabold text-[#0b1e5b] dark:text-white sm:text-lg">
                Upcoming Birthdays
              </h3>
              <Link href="/dashboard" className="btn-green px-3.5 py-1.5 text-xs">
                View All
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {PREVIEW_BIRTHDAYS.map((person, idx) => (
                <div
                  key={person.name}
                  style={{ animationDelay: `${120 + idx * 100}ms` }}
                  className="animate-fade-up group flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3 transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:bg-white hover:shadow-md dark:border-white/10 dark:bg-white/5 sm:flex-col sm:text-center"
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-sm font-extrabold shadow-sm transition-transform duration-300 group-hover:scale-110 ${person.ring}`}
                  >
                    {person.initials}
                  </div>
                  <div className="min-w-0 flex-1 sm:flex-none">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold ${person.badge}`}
                    >
                      {person.days}
                    </span>
                    <p className="mt-1 truncate text-xs font-bold text-[#0b1e5b] dark:text-white">
                      {person.name}
                    </p>
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {person.date}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[11px] text-slate-400">
              Sample preview — sign in to manage your real birthdays privately.
            </p>
          </div>

          {/* Creative Celebrations Card */}
          <div className="card p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-extrabold text-[#0b1e5b] dark:text-white sm:text-lg">
                Creative Celebrations
              </h3>
              <Link
                href="/wishes"
                className="text-xs font-bold text-[#ff6f00] hover:underline"
              >
                Try Card Maker →
              </Link>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {CREATIVE_CARDS.map((card, idx) => (
                <div
                  key={card.label}
                  style={{ animationDelay: `${160 + idx * 100}ms` }}
                  className={`animate-fade-up group flex h-28 flex-col items-center justify-center rounded-2xl border p-3 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:rotate-1 hover:shadow-lg ${card.bg}`}
                >
                  <Cake className={`h-5 w-5 transition-transform duration-300 group-hover:scale-125 ${card.accent}`} />
                  <p className={`mt-1.5 text-sm font-black leading-tight ${card.titleColor}`}>
                    Happy
                    <br />
                    Birthday
                  </p>
                  <span className={`mt-1 text-[10px] font-semibold ${card.accent}`}>
                    {card.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Strip */}
      <section
        id="about"
        className="overflow-hidden border-t border-slate-100 bg-gradient-to-r from-orange-50/80 via-white to-emerald-50/80 px-4 py-10 dark:border-white/10 dark:from-[#0b183d] dark:via-[#07112e] dark:to-[#0a2618] sm:px-6"
      >
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-3">
            <div className="hidden h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-100 to-amber-100 text-[#ff6f00] shadow-sm sm:flex">
              <Gift className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-extrabold tracking-tight text-[#0b1e5b] dark:text-white sm:text-2xl lg:text-3xl">
              Make Every Birthday <span className="text-[#ff6f00]">Unforgettable.</span>
            </h2>
          </div>

          <Link href="/login" className="btn-green px-7 py-3 text-sm sm:text-base">
            Start Celebrating
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Polished Mobile-First Light Footer */}
      <footer className="bg-gradient-to-br from-orange-50/50 via-white to-emerald-50/50 text-[#0b1e5b] dark:bg-[#07112e] dark:from-[#0b183d] dark:via-[#07112e] dark:to-[#0a2618] dark:text-white">
        <div className="brand-ribbon h-1 w-full" />

        <div className="mx-auto max-w-6xl px-4 pb-8 pt-9 sm:px-6 sm:pt-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Brand & Social (Left-aligned on all devices) */}
            <div className="flex flex-col items-start text-left lg:col-span-4">
              <BrandLogo href="/" showTagline size="md" />
              <p className="mt-3 max-w-xs text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                Your lightweight, private birthday companion for live countdowns, heartfelt wishes,
                digital cards, 9:16 stories, and lasting memories.
              </p>

              {/* Social Media Icons */}
              <div className="mt-4 flex flex-wrap items-center justify-start gap-2.5">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Deepay on Instagram"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0b1e5b] shadow-sm transition hover:-translate-y-0.5 hover:border-pink-400 hover:bg-gradient-to-br hover:from-pink-500 hover:to-orange-400 hover:text-white dark:border-white/15 dark:bg-white/5 dark:text-white"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Deepay on YouTube"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0b1e5b] shadow-sm transition hover:-translate-y-0.5 hover:border-red-500 hover:bg-red-600 hover:text-white dark:border-white/15 dark:bg-white/5 dark:text-white"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
                  </svg>
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Deepay on Facebook"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0b1e5b] shadow-sm transition hover:-translate-y-0.5 hover:border-blue-600 hover:bg-blue-600 hover:text-white dark:border-white/15 dark:bg-white/5 dark:text-white"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1C16.5 4 15.5 4 14.3 4c-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V22h3.4Z" />
                  </svg>
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Deepay on X"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0b1e5b] shadow-sm transition hover:-translate-y-0.5 hover:border-slate-900 hover:bg-slate-900 hover:text-white dark:border-white/15 dark:bg-white/5 dark:text-white"
                >
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M18.2 2.25h3.3l-7.2 8.23 8.5 11.27h-6.65l-5.2-6.8-5.95 6.8H1.7l7.7-8.8L1.25 2.25h6.8l4.7 6.2 5.45-6.2Zm-1.15 17.5h1.83L7.08 4.13H5.12l11.93 15.62Z" />
                  </svg>
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Deepay on LinkedIn"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0b1e5b] shadow-sm transition hover:-translate-y-0.5 hover:border-sky-600 hover:bg-sky-600 hover:text-white dark:border-white/15 dark:bg-white/5 dark:text-white"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M6.9 8.5H3.6V19h3.3V8.5ZM5.25 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM20.4 13c0-3.2-1.7-4.8-4.1-4.8-1.9 0-2.7 1-3.2 1.8V8.5H9.9V19h3.3v-5.6c0-1.5.3-2.9 2.1-2.9s1.8 1.7 1.8 3V19h3.3v-6Z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Product & Workspace side-by-side 2-col card on mobile */}
            <div className="grid grid-cols-2 gap-6 rounded-2xl border border-slate-200/70 bg-white/70 p-4 dark:border-white/10 dark:bg-white/[0.03] sm:p-5 lg:col-span-5 lg:border-0 lg:bg-transparent lg:p-0 dark:lg:bg-transparent">
              <div>
                <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-[#ff6f00]">
                  Product
                </h4>
                <ul className="mt-3 space-y-2 text-xs font-medium text-slate-600 dark:text-slate-300">
                  <li>
                    <a href="#top" className="transition hover:text-[#ff6f00]">
                      Home
                    </a>
                  </li>
                  <li>
                    <a href="#features" className="transition hover:text-[#ff6f00]">
                      Features
                    </a>
                  </li>
                  <li>
                    <a href="#how-it-works" className="transition hover:text-[#ff6f00]">
                      How It Works
                    </a>
                  </li>
                  <li>
                    <Link href="/wishes" className="transition hover:text-[#ff6f00]">
                      Wish &amp; Cards
                    </Link>
                  </li>
                  <li>
                    <Link href="/story-maker" className="transition hover:text-[#ff6f00]">
                      Story Maker
                    </Link>
                  </li>
                  <li>
                    <Link href="/guides" className="transition hover:text-[#ff6f00]">
                      Birthday Guides
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-[#138808] dark:text-[#4ade80]">
                  Workspace
                </h4>
                <ul className="mt-3 space-y-2 text-xs font-medium text-slate-600 dark:text-slate-300">
                  <li>
                    <Link href="/login" className="transition hover:text-[#138808] dark:hover:text-[#4ade80]">
                      Google Login
                    </Link>
                  </li>
                  <li>
                    <Link href="/dashboard" className="transition hover:text-[#138808] dark:hover:text-[#4ade80]">
                      Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link href="/calendar" className="transition hover:text-[#138808] dark:hover:text-[#4ade80]">
                      Calendar
                    </Link>
                  </li>
                  <li>
                    <Link href="/memories" className="transition hover:text-[#138808] dark:hover:text-[#4ade80]">
                      Memories
                    </Link>
                  </li>
                  <li>
                    <Link href="/profile" className="transition hover:text-[#138808] dark:hover:text-[#4ade80]">
                      Profile
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Contact & Badge (Compact centered pills on mobile) */}
            <div className="flex flex-col items-center text-center lg:col-span-3 lg:items-start lg:text-left">
              <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-[#0b1e5b] dark:text-white">
                Contact
              </h4>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2 lg:flex-col lg:items-start lg:gap-2.5">
                <a
                  href={`https://${BRAND_DOMAIN}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0b1e5b] shadow-sm transition hover:border-orange-300 hover:text-[#ff6f00] dark:border-white/15 dark:bg-white/5 dark:text-white lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none"
                >
                  <Globe className="h-3.5 w-3.5 shrink-0 text-[#ff6f00]" />
                  {BRAND_DOMAIN}
                </a>
                <a
                  href={`mailto:hello@${BRAND_DOMAIN}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 shadow-sm transition hover:border-emerald-300 hover:text-[#138808] dark:border-white/15 dark:bg-white/5 dark:text-slate-300 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#138808] dark:text-[#4ade80]" />
                  hello@{BRAND_DOMAIN}
                </a>
              </div>

              <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-[11px] font-semibold text-[#0b1e5b] shadow-sm dark:border-white/15 dark:bg-white/5 dark:text-slate-200">
                <span className="h-2 w-2 rounded-full bg-[#ff6f00]" />
                <span className="h-2 w-2 rounded-full border border-slate-300 bg-white" />
                <span className="h-2 w-2 rounded-full bg-[#138808]" />
                <span className="ml-1">Made with</span>
                <Heart className="h-3 w-3 fill-rose-500 text-rose-500" />
                <span>in India</span>
              </div>
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="mt-8 flex flex-col items-center justify-between gap-2.5 border-t border-slate-200/80 pt-5 text-center text-[11px] text-slate-500 dark:border-white/10 dark:text-slate-400 sm:flex-row sm:text-xs sm:text-left">
            <p>
              © {new Date().getFullYear()}{' '}
              <strong className="text-[#0b1e5b] dark:text-white">{BRAND_NAME}</strong> ·{' '}
              {BRAND_DOMAIN}. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 font-medium">
              <Link href="/about" className="hover:text-[#ff6f00]">
                About
              </Link>
              <Link href="/guides" className="hover:text-[#ff6f00]">
                Guides
              </Link>
              <Link href="/contact" className="hover:text-[#138808] dark:hover:text-[#4ade80]">
                Contact
              </Link>
              <Link href="/privacy-policy" className="hover:text-[#0b1e5b] dark:hover:text-white">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-[#0b1e5b] dark:hover:text-white">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
