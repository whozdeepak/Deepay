'use client';

import { getInitials } from '@/utils/birthday';

export default function FriendAvatar({ name, photo, size = 'md', className = '' }) {
  const sizes = {
    sm: 'h-9 w-9 text-xs',
    md: 'h-11 w-11 text-sm',
    lg: 'h-16 w-16 text-lg',
    xl: 'h-20 w-20 text-xl',
  };

  if (photo) {
    return (
      <img
        src={photo}
        alt={name || 'Profile photo'}
        loading="lazy"
        className={`${sizes[size]} shrink-0 rounded-full object-cover ring-2 ring-brand-100 dark:ring-brand-900/50 ${className}`}
      />
    );
  }

  return (
    <div
      className={`${sizes[size]} flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#ff6f00] via-[#0b1e5b] to-[#138808] font-bold text-white shadow-sm ${className}`}
      aria-label={name}
    >
      {getInitials(name)}
    </div>
  );
}
