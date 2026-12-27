const express = require('express');
const { requireAuth, sanitizeUser } = require('../middleware/auth');
const { isValidTimezone, capitalizeName } = require('../utils/validators');
const {
  getProviderStatus,
  validateE164,
  normalizePhone,
  requestVerificationOtp,
  verifyOtpCode,
} = require('../services/phoneVerification');

const router = express.Router();

router.use(requireAuth);

/**
 * GET /api/user/me
 */
router.get('/me', async (req, res) => {
  return res.json({
    user: sanitizeUser(req.user),
    verificationProvider: getProviderStatus(),
  });
});

/**
 * PUT /api/user/me
 * Allows updating editable profile fields (name, timezone, theme).
 */
router.put('/me', async (req, res, next) => {
  try {
    const { name, timezone, theme, language } = req.body || {};

    if (name !== undefined) {
      if (typeof name !== 'string' || !name.trim()) {
        return res.status(400).json({ error: 'Name cannot be empty.' });
      }
      req.user.name = capitalizeName(name).slice(0, 100);
    }

    if (timezone !== undefined) {
      if (!isValidTimezone(timezone)) {
        return res.status(400).json({ error: 'Please select a valid timezone.' });
      }
      req.user.timezone = timezone.trim();
    }

    if (theme !== undefined) {
      if (!['light', 'dark'].includes(theme)) {
        return res.status(400).json({ error: 'Theme must be either "light" or "dark".' });
      }
      req.user.theme = theme;
    }

    if (language !== undefined) {
      const allowedLangs = ['en', 'hi-Latn', 'hi', 'bn', 'mr', 'ta', 'te', 'gu', 'kn', 'ml', 'pa', 'or', 'ur'];
      if (!allowedLangs.includes(language)) {
        return res.status(400).json({ error: 'Invalid language selection.' });
      }
      req.user.language = language;
    }

    await req.user.save();

    return res.json({
      message: 'Profile updated successfully.',
      user: sanitizeUser(req.user),
    });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/user/phone
 * Validates and saves the user's WhatsApp number in E.164 format.
 * Honestly keeps isPhoneVerified = false until a real OTP provider verifies it.
 */
router.post('/phone', async (req, res, next) => {
  try {
    const rawPhone = req.body?.whatsappNumber;
    const normalized = normalizePhone(rawPhone);

    if (!validateE164(normalized)) {
      return res.status(400).json({
        error: 'Please enter a valid WhatsApp number with country code (e.g., +919876543210).',
      });
    }

    const isSameVerifiedNumber =
      req.user.whatsappNumber === normalized && req.user.isPhoneVerified === true;

    req.user.whatsappNumber = normalized;
    if (!isSameVerifiedNumber) {
      req.user.isPhoneVerified = false;
      req.user.phoneVerificationStatus = 'pending_verification';
    }

    const allowedLangs = ['en', 'hi-Latn', 'hi', 'bn', 'mr', 'ta', 'te', 'gu', 'kn', 'ml', 'pa', 'or', 'ur'];
    if (req.body?.language && allowedLangs.includes(req.body.language)) {
      req.user.language = req.body.language;
    }

    await req.user.save();

    return res.json({
      message: isSameVerifiedNumber
        ? 'WhatsApp number is already verified.'
        : 'WhatsApp number saved successfully (unverified — OTP is not required in MVP).',
      user: sanitizeUser(req.user),
      verificationProvider: getProviderStatus(),
    });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/user/phone/request-otp
 * Integration endpoint to initiate phone verification through a configured provider.
 */
router.post('/phone/request-otp', async (req, res, next) => {
  try {
    if (!req.user.whatsappNumber) {
      return res.status(400).json({ error: 'Save your WhatsApp number first.' });
    }

    if (req.user.isPhoneVerified) {
      return res.json({ ok: true, message: 'Your WhatsApp number is already verified.' });
    }

    const result = await requestVerificationOtp({
      phone: req.user.whatsappNumber,
      userId: req.user._id.toString(),
    });

    if (!result.configured) {
      return res.status(501).json({
        error: result.message,
        configured: false,
        provider: result.provider,
      });
    }

    return res.json(result);
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/user/phone/verify-otp
 * Integration endpoint to verify an OTP code through a configured provider.
 * Never marks a number verified without real provider confirmation.
 */
router.post('/phone/verify-otp', async (req, res, next) => {
  try {
    const code = req.body?.code;

    if (!req.user.whatsappNumber) {
      return res.status(400).json({ error: 'Save your WhatsApp number first.' });
    }

    const result = await verifyOtpCode({
      phone: req.user.whatsappNumber,
      code,
      userId: req.user._id.toString(),
    });

    if (!result.configured) {
      return res.status(501).json({
        error: result.message,
        configured: false,
        provider: result.provider,
        user: sanitizeUser(req.user),
      });
    }

    if (!result.verified) {
      return res.status(400).json({
        error: result.message || 'Verification code is invalid or expired.',
        user: sanitizeUser(req.user),
      });
    }

    req.user.isPhoneVerified = true;
    req.user.phoneVerificationStatus = 'verified';
    await req.user.save();

    return res.json({
      message: 'WhatsApp number verified successfully.',
      user: sanitizeUser(req.user),
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
