'use client';

import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext({
  theme: 'light',
  setTheme: () => {},
  toggleTheme: () => {},
});

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState('light');

  useEffect(() => {
    const stored = typeof window !== 'undefined' ? localStorage.getItem('deepay_theme') : null;
    const isDark = document.documentElement.classList.contains('dark');
    if (stored === 'dark' || stored === 'light') {
      setThemeState(stored);
      document.documentElement.classList.toggle('dark', stored === 'dark');
    } else {
      setThemeState(isDark ? 'dark' : 'light');
    }
  }, []);

  const setTheme = (next) => {
    const valid = next === 'dark' ? 'dark' : 'light';
    setThemeState(valid);
    if (typeof window !== 'undefined') {
      localStorage.setItem('deepay_theme', valid);
      document.documentElement.classList.toggle('dark', valid === 'dark');
    }
  };

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    return next;
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
