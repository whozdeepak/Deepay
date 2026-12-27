'use client';

import { useEffect, useState } from 'react';

const SECOND_LINES = [
  'A Birthday Again!',
  'A Special Moment!',
  "A Friend's Big Day!",
  'A Reason to Smile!',
  'A Heartfelt Wish!',
  'A Family Celebration!',
  'A Sweet Memory!',
  'A Midnight Surprise!',
  'A Joyful Milestone!',
  'The Ones You Love!',
];

const TYPE_SPEED_MS = 60;
const DELETE_SPEED_MS = 35;
const PAUSE_AFTER_TYPE_MS = 1800;
const PAUSE_AFTER_DELETE_MS = 300;

export default function HeroTypewriter() {
  const [index, setIndex] = useState(0);
  const [charCount, setCharCount] = useState(SECOND_LINES[0].length);
  const [isDeleting, setIsDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', handler);
    return () => mq.removeEventListener?.('change', handler);
  }, []);

  const currentLine = SECOND_LINES[index];

  useEffect(() => {
    if (reducedMotion) return;

    let timeout;
    if (!isDeleting && charCount < currentLine.length) {
      timeout = setTimeout(() => setCharCount((c) => c + 1), TYPE_SPEED_MS);
    } else if (!isDeleting && charCount === currentLine.length) {
      timeout = setTimeout(() => setIsDeleting(true), PAUSE_AFTER_TYPE_MS);
    } else if (isDeleting && charCount > 0) {
      timeout = setTimeout(() => setCharCount((c) => c - 1), DELETE_SPEED_MS);
    } else if (isDeleting && charCount === 0) {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setIndex((i) => (i + 1) % SECOND_LINES.length);
      }, PAUSE_AFTER_DELETE_MS);
    }

    return () => clearTimeout(timeout);
  }, [charCount, isDeleting, currentLine.length, reducedMotion]);

  const typedLine = currentLine.slice(0, charCount);

  return (
    <h1
      className="mt-4 text-4xl font-black leading-[1.1] tracking-tight text-[#0b1e5b] dark:text-white sm:text-5xl lg:text-[52px]"
      aria-label={`Never Miss ${currentLine}`}
    >
      {/* Static first line */}
      <span className="animate-fade-up block">Never Miss</span>

      {/* Animated typewriter second line */}
      <span className="mt-1 block min-h-[1.15em]">
        <span className="animate-saffron-shimmer">{typedLine || '\u00A0'}</span>
        {!reducedMotion && (
          <span
            aria-hidden="true"
            className="animate-cursor ml-1 inline-block h-[0.86em] w-[3px] translate-y-[0.06em] rounded-full bg-[#138808] align-baseline sm:w-[4px]"
          />
        )}
      </span>
    </h1>
  );
}
