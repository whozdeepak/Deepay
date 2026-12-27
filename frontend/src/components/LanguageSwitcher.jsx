'use client';

import { useEffect, useRef, useState } from 'react';
import { Globe, Check, ChevronDown } from 'lucide-react';
import { LANGUAGES } from '@/lib/i18n';
import { useLanguage } from './LanguageProvider';

export default function LanguageSwitcher({ compact = false, align = 'right' }) {
  const { language, setLanguage, currentLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Select language"
        aria-expanded={open}
        className={`inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white text-xs font-semibold text-[#0b1e5b] transition hover:border-orange-300 dark:border-white/15 dark:bg-white/5 dark:text-white ${
          compact ? 'h-8 px-2.5' : 'h-9 px-3'
        }`}
      >
        <Globe className="h-3.5 w-3.5 shrink-0 text-[#ff6f00]" />
        <span className={compact ? 'text-[11px]' : 'hidden sm:inline'}>{currentLang.nativeName}</span>
        {!compact && <span className="sm:hidden">{currentLang.short}</span>}
        <ChevronDown className="h-3 w-3 opacity-60" />
      </button>

      {open && (
        <div
          className={`absolute top-full z-50 mt-2 max-h-80 w-52 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-1.5 shadow-2xl shadow-[#0b1e5b]/15 dark:border-white/15 dark:bg-[#0b183d] ${
            align === 'left' ? 'left-0' : 'right-0'
          }`}
        >
          <p className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Select Language (13)
          </p>
          {LANGUAGES.map((lang) => {
            const active = lang.code === language;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => {
                  setLanguage(lang.code);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs transition ${
                  active
                    ? 'bg-orange-50 font-bold text-[#ff6f00] dark:bg-orange-500/20 dark:text-orange-300'
                    : 'text-[#0b1e5b] hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-white/10'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span className="inline-flex h-5 w-6 items-center justify-center rounded bg-slate-100 text-[10px] font-bold text-slate-600 dark:bg-white/10 dark:text-slate-300">
                    {lang.short}
                  </span>
                  <span>
                    {lang.nativeName}{' '}
                    {lang.nativeName !== lang.name && (
                      <span className="text-[10px] opacity-60">({lang.name})</span>
                    )}
                  </span>
                </span>
                {active && <Check className="h-3.5 w-3.5 shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
