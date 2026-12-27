'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { LANGUAGES, getTranslation } from '@/lib/i18n';

const LanguageContext = createContext({
  language: 'en',
  setLanguage: () => {},
  t: (key) => key,
  currentLang: LANGUAGES[0],
});

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState('en');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('deepay_lang');
      if (saved && LANGUAGES.some((l) => l.code === saved)) {
        setLanguageState(saved);
        const meta = LANGUAGES.find((l) => l.code === saved);
        document.documentElement.lang = saved;
        document.documentElement.dir = meta?.rtl ? 'rtl' : 'ltr';
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const setLanguage = useCallback((code) => {
    const valid = LANGUAGES.find((l) => l.code === code) || LANGUAGES[0];
    setLanguageState(valid.code);
    try {
      localStorage.setItem('deepay_lang', valid.code);
      document.documentElement.lang = valid.code;
      document.documentElement.dir = valid.rtl ? 'rtl' : 'ltr';
    } catch {
      // ignore storage errors
    }
  }, []);

  const t = useCallback((key) => getTranslation(language, key), [language]);
  const currentLang = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, currentLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
