'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { SessionProvider, useSession } from 'next-auth/react';
import { apiFetch } from '@/lib/api';
import { useTheme } from './ThemeProvider';
import { LanguageProvider, useLanguage } from './LanguageProvider';

const AppUserContext = createContext({
  user: null,
  token: null,
  verificationProvider: null,
  loadingUser: true,
  refreshUser: async () => {},
  setUser: () => {},
});

function AppUserProvider({ children }) {
  const { data: session, status } = useSession();
  const { setTheme } = useTheme();
  const { setLanguage } = useLanguage();
  const [user, setUser] = useState(null);
  const [verificationProvider, setVerificationProvider] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);

  const token = session?.backendToken || null;

  const refreshUser = useCallback(async () => {
    if (!token) {
      setUser(null);
      setLoadingUser(false);
      return;
    }

    try {
      const data = await apiFetch('/api/user/me', { token });
      setUser(data.user);
      setVerificationProvider(data.verificationProvider || null);
      if (data.user?.theme === 'dark' || data.user?.theme === 'light') {
        const currentStored = localStorage.getItem('deepay_theme');
        if (!currentStored) {
          setTheme(data.user.theme);
        }
      }
      if (data.user?.language) {
        const storedLang = localStorage.getItem('deepay_lang');
        if (!storedLang) {
          setLanguage(data.user.language);
        }
      }
    } catch (err) {
      console.error('Failed to fetch user profile:', err.message);
      if (session?.user) {
        setUser(session.user);
      }
    } finally {
      setLoadingUser(false);
    }
  }, [token, session?.user, setTheme]);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {
        // Service worker registration optional on plain HTTP dev hosts
      });
    }
  }, []);

  useEffect(() => {
    if (status === 'loading') return;
    if (status === 'unauthenticated' || !token) {
      setUser(null);
      setLoadingUser(false);
      return;
    }
    refreshUser();
  }, [status, token, refreshUser]);

  return (
    <AppUserContext.Provider
      value={{
        user,
        token,
        verificationProvider,
        loadingUser: status === 'loading' || loadingUser,
        refreshUser,
        setUser,
      }}
    >
      {children}
    </AppUserContext.Provider>
  );
}

export function Providers({ children }) {
  return (
    <SessionProvider>
      <LanguageProvider>
        <AppUserProvider>{children}</AppUserProvider>
      </LanguageProvider>
    </SessionProvider>
  );
}

export function useAppUser() {
  return useContext(AppUserContext);
}
