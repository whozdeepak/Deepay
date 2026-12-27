const MAX_IMAGE_LENGTH = 1_500_000; // ~1.1MB base64 data URI ceiling

function isValidImageString(value) {
  if (!value) return true;
  if (typeof value !== 'string') return false;
  if (value.length > MAX_IMAGE_LENGTH) return false;
  if (/^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/.test(value)) {
    return true;
  }
  if (/^https?:\/\/[^\s]+$/.test(value)) {
    return true;
  }
  return false;
}

function isValidTimezone(tz) {
  if (typeof tz !== 'string' || !tz.trim()) return false;
  try {
    Intl.DateTimeFormat(undefined, { timeZone: tz.trim() });
    return true;
  } catch {
    return false;
  }
}

function escapeRegex(input) {
  return String(input).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function capitalizeName(name = '') {
  return String(name)
    .trim()
    .replace(/\s+/g, ' ')
    .split(' ')
    .map((word) =>
      word ? word.charAt(0).toUpperCase() + word.slice(1).toLowerCase() : ''
    )
    .join(' ');
}

module.exports = {
  isValidImageString,
  isValidTimezone,
  escapeRegex,
  capitalizeName,
};
