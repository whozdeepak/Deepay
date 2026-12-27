'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Heart, ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';
import AppShell from '@/components/AppShell';
import BirthdayForm from '@/components/BirthdayForm';
import InstallAppModal from '@/components/InstallAppModal';
import { useAppUser } from '@/components/Providers';
import { usePwaInstall } from '@/hooks/usePwaInstall';
import { apiFetch } from '@/lib/api';
import { getFirstName } from '@/utils/birthday';

const DRAFT_STORAGE_KEY = 'deepay_pending_birthday';

export default function AddBirthdayPage() {
  const router = useRouter();
  const { token } = useAppUser();
  const { isInstalled } = usePwaInstall();

  const [submitting, setSubmitting] = useState(false);
  const [installModalOpen, setInstallModalOpen] = useState(false);
  const [savedFriendName, setSavedFriendName] = useState('');

  // Guest emotional sign-in modal + smooth redirect countdown
  const [guestPromptOpen, setGuestPromptOpen] = useState(false);
  const [guestFriendFirst, setGuestFriendFirst] = useState('');
  const [redirectSeconds, setRedirectSeconds] = useState(10);

  useEffect(() => {
    if (!guestPromptOpen) return;
    if (redirectSeconds <= 0) {
      router.push('/login');
      return;
    }
    const timer = setTimeout(() => {
      setRedirectSeconds((s) => s - 1);
    }, 1000);
    return () => clearTimeout(timer);
  }, [guestPromptOpen, redirectSeconds, router]);

  const handleAdd = async (payload) => {
    if (!token) {
      // Save text draft briefly so guest doesn't lose what they typed
      try {
        const draft = { ...payload, photo: payload.photo?.length < 200000 ? payload.photo : '' };
        sessionStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
      } catch {
        // ignore storage quota errors
      }
      setGuestFriendFirst(getFirstName(payload.friendName) || 'Apne Dost');
      setRedirectSeconds(10);
      setGuestPromptOpen(true);
      return;
    }

    setSubmitting(true);
    try {
      await apiFetch('/api/birthdays', {
        token,
        method: 'POST',
        body: payload,
      });

      try {
        sessionStorage.removeItem(DRAFT_STORAGE_KEY);
      } catch {
        // ignore
      }

      if (isInstalled) {
        router.push('/birthdays');
      } else {
        setSavedFriendName(getFirstName(payload.friendName));
        setInstallModalOpen(true);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-2xl">
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-[#0b1e5b] dark:text-white">
            Add Birthday
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Save a loved one&apos;s special day so you can celebrate right on time.
          </p>
        </div>

        <BirthdayForm
          submitting={submitting}
          onSubmit={handleAdd}
          submitLabel="Add Birthday"
        />
      </div>

      {/* Emotional Guest Sign-In Modal before redirecting to /login */}
      {guestPromptOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="guest-signin-title"
        >
          <div className="animate-fade-up card relative w-full max-w-md overflow-hidden bg-white shadow-2xl shadow-[#0b1e5b]/30 dark:bg-[#0b183d]">
            <div className="brand-ribbon h-1.5 w-full" />
            <div className="p-6 text-center sm:p-7">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-100 to-rose-100 text-[#ff6f00] shadow-sm dark:from-orange-500/20 dark:to-rose-500/20">
                <Heart className="h-7 w-7 fill-[#ff6f00] text-[#ff6f00]" />
              </div>

              <span className="mt-4 inline-flex items-center gap-1 rounded-full bg-orange-50 px-3 py-1 text-[11px] font-bold text-[#c2410c] dark:bg-orange-500/15 dark:text-orange-300">
                <Sparkles className="h-3.5 w-3.5" />
                Bas Ek Chhota Sa Kadam Aur
              </span>

              <h2
                id="guest-signin-title"
                className="mt-3 text-xl font-extrabold leading-snug text-[#0b1e5b] dark:text-white"
              >
                Apno ko birthday kabhi bhool na paao, isliye login zaroori hai ❤️
              </h2>

              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
                Aapne <strong className="text-[#ff6f00]">{guestFriendFirst}</strong> ka birthday
                detail bhar diya hai! Login karne par hi ye birthday aapke private account me
                surakshit save ho payega...
              </p>

              <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] font-medium text-[#138808] dark:text-[#4ade80]">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                <span>100% Private · Sirf aapke account me save hoga</span>
              </div>

              <button
                type="button"
                onClick={() => router.push('/login')}
                className="btn-primary mt-5 w-full py-3 text-sm"
              >
                Login &amp; Save Birthday ({redirectSeconds}s)
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setGuestPromptOpen(false)}
                className="btn-secondary mt-2.5 w-full py-2.5 text-xs"
              >
                Edit Details
              </button>
            </div>
          </div>
        </div>
      )}

      <InstallAppModal
        open={installModalOpen}
        friendName={savedFriendName}
        onClose={() => {
          setInstallModalOpen(false);
          router.push('/birthdays');
        }}
      />
    </AppShell>
  );
}
