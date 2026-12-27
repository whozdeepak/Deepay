'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Upload, X, Save, ArrowLeft, Loader2 } from 'lucide-react';
import { MONTHS, RELATIONSHIPS, COUNTRY_CODES } from '@/lib/constants';
import { getDaysInMonth, formatDisplayName } from '@/utils/birthday';
import { compressImageFile } from '@/utils/image';
import FriendAvatar from './FriendAvatar';
import Toast from './Toast';

const JUNK_NUMBERS = new Set([
  '0123456789',
  '1234567890',
  '9876543210',
  '123456789',
  '987654321',
  '12345678',
  '87654321',
  '1234567',
]);

function splitPhone(raw = '') {
  const cleaned = String(raw || '').trim().replace(/[\s\-()]/g, '');
  if (!cleaned) return { code: '+91', local: '' };
  const match = COUNTRY_CODES.find((c) => cleaned.startsWith(c.code));
  if (match) return { code: match.code, local: cleaned.slice(match.code.length) };
  return { code: '+91', local: cleaned.replace(/^\+/, '') };
}

function validateMobileLocal(code, localRaw) {
  const digits = String(localRaw || '').replace(/\D/g, '');
  if (!digits) return { valid: false, error: "Friend's WhatsApp number is required." };
  if (/^(\d)\1+$/.test(digits) || JUNK_NUMBERS.has(digits)) {
    return {
      valid: false,
      error: 'Please enter a real, valid WhatsApp number (repeated or sequential numbers are not allowed).',
    };
  }
  if (code === '+91') {
    if (digits.length !== 10) {
      return { valid: false, error: 'Indian WhatsApp number must be exactly 10 digits.' };
    }
    if (!/^[6-9]/.test(digits)) {
      return { valid: false, error: 'Indian mobile number must start with 6, 7, 8, or 9.' };
    }
  } else if (digits.length < 7 || digits.length > 12 || digits.startsWith('0')) {
    return { valid: false, error: 'Please enter a valid mobile number (7 to 12 digits).' };
  }
  return { valid: true, fullNumber: `${code}${digits}` };
}

export default function BirthdayForm({
  initialData = null,
  submitting = false,
  onSubmit,
  submitLabel = 'Save Birthday',
  onDeleteClick = null,
}) {
  const router = useRouter();
  const initialPhone = splitPhone(initialData?.friendWhatsapp);
  const [friendName, setFriendName] = useState(initialData?.friendName || '');
  const [countryCode, setCountryCode] = useState(initialPhone.code);
  const [phoneLocal, setPhoneLocal] = useState(initialPhone.local);
  const [birthMonth, setBirthMonth] = useState(initialData?.birthMonth || 1);
  const [birthDay, setBirthDay] = useState(initialData?.birthDay || 1);
  const [birthYear, setBirthYear] = useState(
    initialData?.birthYear ? String(initialData.birthYear) : ''
  );
  const [relationship, setRelationship] = useState(initialData?.relationship || 'Friend');
  const [personalNote, setPersonalNote] = useState(initialData?.personalNote || '');
  const [photo, setPhoto] = useState(initialData?.photo || '');
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [error, setError] = useState('');

  const parsedYearForDays = birthYear ? Number(birthYear) : 2024;
  const maxDays = getDaysInMonth(Number(birthMonth), parsedYearForDays || 2024);

  const handleMonthChange = (e) => {
    const m = Number(e.target.value);
    setBirthMonth(m);
    const limit = getDaysInMonth(m, parsedYearForDays || 2024);
    if (birthDay > limit) {
      setBirthDay(limit);
    }
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setUploadingPhoto(true);
    try {
      const dataUrl = await compressImageFile(file, { maxSize: 400, quality: 0.82 });
      setPhoto(dataUrl);
    } catch (err) {
      setError(err.message || 'Could not process image.');
    } finally {
      setUploadingPhoto(false);
      e.target.value = '';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!friendName.trim()) {
      setError("Friend's name is required.");
      return;
    }

    const phoneCheck = validateMobileLocal(countryCode, phoneLocal);
    if (!phoneCheck.valid) {
      setError(phoneCheck.error);
      return;
    }

    const currentYear = new Date().getFullYear();
    if (birthYear.trim()) {
      const y = Number(birthYear);
      if (!Number.isInteger(y) || y < 1900 || y > currentYear) {
        setError(`Birth year must be between 1900 and ${currentYear}.`);
        return;
      }
    }

    try {
      await onSubmit({
        friendName: formatDisplayName(friendName),
        friendWhatsapp: phoneCheck.fullNumber,
        birthDay: Number(birthDay),
        birthMonth: Number(birthMonth),
        birthYear: birthYear.trim() ? Number(birthYear) : null,
        relationship,
        personalNote: personalNote.trim(),
        photo,
      });
    } catch (err) {
      setError(err.message || 'Something went wrong while saving.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <Link
          href="/birthdays"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Birthdays
        </Link>
      </div>

      <Toast type="error" message={error} onClose={() => setError('')} />

      <div className="card space-y-5 p-5 sm:p-7">
        {/* Photo Upload */}
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <FriendAvatar name={friendName || '?'} photo={photo} size="xl" />
          <div className="space-y-2">
            <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
              Profile Photo <span className="font-normal text-slate-400">(optional)</span>
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <label className="btn-secondary cursor-pointer py-2 text-xs">
                {uploadingPhoto ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Upload className="h-3.5 w-3.5" />
                )}
                {uploadingPhoto ? 'Optimizing...' : photo ? 'Change Photo' : 'Upload Photo'}
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
              {photo && (
                <button
                  type="button"
                  onClick={() => setPhoto('')}
                  className="inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
                >
                  <X className="h-3.5 w-3.5" />
                  Remove
                </button>
              )}
            </div>
            <p className="text-xs text-slate-400">PNG, JPEG, or WebP — auto-resized for speed.</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="friendName" className="label-text">
              Friend&apos;s Name <span className="text-rose-500">*</span>
            </label>
            <input
              id="friendName"
              type="text"
              placeholder="e.g., Priya Sharma"
              value={friendName}
              onChange={(e) => setFriendName(e.target.value)}
              maxLength={100}
              className="input-field"
              required
            />
          </div>

          <div>
            <label htmlFor="birthMonth" className="label-text">
              Birth Month <span className="text-rose-500">*</span>
            </label>
            <select
              id="birthMonth"
              value={birthMonth}
              onChange={handleMonthChange}
              className="input-field"
            >
              {MONTHS.map((m, idx) => (
                <option key={m} value={idx + 1}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="birthDay" className="label-text">
                Day <span className="text-rose-500">*</span>
              </label>
              <select
                id="birthDay"
                value={birthDay}
                onChange={(e) => setBirthDay(Number(e.target.value))}
                className="input-field"
              >
                {Array.from({ length: maxDays }, (_, i) => i + 1).map((day) => (
                  <option key={day} value={day}>
                    {day}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="birthYear" className="label-text">
                Year <span className="font-normal text-slate-400">(opt.)</span>
              </label>
              <input
                id="birthYear"
                type="number"
                min={1900}
                max={new Date().getFullYear()}
                placeholder="1999"
                value={birthYear}
                onChange={(e) => setBirthYear(e.target.value)}
                className="input-field"
              />
            </div>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="relationship" className="label-text">
              Relationship <span className="text-rose-500">*</span>
            </label>
            <select
              id="relationship"
              value={relationship}
              onChange={(e) => setRelationship(e.target.value)}
              className="input-field"
            >
              {RELATIONSHIPS.map((rel) => (
                <option key={rel} value={rel}>
                  {rel}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="friendWhatsapp" className="label-text">
              WhatsApp Number <span className="text-rose-500">*</span>
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <select
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                aria-label="Country code"
                className="input-field w-full shrink-0 sm:w-[155px]"
              >
                {COUNTRY_CODES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>
              <input
                id="friendWhatsapp"
                type="tel"
                inputMode="numeric"
                maxLength={countryCode === '+91' ? 10 : 12}
                placeholder={countryCode === '+91' ? '9876543210 (10 digits)' : 'Mobile number'}
                value={phoneLocal}
                onChange={(e) => setPhoneLocal(e.target.value.replace(/\D/g, ''))}
                className="input-field flex-1"
                required
              />
            </div>
            <p className="mt-1 text-[11px] text-slate-400">
              {countryCode === '+91'
                ? 'Valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.'
                : 'Enter a valid mobile number (digits only).'}
            </p>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="personalNote" className="label-text">
              Personal Note <span className="font-normal text-slate-400">(optional)</span>
            </label>
            <textarea
              id="personalNote"
              rows={3}
              maxLength={500}
              placeholder="Gift ideas, favorite cake flavor, inside jokes..."
              value={personalNote}
              onChange={(e) => setPersonalNote(e.target.value)}
              className="input-field resize-none"
            />
            <p className="mt-1 text-right text-xs text-slate-400">{personalNote.length}/500</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col-reverse items-stretch justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          {onDeleteClick && (
            <button
              type="button"
              onClick={onDeleteClick}
              className="w-full rounded-xl px-4 py-2.5 text-sm font-medium text-rose-600 transition hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40 sm:w-auto"
            >
              Delete Birthday
            </button>
          )}
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => router.back()}
            className="btn-secondary flex-1 sm:flex-none"
          >
            Cancel
          </button>
          <button type="submit" disabled={submitting} className="btn-primary flex-1 sm:flex-none">
            {submitting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            {submitting ? 'Saving...' : submitLabel}
          </button>
        </div>
      </div>
    </form>
  );
}
