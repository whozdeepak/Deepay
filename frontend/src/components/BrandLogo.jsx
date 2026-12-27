import Link from 'next/link';
import { BRAND_NAME } from '@/lib/constants';

export default function BrandLogo({
  href = '/',
  showTagline = false,
  size = 'md',
  darkText = false,
}) {
  const imgSize =
    size === 'sm'
      ? 'h-8 w-8 rounded-lg sm:h-9 sm:w-9 sm:rounded-xl'
      : size === 'lg'
        ? 'h-14 w-14 rounded-2xl'
        : 'h-10 w-10 rounded-xl';
  const textSize = size === 'sm' ? 'text-base sm:text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';

  const content = (
    <div className="flex items-center gap-2 sm:gap-2.5">
      <img
        src="/logo.jpg"
        alt={`${BRAND_NAME} logo`}
        className={`${imgSize} shrink-0 object-cover shadow-md ring-1 ring-slate-200/80 transition-transform duration-300 hover:rotate-3 hover:scale-105 dark:ring-white/20`}
      />
      <div className="leading-tight text-left">
        <span
          className={`${textSize} block font-extrabold tracking-tight ${
            darkText ? 'text-white' : 'text-[#0b1e5b] dark:text-white'
          }`}
        >
          {BRAND_NAME}
        </span>
        {showTagline && (
          <p
            className={`mt-0.5 whitespace-nowrap text-[7.5px] font-semibold leading-none tracking-tight sm:text-[11px] ${
              darkText ? 'text-slate-200' : 'text-[#0b1e5b]/80 dark:text-slate-300'
            }`}
          >
            Birthday <span className="text-[#ff6f00]">Never</span> Forget. just{' '}
            <span className={darkText ? 'text-[#4ade80]' : 'text-[#138808]'}>Always</span> Celebrate.
          </p>
        )}
      </div>
    </div>
  );

  if (!href) return content;
  return (
    <Link href={href} className="inline-flex items-center focus:outline-none">
      {content}
    </Link>
  );
}
