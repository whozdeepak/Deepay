const express = require('express');
const mongoose = require('mongoose');
const Birthday = require('../models/Birthday');
const BirthdayMemory = require('../models/BirthdayMemory');
const { requireAuth } = require('../middleware/auth');
const { attachCountdown } = require('../utils/birthdayDate');
const { isValidImageString, escapeRegex, capitalizeName } = require('../utils/validators');
const { normalizePhone, validatePhoneWithReason } = require('../services/phoneVerification');
const { uploadImageIfConfigured, deleteCloudinaryImage } = require('../services/cloudinary');

const router = express.Router();

router.use(requireAuth);

function sortByNextOccurrence(items) {
  return [...items].sort((a, b) => {
    if (a.countdown.isToday && !b.countdown.isToday) return -1;
    if (!a.countdown.isToday && b.countdown.isToday) return 1;
    if (a.countdown.daysRemaining !== b.countdown.daysRemaining) {
      return a.countdown.daysRemaining - b.countdown.daysRemaining;
    }
    return a.friendName.localeCompare(b.friendName);
  });
}

function validateBirthdayPayload(body, isPartial = false) {
  const errors = [];
  const data = {};

  if (!isPartial || body.friendName !== undefined) {
    if (typeof body.friendName !== 'string' || !body.friendName.trim()) {
      errors.push("Friend's name is required.");
    } else if (body.friendName.trim().length > 100) {
      errors.push("Friend's name cannot exceed 100 characters.");
    } else {
      data.friendName = capitalizeName(body.friendName);
    }
  }

  if (!isPartial || body.friendWhatsapp !== undefined) {
    const check = validatePhoneWithReason(body.friendWhatsapp || '');
    if (!check.valid) {
      errors.push(check.error);
    } else {
      data.friendWhatsapp = check.normalized;
    }
  }

  if (!isPartial || body.birthDay !== undefined) {
    const d = Number(body.birthDay);
    if (!Number.isInteger(d) || d < 1 || d > 31) {
      errors.push('Birth day must be an integer between 1 and 31.');
    } else {
      data.birthDay = d;
    }
  }

  if (!isPartial || body.birthMonth !== undefined) {
    const m = Number(body.birthMonth);
    if (!Number.isInteger(m) || m < 1 || m > 12) {
      errors.push('Birth month must be an integer between 1 and 12.');
    } else {
      data.birthMonth = m;
    }
  }

  if (body.birthYear !== undefined) {
    if (body.birthYear === '' || body.birthYear === null) {
      data.birthYear = null;
    } else {
      const y = Number(body.birthYear);
      const currentYear = new Date().getFullYear();
      if (!Number.isInteger(y) || y < 1900 || y > currentYear) {
        errors.push(`Birth year must be between 1900 and ${currentYear}.`);
      } else {
        data.birthYear = y;
      }
    }
  }

  if (body.photo !== undefined) {
    if (!isValidImageString(body.photo)) {
      errors.push('Profile photo must be a valid image (PNG, JPEG, or WebP) under 1 MB.');
    } else {
      data.photo = body.photo || '';
    }
  }

  if (body.relationship !== undefined || !isPartial) {
    const rel = body.relationship || 'Friend';
    if (!Birthday.RELATIONSHIPS.includes(rel)) {
      errors.push('Please choose a valid relationship type.');
    } else {
      data.relationship = rel;
    }
  }

  if (body.personalNote !== undefined) {
    if (typeof body.personalNote !== 'string') {
      errors.push('Personal note must be text.');
    } else if (body.personalNote.trim().length > 500) {
      errors.push('Personal note cannot exceed 500 characters.');
    } else {
      data.personalNote = body.personalNote.trim();
    }
  }

  return { errors, data };
}

/**
 * GET /api/birthdays/stats
 * Dashboard summary scoped strictly to req.user._id.
 */
router.get('/stats', async (req, res, next) => {
  try {
    // Use .lean() for fast, low-memory reads even with 1,000+ birthdays
    const birthdays = await Birthday.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .lean();
    const tz = req.user.timezone || 'Asia/Kolkata';

    const withCountdown = sortByNextOccurrence(
      birthdays.map((doc) => attachCountdown(doc, tz))
    );

    const todaysBirthdays = withCountdown.filter((b) => b.countdown.isToday);
    // Strict cap: return only top 4 upcoming & 4 recently added for snappy mobile UI
    const upcomingBirthdays = withCountdown.filter((b) => !b.countdown.isToday).slice(0, 4);
    const nextBirthday = upcomingBirthdays[0] || todaysBirthdays[0] || null;
    const recentlyAdded = birthdays
      .slice(0, 4)
      .map((doc) => attachCountdown(doc, tz));

    return res.json({
      totalFriends: birthdays.length,
      todaysBirthdays,
      upcomingBirthdays,
      nextBirthday,
      recentlyAdded,
    });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/birthdays
 * Supports ?search=, ?relationship=, ?month=
 */
router.get('/', async (req, res, next) => {
  try {
    const filter = { userId: req.user._id };

    if (req.query.relationship && req.query.relationship !== 'All') {
      if (Birthday.RELATIONSHIPS.includes(req.query.relationship)) {
        filter.relationship = req.query.relationship;
      }
    }

    if (req.query.month) {
      const m = Number(req.query.month);
      if (Number.isInteger(m) && m >= 1 && m <= 12) {
        filter.birthMonth = m;
      }
    }

    if (req.query.search && typeof req.query.search === 'string') {
      const q = escapeRegex(req.query.search.trim());
      if (q) {
        filter.$or = [
          { friendName: { $regex: q, $options: 'i' } },
          { personalNote: { $regex: q, $options: 'i' } },
        ];
      }
    }

    const birthdays = await Birthday.find(filter).lean();
    const tz = req.user.timezone || 'Asia/Kolkata';
    const sorted = sortByNextOccurrence(birthdays.map((doc) => attachCountdown(doc, tz)));
    const total = sorted.length;

    // Optional pagination (?page=1&limit=4) to keep DOM & payload tiny even with 1,000+ records
    const hasPagination = req.query.page !== undefined || req.query.limit !== undefined;
    if (hasPagination) {
      const limit = Math.min(Math.max(Number(req.query.limit) || 4, 1), 100);
      const page = Math.max(Number(req.query.page) || 1, 1);
      const totalPages = Math.max(1, Math.ceil(total / limit));
      const safePage = Math.min(page, totalPages);
      const start = (safePage - 1) * limit;
      const items = sorted.slice(start, start + limit);

      return res.json({
        birthdays: items,
        total,
        page: safePage,
        limit,
        totalPages,
        hasMore: safePage < totalPages,
      });
    }

    return res.json({ birthdays: sorted, total });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/birthdays/:id
 */
router.get('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid birthday ID.' });
    }

    const birthday = await Birthday.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!birthday) {
      return res.status(404).json({ error: 'Birthday record not found.' });
    }

    return res.json({
      birthday: attachCountdown(birthday, req.user.timezone || 'Asia/Kolkata'),
    });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/birthdays
 */
router.post('/', async (req, res, next) => {
  try {
    const { errors, data } = validateBirthdayPayload(req.body || {}, false);
    if (errors.length > 0) {
      return res.status(400).json({ error: errors[0], details: errors });
    }

    if (data.photo) {
      const uploaded = await uploadImageIfConfigured(data.photo, 'birthdays');
      data.photo = uploaded.url;
      data.photoPublicId = uploaded.publicId;
    }

    const birthday = await Birthday.create({
      ...data,
      userId: req.user._id, // Never trust userId from client body
    });

    return res.status(201).json({
      message: 'Birthday added successfully.',
      birthday: attachCountdown(birthday, req.user.timezone || 'Asia/Kolkata'),
    });
  } catch (err) {
    next(err);
  }
});

/**
 * PUT /api/birthdays/:id
 */
router.put('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid birthday ID.' });
    }

    const birthday = await Birthday.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!birthday) {
      return res.status(404).json({ error: 'Birthday record not found.' });
    }

    const { errors, data } = validateBirthdayPayload(req.body || {}, true);
    if (errors.length > 0) {
      return res.status(400).json({ error: errors[0], details: errors });
    }

    let oldPublicIdToDelete = '';
    if (data.photo !== undefined && data.photo !== birthday.photo) {
      if (!data.photo) {
        oldPublicIdToDelete = birthday.photoPublicId || '';
        data.photoPublicId = '';
      } else {
        const uploaded = await uploadImageIfConfigured(data.photo, 'birthdays');
        data.photo = uploaded.url;
        oldPublicIdToDelete = birthday.photoPublicId || '';
        data.photoPublicId = uploaded.publicId;
      }
    }

    Object.assign(birthday, data);
    await birthday.save();

    if (oldPublicIdToDelete && oldPublicIdToDelete !== birthday.photoPublicId) {
      await deleteCloudinaryImage(oldPublicIdToDelete);
    }

    return res.json({
      message: 'Birthday updated successfully.',
      birthday: attachCountdown(birthday, req.user.timezone || 'Asia/Kolkata'),
    });
  } catch (err) {
    next(err);
  }
});

/**
 * DELETE /api/birthdays/:id
 */
router.delete('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid birthday ID.' });
    }

    const deleted = await Birthday.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!deleted) {
      return res.status(404).json({ error: 'Birthday record not found.' });
    }

    // Fetch linked memories so their Cloudinary assets can also be cleaned up
    const linkedMemories = await BirthdayMemory.find({
      birthdayId: deleted._id,
      userId: req.user._id,
    })
      .select('cardImagePublicId')
      .lean();

    await BirthdayMemory.deleteMany({
      birthdayId: deleted._id,
      userId: req.user._id,
    });

    // Clean up images from Cloudinary (best-effort)
    if (deleted.photoPublicId) {
      await deleteCloudinaryImage(deleted.photoPublicId);
    }
    for (const mem of linkedMemories) {
      if (mem.cardImagePublicId) {
        await deleteCloudinaryImage(mem.cardImagePublicId);
      }
    }

    return res.json({ message: 'Birthday deleted successfully.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
