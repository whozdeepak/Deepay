'use client';

import { useEffect, useState } from 'react';
import { PartyPopper } from 'lucide-react';
import { getLiveCountdown } from '@/utils/birthday';

export default function CountdownDisplay({
  birthMonth,
  birthDay,
  birthYear,
  timezone,
  variant = 'pill', // 'pill' | 'blocks'
}) {
  const [countdown, setCountdown] = useState(() =>
    getLiveCountdown(birthMonth, birthDay, birthYear, timezone)
  );

  useEffect(() => {
    setCountdown(getLiveCountdown(birthMonth, birthDay, birthYear, timezone));
    const interval = setInterval(() => {
      setCountdown(getLiveCountdown(birthMonth, birthDay, birthYear, timezone));
    }, 30000); // Update every 30s to keep lightweight
    return () => clearInterval(interval);
  }, [birthMonth, birthDay, birthYear, timezone]);

  if (countdown.isToday) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#138808] px-3 py-1 text-xs font-bold text-white shadow-sm">
        <PartyPopper className="h-3.5 w-3.5" />
        Today!
      </span>
    );
  }

  if (variant === 'blocks') {
    const blocks = [
      { value: countdown.daysRemaining, label: 'Days', accent: 'border-t-2 border-t-[#ff6f00]' },
      { value: countdown.hoursRemaining, label: 'Hours', accent: 'border-t-2 border-t-white' },
      { value: countdown.minutesRemaining, label: 'Minutes', accent: 'border-t-2 border-t-[#4ade80]' },
    ];
    return (
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
        {blocks.map((item) => (
          <div
            key={item.label}
            className={`rounded-xl bg-white/10 px-3 py-3 text-center backdrop-blur-md ring-1 ring-white/15 ${item.accent}`}
          >
            <div className="text-2xl font-extrabold leading-none tabular-nums text-white sm:text-3xl">
              {String(item.value).padStart(2, '0')}
            </div>
            <div className="mt-1.5 text-[11px] font-medium tracking-wide text-slate-200">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#ff6f00] px-2.5 py-1 text-xs font-semibold text-white tabular-nums">
      {countdown.daysRemaining}d {countdown.hoursRemaining}h {countdown.minutesRemaining}m
    </span>
  );
}
