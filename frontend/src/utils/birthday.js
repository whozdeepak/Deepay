import { MONTHS, SHORT_MONTHS } from '@/lib/constants';

export function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function getDaysInMonth(month, year = 2024) {
  // Using a leap year default (2024) allows Feb 29 selection when birthYear is omitted
  return new Date(year, month, 0).getDate();
}

export function formatBirthDate(day, month, year) {
  const monthName = MONTHS[(month || 1) - 1] || '';
  if (year) {
    return `${day} ${monthName} ${year}`;
  }
  return `${day} ${monthName}`;
}

export function formatShortBirthDate(day, month) {
  const m = SHORT_MONTHS[(month || 1) - 1] || '';
  return `${day} ${m}`;
}

export function getLiveCountdown(birthMonth, birthDay, birthYear, timezone) {
  const now = new Date();
  let tz = timezone || Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  try {
    Intl.DateTimeFormat(undefined, { timeZone: tz });
  } catch {
    tz = 'UTC';
  }

  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: tz,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const parts = {};
  for (const part of formatter.formatToParts(now)) {
    if (part.type !== 'literal') {
      parts[part.type] = Number(part.value);
    }
  }

  const curYear = parts.year;
  const curMonth = parts.month;
  const curDay = parts.day;
  const curHour = parts.hour === 24 ? 0 : parts.hour;
  const curMinute = parts.minute;
  const curSecond = parts.second;

  const observedDayThisYear =
    birthMonth === 2 && birthDay === 29 && !isLeapYear(curYear) ? 28 : birthDay;
  const isToday = curMonth === birthMonth && curDay === observedDayThisYear;

  if (isToday) {
    return {
      isToday: true,
      daysRemaining: 0,
      hoursRemaining: 0,
      minutesRemaining: 0,
      turningAge: birthYear ? curYear - birthYear : null,
      isLeapDayAdjusted: birthMonth === 2 && birthDay === 29 && !isLeapYear(curYear),
    };
  }

  let nextYear = curYear;
  let nextDay = observedDayThisYear;

  const todayMs = Date.UTC(curYear, curMonth - 1, curDay, 0, 0, 0);
  const candidateMs = Date.UTC(curYear, birthMonth - 1, observedDayThisYear, 0, 0, 0);

  if (candidateMs < todayMs) {
    nextYear = curYear + 1;
    nextDay = birthMonth === 2 && birthDay === 29 && !isLeapYear(nextYear) ? 28 : birthDay;
  }

  const nowMs = Date.UTC(curYear, curMonth - 1, curDay, curHour, curMinute, curSecond);
  const targetMs = Date.UTC(nextYear, birthMonth - 1, nextDay, 0, 0, 0);
  const diffMs = Math.max(0, targetMs - nowMs);

  const totalMinutes = Math.floor(diffMs / 60000);
  const daysRemaining = Math.floor(totalMinutes / (60 * 24));
  const hoursRemaining = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutesRemaining = totalMinutes % 60;

  return {
    isToday: false,
    daysRemaining,
    hoursRemaining,
    minutesRemaining,
    turningAge: birthYear ? nextYear - birthYear : null,
    isLeapDayAdjusted: birthMonth === 2 && birthDay === 29 && !isLeapYear(nextYear),
  };
}

export function formatDisplayName(name = '') {
  return String(name || '')
    .trim()
    .replace(/\s+/g, ' ')
    .split(' ')
    .map((word) =>
      word ? word.charAt(0).toUpperCase() + word.slice(1).toLowerCase() : ''
    )
    .join(' ');
}

export function getFirstName(name = '') {
  const formatted = formatDisplayName(name);
  if (!formatted) return '';
  return formatted.split(' ')[0];
}

/**
 * Computes exact elapsed age since birth in { years, days, hours }.
 * Returns null if birthYear is missing or in the future.
 */
export function getAgeElapsed(birthYear, birthMonth, birthDay, timezone) {
  if (!birthYear || !birthMonth || !birthDay) return null;

  const now = new Date();
  let tz = timezone || Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  try {
    Intl.DateTimeFormat(undefined, { timeZone: tz });
  } catch {
    tz = 'UTC';
  }

  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: tz,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const parts = {};
  for (const part of formatter.formatToParts(now)) {
    if (part.type !== 'literal') {
      parts[part.type] = Number(part.value);
    }
  }

  const curYear = parts.year;
  const curMonth = parts.month;
  const curDay = parts.day;
  const curHour = parts.hour === 24 ? 0 : parts.hour;
  const curMinute = parts.minute;
  const curSecond = parts.second;

  const nowMs = Date.UTC(curYear, curMonth - 1, curDay, curHour, curMinute, curSecond);
  const birthMs = Date.UTC(birthYear, birthMonth - 1, birthDay, 0, 0, 0);
  if (nowMs < birthMs) return null;

  // Last observed birthday on or before today
  const getObsDay = (y) =>
    birthMonth === 2 && birthDay === 29 && !isLeapYear(y) ? 28 : birthDay;

  let lastBdayYear = curYear;
  let lastBdayMs = Date.UTC(curYear, birthMonth - 1, getObsDay(curYear), 0, 0, 0);
  if (lastBdayMs > nowMs) {
    lastBdayYear = curYear - 1;
    lastBdayMs = Date.UTC(lastBdayYear, birthMonth - 1, getObsDay(lastBdayYear), 0, 0, 0);
  }

  const years = Math.max(0, lastBdayYear - birthYear);
  const diffHours = Math.max(0, Math.floor((nowMs - lastBdayMs) / 3600000));
  const days = Math.floor(diffHours / 24);
  const hours = diffHours % 24;

  return { years, days, hours };
}

export function formatAgeElapsedShort(birthYear, birthMonth, birthDay, timezone) {
  const age = getAgeElapsed(birthYear, birthMonth, birthDay, timezone);
  if (!age) return '';
  return `${age.years}y ${age.days}d ${age.hours}h old`;
}

export function getInitials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() || '')
    .join('') || '?';
}

export function buildWhatsAppUrl(phone, message) {
  const digits = String(phone || '').replace(/[^\d]/g, '');
  const text = encodeURIComponent(message || '');
  if (digits) {
    return `https://wa.me/${digits}?text=${text}`;
  }
  return `https://wa.me/?text=${text}`;
}
