'use client';

import { useCallback, useEffect, useState } from 'react';

export function usePwaInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIos, setIsIos] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const checkStandalone = () =>
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;

    const wasInstalledBefore = (() => {
      try {
        return localStorage.getItem('deepay_pwa_installed') === '1';
      } catch {
        return false;
      }
    })();

    setIsInstalled(checkStandalone() || wasInstalledBefore);

    const ua = window.navigator.userAgent.toLowerCase();
    setIsIos(/iphone|ipad|ipod/.test(ua) && !window.MSStream);

    const handleBeforeInstall = (e) => {
      e.preventDefault();
      // If browser explicitly offers install again, the app is currently not installed in this browser
      setDeferredPrompt(e);
      if (!checkStandalone()) {
        try {
          localStorage.removeItem('deepay_pwa_installed');
        } catch {
          // ignore
        }
        setIsInstalled(false);
      }
    };

    const handleAppInstalled = () => {
      try {
        localStorage.setItem('deepay_pwa_installed', '1');
      } catch {
        // ignore
      }
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const promptInstall = useCallback(async () => {
    if (!deferredPrompt) return { outcome: 'unavailable' };
    deferredPrompt.prompt();
    const result = await deferredPrompt.userChoice;
    if (result?.outcome === 'accepted') {
      try {
        localStorage.setItem('deepay_pwa_installed', '1');
      } catch {
        // ignore
      }
      setIsInstalled(true);
    }
    setDeferredPrompt(null);
    return result;
  }, [deferredPrompt]);

  return {
    canPromptNative: Boolean(deferredPrompt),
    isInstalled,
    isIos,
    promptInstall,
  };
}
