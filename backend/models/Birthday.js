const mongoose = require('mongoose');

const RELATIONSHIPS = ['Friend', 'Family', 'Partner', 'Relative', 'Other'];
const DAYS_IN_MONTH = {
  1: 31,
  2: 29, // Allow leap day (Feb 29)
  3: 31,
  4: 30,
  5: 31,
  6: 30,
  7: 31,
  8: 31,
  9: 30,
  10: 31,
  11: 30,
  12: 31,
};

const birthdaySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    friendName: {
      type: String,
      required: [true, "Friend's name is required"],
      trim: true,
      maxlength: [100, "Friend's name cannot exceed 100 characters"],
    },
    friendWhatsapp: {
      type: String,
      required: [true, "Friend's WhatsApp number is required"],
      trim: true,
      validate: {
        validator: function (value) {
          return /^\+?[1-9]\d{6,14}$/.test(value);
        },
        message: 'Invalid WhatsApp number format. Include country code (e.g., +919876543210).',
      },
    },
    birthDay: {
      type: Number,
      required: [true, 'Birth day is required'],
      min: [1, 'Birth day must be between 1 and 31'],
      max: [31, 'Birth day must be between 1 and 31'],
    },
    birthMonth: {
      type: Number,
      required: [true, 'Birth month is required'],
      min: [1, 'Birth month must be between 1 and 12'],
      max: [12, 'Birth month must be between 1 and 12'],
    },
    birthYear: {
      type: Number,
      default: null,
      validate: {
        validator: function (value) {
          if (value === null || value === undefined) return true;
          const currentYear = new Date().getFullYear();
          return Number.isInteger(value) && value >= 1900 && value <= currentYear;
        },
        message: 'Birth year must be a valid year between 1900 and the current year.',
      },
    },
    photo: {
      type: String,
      default: '',
    },
    photoPublicId: {
      type: String,
      default: '',
    },
    relationship: {
      type: String,
      enum: RELATIONSHIPS,
      default: 'Friend',
      required: true,
    },
    personalNote: {
      type: String,
      default: '',
      trim: true,
      maxlength: [500, 'Personal note cannot exceed 500 characters'],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

birthdaySchema.pre('validate', function (next) {
  const maxDays = DAYS_IN_MONTH[this.birthMonth];
  if (maxDays && this.birthDay > maxDays) {
    this.invalidate('birthDay', `Invalid day ${this.birthDay} for month ${this.birthMonth}.`);
  }
  if (this.birthMonth === 2 && this.birthDay === 29 && this.birthYear) {
    const y = this.birthYear;
    const isLeap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
    if (!isLeap) {
      this.invalidate('birthDay', `February 29 does not exist in ${y}.`);
    }
  }
  next();
});

birthdaySchema.index({ userId: 1, birthMonth: 1, birthDay: 1 });
birthdaySchema.index({ userId: 1, relationship: 1 });
birthdaySchema.index({ userId: 1, createdAt: -1 });

const Birthday = mongoose.model('Birthday', birthdaySchema);
Birthday.RELATIONSHIPS = RELATIONSHIPS;

module.exports = Birthday;
