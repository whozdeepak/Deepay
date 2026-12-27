function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

/**
 * Resolves the birthday day for a given year.
 * Leap-day birthdays (Feb 29) are observed on Feb 28 in non-leap years.
 */
function getObservedDate(birthMonth, birthDay, year) {
  const day = birthMonth === 2 && birthDay === 29 && !isLeapYear(year) ? 28 : birthDay;
  return new Date(year, birthMonth - 1, day, 0, 0, 0, 0);
}

/**
 * Gets the current date components in the requested IANA timezone.
 * Falls back safely to UTC if timezone string is invalid.
 */
function getNowParts(timezone = 'Asia/Kolkata') {
  const now = new Date();
  let tz = timezone;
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
  return {
    year: parts.year,
    month: parts.month,
    day: parts.day,
    hour: parts.hour === 24 ? 0 : parts.hour,
    minute: parts.minute,
    second: parts.second,
  };
}

function computeCountdown(birthMonth, birthDay, birthYear, timezone = 'Asia/Kolkata') {
  const now = getNowParts(timezone);
  const nowMs = Date.UTC(now.year, now.month - 1, now.day, now.hour, now.minute, now.second);

  const observedThisYear = getObservedDate(birthMonth, birthDay, now.year);
  const observedThisYearDay = observedThisYear.getDate();
  const isToday = now.month === birthMonth && now.day === observedThisYearDay;

  let nextYear = now.year;
  let targetDate = observedThisYear;

  const startOfTodayMs = Date.UTC(now.year, now.month - 1, now.day, 0, 0, 0);
  const targetStartMs = Date.UTC(
    targetDate.getFullYear(),
    targetDate.getMonth(),
    targetDate.getDate(),
    0,
    0,
    0
  );

  if (!isToday && targetStartMs < startOfTodayMs) {
    nextYear = now.year + 1;
    targetDate = getObservedDate(birthMonth, birthDay, nextYear);
  }

  if (isToday) {
    return {
      isToday: true,
      daysRemaining: 0,
      hoursRemaining: 0,
      minutesRemaining: 0,
      nextOccurrenceYear: now.year,
      nextOccurrenceMonth: birthMonth,
      nextOccurrenceDay: observedThisYearDay,
      turningAge: birthYear ? now.year - birthYear : null,
      isLeapDayAdjusted: birthMonth === 2 && birthDay === 29 && !isLeapYear(now.year),
    };
  }

  const nextMs = Date.UTC(
    targetDate.getFullYear(),
    targetDate.getMonth(),
    targetDate.getDate(),
    0,
    0,
    0
  );

  const diffMs = Math.max(0, nextMs - nowMs);
  const totalMinutes = Math.floor(diffMs / 60000);
  const daysRemaining = Math.floor(totalMinutes / (60 * 24));
  const hoursRemaining = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutesRemaining = totalMinutes % 60;

  return {
    isToday: false,
    daysRemaining,
    hoursRemaining,
    minutesRemaining,
    nextOccurrenceYear: nextYear,
    nextOccurrenceMonth: targetDate.getMonth() + 1,
    nextOccurrenceDay: targetDate.getDate(),
    turningAge: birthYear ? nextYear - birthYear : null,
    isLeapDayAdjusted: birthMonth === 2 && birthDay === 29 && !isLeapYear(nextYear),
  };
}

function attachCountdown(birthdayDoc, timezone) {
  const plain = birthdayDoc.toObject ? birthdayDoc.toObject() : { ...birthdayDoc };
  const countdown = computeCountdown(
    plain.birthMonth,
    plain.birthDay,
    plain.birthYear,
    timezone
  );
  return {
    ...plain,
    countdown,
  };
}

module.exports = {
  isLeapYear,
  getObservedDate,
  computeCountdown,
  attachCountdown,
};
