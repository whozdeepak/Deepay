const jwt = require('jsonwebtoken');
const User = require('../models/User');

function sanitizeUser(user) {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    profileImage: user.profileImage || '',
    whatsappNumber: user.whatsappNumber || '',
    isPhoneVerified: Boolean(user.isPhoneVerified),
    phoneVerificationStatus: user.phoneVerificationStatus || 'unregistered',
    timezone: user.timezone || 'Asia/Kolkata',
    theme: user.theme || 'light',
    language: user.language || 'en',
    createdAt: user.createdAt,
  };
}

function signToken(user) {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET is not configured.');
  }
  return jwt.sign(
    {
      userId: user._id.toString(),
      email: user.email,
    },
    secret,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
}

async function requireAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Authentication required.' });
    }

    const token = authHeader.slice(7).trim();
    if (!token) {
      return res.status(401).json({ error: 'Authentication token missing.' });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      return res.status(500).json({ error: 'Server authentication is not configured.' });
    }

    let decoded;
    try {
      decoded = jwt.verify(token, secret);
    } catch {
      return res.status(401).json({ error: 'Invalid or expired session token.' });
    }

    if (!decoded || !decoded.userId) {
      return res.status(401).json({ error: 'Invalid session payload.' });
    }

    const user = await User.findById(decoded.userId);
    if (!user) {
      return res.status(401).json({ error: 'Account not found.' });
    }

    req.user = user;
    next();
  } catch (err) {
    console.error('Auth middleware error:', err.message);
    return res.status(500).json({ error: 'Authentication error.' });
  }
}

module.exports = {
  requireAuth,
  signToken,
  sanitizeUser,
};
