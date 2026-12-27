const express = require('express');
const { OAuth2Client } = require('google-auth-library');
const User = require('../models/User');
const { signToken, sanitizeUser } = require('../middleware/auth');

const router = express.Router();

let oauthClient;
function getOAuthClient() {
  if (!oauthClient) {
    oauthClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
  }
  return oauthClient;
}

/**
 * POST /api/auth/google
 * Verifies a Google OAuth id_token independently on the backend,
 * auto-registers the user on first login, and returns a signed API JWT.
 */
router.post('/google', async (req, res, next) => {
  try {
    const { idToken } = req.body || {};

    if (!idToken || typeof idToken !== 'string') {
      return res.status(400).json({ error: 'Google idToken is required.' });
    }

    const clientId = process.env.GOOGLE_CLIENT_ID;
    if (!clientId) {
      return res.status(500).json({ error: 'GOOGLE_CLIENT_ID is not configured on the server.' });
    }

    let payload;
    try {
      const ticket = await getOAuthClient().verifyIdToken({
        idToken,
        audience: clientId,
      });
      payload = ticket.getPayload();
    } catch (verifyErr) {
      console.error('Google token verification failed:', verifyErr.message);
      return res.status(401).json({ error: 'Invalid or expired Google credential.' });
    }

    if (!payload || !payload.sub || !payload.email || !payload.email_verified) {
      return res.status(401).json({ error: 'Google account email is not verified.' });
    }

    const googleId = payload.sub;
    const email = payload.email.toLowerCase().trim();
    const name = (payload.name || email.split('@')[0] || 'User').trim().slice(0, 100);
    const profileImage = payload.picture || '';

    let user = await User.findOne({ $or: [{ googleId }, { email }] });

    if (!user) {
      user = await User.create({
        name,
        email,
        googleId,
        profileImage,
        isPhoneVerified: false,
        phoneVerificationStatus: 'unregistered',
      });
    } else {
      let changed = false;
      if (user.googleId !== googleId) {
        user.googleId = googleId;
        changed = true;
      }
      if (!user.profileImage && profileImage) {
        user.profileImage = profileImage;
        changed = true;
      }
      if (changed) {
        await user.save();
      }
    }

    const token = signToken(user);

    return res.status(200).json({
      token,
      user: sanitizeUser(user),
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
