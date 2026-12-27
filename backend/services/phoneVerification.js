/**
 * Phone Verification Integration Point (MVP)
 * ------------------------------------------
 * This service intentionally avoids faking OTP verification.
 * Configure a real provider via environment variables to enable live verification:
 *   PHONE_VERIFICATION_PROVIDER=twilio_verify | whatsapp_cloud
 *
 * When PHONE_VERIFICATION_PROVIDER is "none" (default), phone numbers are stored
 * honestly with isPhoneVerified = false and phoneVerificationStatus = "pending_verification".
 */

const PROVIDER = (process.env.PHONE_VERIFICATION_PROVIDER || 'none').toLowerCase();

function getProviderStatus() {
  const configured = PROVIDER !== 'none';
  return {
    provider: PROVIDER,
    configured,
    note: configured
      ? `Verification provider "${PROVIDER}" is selected.`
      : 'No live SMS/WhatsApp OTP verification provider is configured in this MVP environment. Numbers are saved as pending verification and are never falsely marked verified.',
  };
}

const SEQUENTIAL_JUNK = new Set([
  '0123456789',
  '1234567890',
  '9876543210',
  '123456789',
  '987654321',
  '12345678',
  '87654321',
  '1234567',
]);

function isJunkDigits(digits) {
  if (!digits) return true;
  if (/^(\d)\1+$/.test(digits)) return true; // All identical digits (e.g., 9999999999)
  if (SEQUENTIAL_JUNK.has(digits)) return true;
  return false;
}

function validateE164(phone) {
  if (typeof phone !== 'string') return false;
  const cleaned = normalizePhone(phone);
  if (!/^\+[1-9]\d{6,14}$/.test(cleaned)) return false;

  // Strict check for Indian (+91) numbers: 10 digits starting with 6-9
  if (cleaned.startsWith('+91')) {
    const local = cleaned.slice(3);
    if (!/^[6-9]\d{9}$/.test(local)) return false;
    if (isJunkDigits(local)) return false;
    return true;
  }

  // General international E.164 sanity check
  const allDigits = cleaned.slice(1);
  if (allDigits.length < 8 || allDigits.length > 15) return false;
  if (isJunkDigits(allDigits)) return false;
  return true;
}

function validatePhoneWithReason(phone) {
  const cleaned = normalizePhone(phone);
  if (!cleaned) {
    return { valid: false, error: 'WhatsApp number is required.' };
  }
  if (!cleaned.startsWith('+')) {
    return {
      valid: false,
      error: 'Include country code starting with + (e.g., +919876543210).',
    };
  }
  if (cleaned.startsWith('+91')) {
    const local = cleaned.slice(3);
    if (!/^\d{10}$/.test(local)) {
      return {
        valid: false,
        error: 'Indian WhatsApp number must be exactly 10 digits after +91.',
      };
    }
    if (!/^[6-9]/.test(local)) {
      return {
        valid: false,
        error: 'Indian mobile number must start with 6, 7, 8, or 9.',
      };
    }
    if (isJunkDigits(local)) {
      return {
        valid: false,
        error: 'Please enter a real, valid WhatsApp number (repeated or sequential numbers are not allowed).',
      };
    }
    return { valid: true, normalized: cleaned };
  }

  if (!validateE164(cleaned)) {
    return {
      valid: false,
      error: 'Please enter a valid WhatsApp number with country code (e.g., +919876543210).',
    };
  }
  return { valid: true, normalized: cleaned };
}

function normalizePhone(phone) {
  if (typeof phone !== 'string') return '';
  return phone.trim().replace(/[\s\-()]/g, '');
}

/**
 * Integration hook to trigger an OTP message through an external provider.
 */
async function requestVerificationOtp({ phone, userId }) {
  const status = getProviderStatus();
  if (!status.configured) {
    return {
      ok: false,
      configured: false,
      provider: status.provider,
      message:
        'Live phone verification is not configured yet (PHONE_VERIFICATION_PROVIDER=none). Connect Twilio Verify or a real OTP provider to send verification codes.',
    };
  }

  // Plug in real provider SDK call here (e.g., Twilio Verify or Meta WhatsApp Cloud API).
  // Kept explicitly unimplemented when credentials are missing to prevent fake verification.
  throw new Error(
    `Verification provider "${status.provider}" handler is not implemented for user ${userId} and number ${phone}. Wire your provider credentials and SDK call in backend/services/phoneVerification.js.`
  );
}

/**
 * Integration hook to verify an OTP code through an external provider.
 */
async function verifyOtpCode({ phone, code, userId }) {
  const status = getProviderStatus();
  if (!status.configured) {
    return {
      verified: false,
      configured: false,
      provider: status.provider,
      message:
        'Cannot mark phone number as verified because no live OTP verification provider is configured.',
    };
  }

  if (!code || typeof code !== 'string' || !/^\d{4,8}$/.test(code.trim())) {
    return {
      verified: false,
      configured: true,
      provider: status.provider,
      message: 'Please enter a valid 4 to 8 digit verification code.',
    };
  }

  // Plug in real provider verification check here.
  throw new Error(
    `Verification check for provider "${status.provider}" (user ${userId}, phone ${phone}) is not yet wired to a live provider.`
  );
}

module.exports = {
  getProviderStatus,
  validateE164,
  validatePhoneWithReason,
  normalizePhone,
  requestVerificationOtp,
  verifyOtpCode,
};
