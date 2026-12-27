'use client';

import { useEffect, useState } from 'react';

const LOADING_MESSAGES = [
  'Lighting the birthday candles...',
  'Wrapping up sweet wishes...',
  'Gathering your favorite memories...',
  'Getting the confetti ready...',
  'Almost time to celebrate...',
];

const FRAME_STYLES = [
  'solid-sweep',
  'dotted-march',
  'dashed-flow',
  'dual-comet',
  'triple-dots',
  'gradient-ribbon',
];

const STYLE_DURATION_MS = 4200; // One smooth calm round per style

export default function PageLoader({ message }) {
  const [msgIndex, setMsgIndex] = useState(0);
  const [styleIndex, setStyleIndex] = useState(0);

  useEffect(() => {
    const msgTimer = setInterval(() => {
      setMsgIndex((i) => (i + 1) % LOADING_MESSAGES.length);
    }, 2600);
    const styleTimer = setInterval(() => {
      setStyleIndex((s) => (s + 1) % FRAME_STYLES.length);
    }, STYLE_DURATION_MS);
    return () => {
      clearInterval(msgTimer);
      clearInterval(styleTimer);
    };
  }, []);

  const activeMessage = message || LOADING_MESSAGES[msgIndex];
  const currentStyle = FRAME_STYLES[styleIndex];

  return (
    <div
      className="royal-surface relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-white px-4 text-center dark:bg-[#07112e]"
      role="status"
      aria-live="polite"
      aria-label="Loading Deepay"
    >
      {/* Soft ambient celebration glows */}
      <div className="animate-aura-breath pointer-events-none absolute -left-20 top-1/4 h-72 w-72 rounded-full bg-[#ff6f00]/15 blur-3xl" />
      <div className="animate-aura-breath pointer-events-none absolute -right-20 bottom-1/4 h-72 w-72 rounded-full bg-[#138808]/15 blur-3xl" />

      {/* Curved-Square (Squircle) Emblem with 6 Continuously Rotating Border Styles */}
      <div className="animate-float-slow relative flex h-[138px] w-[138px] items-center justify-center sm:h-[154px] sm:w-[154px]">
        {/* Soft ambient aura glow */}
        <div
          aria-hidden="true"
          className="animate-aura-breath absolute -inset-2 rounded-[36px] bg-gradient-to-br from-[#ff6f00]/25 via-[#0b1e5b]/12 to-[#138808]/25 blur-xl"
        />

        {/* 1. Solid Tricolor Racing Border */}
        {currentStyle === 'solid-sweep' && (
          <div className="absolute inset-0 overflow-hidden rounded-[30px] p-[4px] shadow-xl shadow-[#0b1e5b]/10">
            <div
              aria-hidden="true"
              className="animate-loader-ring absolute inset-[-65%]"
              style={{
                background:
                  'conic-gradient(from 0deg, #ff6f00 0deg 95deg, #ffffff 95deg 120deg, #0b1e5b 120deg 215deg, #ffffff 215deg 240deg, #138808 240deg 335deg, #ffffff 335deg 360deg)',
              }}
            />
            <div className="relative z-10 h-full w-full rounded-[26px] bg-white dark:bg-[#07112e]" />
          </div>
        )}

        {/* 2. Dotted Marching Border */}
        {currentStyle === 'dotted-march' && (
          <svg
            aria-hidden="true"
            viewBox="0 0 144 144"
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
          >
            <defs>
              <linearGradient id="dp-dot-grad" x1="0" y1="0" x2="144" y2="144" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ff6f00" />
                <stop offset="50%" stopColor="#0b1e5b" />
                <stop offset="100%" stopColor="#138808" />
              </linearGradient>
            </defs>
            <rect
              x="4"
              y="4"
              width="136"
              height="136"
              rx="28"
              stroke="url(#dp-dot-grad)"
              strokeWidth="4.5"
              strokeLinecap="round"
              pathLength="100"
              strokeDasharray="0.5 4.5"
              className="animate-dash-dots"
            />
          </svg>
        )}

        {/* 3. Dashed Flowing Border */}
        {currentStyle === 'dashed-flow' && (
          <svg
            aria-hidden="true"
            viewBox="0 0 144 144"
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
          >
            <defs>
              <linearGradient id="dp-dash-grad" x1="0" y1="0" x2="144" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ff6f00" />
                <stop offset="100%" stopColor="#138808" />
              </linearGradient>
            </defs>
            <rect
              x="4"
              y="4"
              width="136"
              height="136"
              rx="28"
              stroke="url(#dp-dash-grad)"
              strokeWidth="4"
              strokeLinecap="round"
              pathLength="100"
              strokeDasharray="7 5.5"
              className="animate-dash-slow"
            />
          </svg>
        )}

        {/* 4. Dual Comet Chase Border */}
        {currentStyle === 'dual-comet' && (
          <svg
            aria-hidden="true"
            viewBox="0 0 144 144"
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
          >
            <rect
              x="4"
              y="4"
              width="136"
              height="136"
              rx="28"
              stroke="rgba(11,30,91,0.12)"
              strokeWidth="3"
            />
            <rect
              x="4"
              y="4"
              width="136"
              height="136"
              rx="28"
              stroke="#ff6f00"
              strokeWidth="4.5"
              strokeLinecap="round"
              pathLength="100"
              strokeDasharray="20 80"
              className="animate-dash-slow"
            />
            <rect
              x="4"
              y="4"
              width="136"
              height="136"
              rx="28"
              stroke="#138808"
              strokeWidth="4.5"
              strokeLinecap="round"
              pathLength="100"
              strokeDasharray="20 80"
              className="animate-dash-slow-50"
            />
          </svg>
        )}

        {/* 5. Triple Orbiting Dots (Saffron · Navy · Green) */}
        {currentStyle === 'triple-dots' && (
          <svg
            aria-hidden="true"
            viewBox="0 0 144 144"
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
          >
            <rect
              x="4"
              y="4"
              width="136"
              height="136"
              rx="28"
              stroke="rgba(11,30,91,0.08)"
              strokeWidth="2.5"
            />
            <rect
              x="4"
              y="4"
              width="136"
              height="136"
              rx="28"
              stroke="#ff6f00"
              strokeWidth="6"
              strokeLinecap="round"
              pathLength="100"
              strokeDasharray="0.8 99.2"
              className="animate-dash-slow"
            />
            <rect
              x="4"
              y="4"
              width="136"
              height="136"
              rx="28"
              stroke="#0b1e5b"
              strokeWidth="6"
              strokeLinecap="round"
              pathLength="100"
              strokeDasharray="0.8 99.2"
              className="animate-dash-slow-33"
            />
            <rect
              x="4"
              y="4"
              width="136"
              height="136"
              rx="28"
              stroke="#138808"
              strokeWidth="6"
              strokeLinecap="round"
              pathLength="100"
              strokeDasharray="0.8 99.2"
              className="animate-dash-slow-66"
            />
          </svg>
        )}

        {/* 6. Soft Flowing Gradient Ribbon Border */}
        {currentStyle === 'gradient-ribbon' && (
          <svg
            aria-hidden="true"
            viewBox="0 0 144 144"
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
          >
            <defs>
              <linearGradient id="dp-ribbon-grad" x1="0" y1="0" x2="144" y2="144" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ff6f00" />
                <stop offset="50%" stopColor="#fbbf24" />
                <stop offset="100%" stopColor="#138808" />
              </linearGradient>
            </defs>
            <rect
              x="4"
              y="4"
              width="136"
              height="136"
              rx="28"
              stroke="rgba(11,30,91,0.08)"
              strokeWidth="3"
            />
            <rect
              x="4"
              y="4"
              width="136"
              height="136"
              rx="28"
              stroke="url(#dp-ribbon-grad)"
              strokeWidth="4.5"
              strokeLinecap="round"
              pathLength="100"
              strokeDasharray="36 14"
              className="animate-dash-slow"
            />
          </svg>
        )}

        {/* Inner curved-square logo card (Always steady & centered) */}
        <div className="relative z-10 overflow-hidden rounded-[24px] bg-white p-2 shadow-xl shadow-[#0b1e5b]/12 ring-1 ring-slate-200/60 dark:bg-[#07112e] dark:ring-white/10">
          <img
            src="/logo2.png"
            alt="Deepay logo"
            className="block h-24 w-24 rounded-[18px] object-cover sm:h-28 sm:w-28"
          />
        </div>
      </div>

      {/* Brand Wordmark & Exact Tagline */}
      <h2 className="mt-7 text-2xl font-extrabold tracking-tight text-[#0b1e5b] dark:text-white">
        Deepay
      </h2>
      <p className="mt-1 text-xs font-semibold tracking-tight text-[#0b1e5b]/80 dark:text-slate-300">
        Birthday <span className="text-[#ff6f00]">Never</span> Forget. just{' '}
        <span className="text-[#138808] dark:text-[#4ade80]">Always</span> Celebrate.
      </p>

      {/* Slow Shimmer Progress Bar */}
      <div className="mt-6 h-1.5 w-52 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
        <div className="brand-ribbon animate-loader-bar h-full w-full rounded-full" />
      </div>

      {/* Calm Bouncing Tricolor Dots */}
      <div className="mt-4 flex items-center gap-2.5">
        <span className="animate-dot-1 h-2 w-2 rounded-full bg-[#ff6f00]" />
        <span className="animate-dot-2 h-2 w-2 rounded-full bg-[#0b1e5b] dark:bg-white" />
        <span className="animate-dot-3 h-2 w-2 rounded-full bg-[#138808] dark:bg-[#4ade80]" />
      </div>

      {/* Rotating Friendly Message (smooth fade transition) */}
      <p
        key={message ? 'static' : msgIndex}
        className={`${message ? '' : 'animate-msg-fade'} mt-3 h-5 text-xs font-medium text-slate-500 dark:text-slate-400`}
      >
        {activeMessage}
      </p>
    </div>
  );
}
