'use client';

import { useEffect, useState } from 'react';
import { getAgeElapsed } from '@/utils/birthday';

/**
 * Compact display showing exact age elapsed since birth: e.g. "23y 168d 15h lived".
 * Renders nothing if birthYear is omitted.
 */
export default function AgeElapsedText({
  birthYear,
  birthMonth,
  birthDay,
  timezone,
  className = '',
  prefix = '',
  suffix = 'old',
}) {
  const [elapsed, setElapsed] = useState(() =>
    getAgeElapsed(birthYear, birthMonth, birthDay, timezone)
  );

  useEffect(() => {
    setElapsed(getAgeElapsed(birthYear, birthMonth, birthDay, timezone));
    const timer = setInterval(() => {
      setElapsed(getAgeElapsed(birthYear, birthMonth, birthDay, timezone));
    }, 60000);
    return () => clearInterval(timer);
  }, [birthYear, birthMonth, birthDay, timezone]);

  if (!elapsed) return null;

  return (
    <span className={`tabular-nums ${className}`}>
      {prefix}
      {elapsed.years}y {elapsed.days}d {elapsed.hours}h{suffix ? ` ${suffix}` : ''}
    </span>
  );
}
