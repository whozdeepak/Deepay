const express = require('express');
const mongoose = require('mongoose');
const Birthday = require('../models/Birthday');
const BirthdayMemory = require('../models/BirthdayMemory');
const { requireAuth } = require('../middleware/auth');
const { isValidImageString } = require('../utils/validators');
const { uploadImageIfConfigured, deleteCloudinaryImage } = require('../services/cloudinary');

const router = express.Router();

router.use(requireAuth);

/**
 * GET /api/memories
 * Supports ?year= and ?birthdayId=
 */
router.get('/', async (req, res, next) => {
  try {
    const filter = { userId: req.user._id };

    if (req.query.year) {
      const y = Number(req.query.year);
      if (Number.isInteger(y) && y >= 1900 && y <= 2100) {
        filter.year = y;
      }
    }

    if (req.query.birthdayId && mongoose.isValidObjectId(req.query.birthdayId)) {
      filter.birthdayId = req.query.birthdayId;
    }

    const [memories, allYears] = await Promise.all([
      BirthdayMemory.find(filter)
        .populate('birthdayId', 'friendName relationship photo birthDay birthMonth')
        .sort({ year: -1, createdAt: -1 }),
      BirthdayMemory.distinct('year', { userId: req.user._id }),
    ]);

    const years = allYears.sort((a, b) => b - a);

    return res.json({ memories, years });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/memories
 */
router.post('/', async (req, res, next) => {
  try {
    const { birthdayId, message, cardImage, year } = req.body || {};

    if (!birthdayId || !mongoose.isValidObjectId(birthdayId)) {
      return res.status(400).json({ error: 'Please select a valid friend birthday.' });
    }

    // Verify ownership of the referenced birthday record
    const birthday = await Birthday.findOne({
      _id: birthdayId,
      userId: req.user._id,
    });

    if (!birthday) {
      return res.status(404).json({ error: 'Selected birthday record was not found.' });
    }

    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({ error: 'Memory message is required.' });
    }

    if (message.trim().length > 1000) {
      return res.status(400).json({ error: 'Memory message cannot exceed 1000 characters.' });
    }

    if (cardImage && !isValidImageString(cardImage)) {
      return res.status(400).json({ error: 'Card image must be a valid PNG, JPEG, or WebP under 1 MB.' });
    }

    const parsedYear = year ? Number(year) : new Date().getFullYear();
    if (!Number.isInteger(parsedYear) || parsedYear < 1900 || parsedYear > 2100) {
      return res.status(400).json({ error: 'Please provide a valid year.' });
    }

    let storedCardImage = '';
    let storedCardPublicId = '';
    if (cardImage) {
      const uploaded = await uploadImageIfConfigured(cardImage, 'memories');
      storedCardImage = uploaded.url;
      storedCardPublicId = uploaded.publicId;
    }

    const memory = await BirthdayMemory.create({
      userId: req.user._id, // Always derive from authenticated session
      birthdayId: birthday._id,
      message: message.trim(),
      cardImage: storedCardImage,
      cardImagePublicId: storedCardPublicId,
      year: parsedYear,
    });

    const populated = await BirthdayMemory.findById(memory._id).populate(
      'birthdayId',
      'friendName relationship photo birthDay birthMonth'
    );

    return res.status(201).json({
      message: 'Memory saved successfully.',
      memory: populated,
    });
  } catch (err) {
    next(err);
  }
});

/**
 * DELETE /api/memories/:id
 */
router.delete('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid memory ID.' });
    }

    const deleted = await BirthdayMemory.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!deleted) {
      return res.status(404).json({ error: 'Memory not found.' });
    }

    if (deleted.cardImagePublicId) {
      await deleteCloudinaryImage(deleted.cardImagePublicId);
    }

    return res.json({ message: 'Memory deleted successfully.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
