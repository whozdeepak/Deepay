const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    googleId: {
      type: String,
      required: [true, 'Google ID is required'],
      unique: true,
      index: true,
    },
    profileImage: {
      type: String,
      default: '',
      trim: true,
    },
    whatsappNumber: {
      type: String,
      default: '',
      trim: true,
      validate: {
        validator: function (value) {
          if (!value) return true;
          return /^\+[1-9]\d{6,14}$/.test(value);
        },
        message: 'WhatsApp number must include country code in E.164 format (e.g., +919876543210).',
      },
    },
    isPhoneVerified: {
      type: Boolean,
      default: false,
    },
    phoneVerificationStatus: {
      type: String,
      enum: ['unregistered', 'pending_verification', 'verified'],
      default: 'unregistered',
    },
    timezone: {
      type: String,
      default: 'Asia/Kolkata',
      trim: true,
    },
    theme: {
      type: String,
      enum: ['light', 'dark'],
      default: 'light',
    },
    language: {
      type: String,
      default: 'en',
      trim: true,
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

module.exports = mongoose.model('User', userSchema);
