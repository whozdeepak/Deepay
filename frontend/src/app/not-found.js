import Link from 'next/link';
import { Home, LayoutDashboard, Sparkles } from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';

export default function NotFound() {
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

        {/* Bold 404 Label */}
        <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1 text-xs font-bold text-[#ff6f00] dark:border-orange-400/30 dark:bg-orange-500/15 dark:text-orange-300">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Error 404 · Page Not Found</span>
        </div>

        <h1 className="mt-3 text-3xl font-black tracking-tight text-[#0b1e5b] dark:text-white sm:text-4xl">
          Oops! Wrong <span className="text-[#ff6f00]">Party Room</span>
        </h1>

        <p className="mt-2.5 max-w-md text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved. Don&apos;t
          worry — your birthdays and memories are safe!
        </p>

        {/* Action Buttons */}
        <div className="mt-7 flex w-full max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
          <Link href="/" className="btn-primary px-6 py-3 text-sm">
            <Home className="h-4 w-4" />
            Back to Home
          </Link>
          <Link href="/dashboard" className="btn-green px-6 py-3 text-sm">
            <LayoutDashboard className="h-4 w-4" />
            Open Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
