const mongoose = require('mongoose');

const birthdayMemorySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    birthdayId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Birthday',
      required: true,
      index: true,
    },
    message: {
      type: String,
      required: [true, 'Memory message is required'],
      trim: true,
      maxlength: [1000, 'Message cannot exceed 1000 characters'],
    },
    cardImage: {
      type: String,
      default: '',
    },
    cardImagePublicId: {
      type: String,
      default: '',
    },
    year: {
      type: Number,
      required: [true, 'Year is required'],
      min: [1900, 'Year must be valid'],
      max: [2100, 'Year must be valid'],
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    versionKey: false,
  }
);

birthdayMemorySchema.index({ userId: 1, year: -1, createdAt: -1 });
birthdayMemorySchema.index({ userId: 1, birthdayId: 1 });

module.exports = mongoose.model('BirthdayMemory', birthdayMemorySchema);
