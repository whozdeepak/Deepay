import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import PublicPageShell from '@/components/PublicPageShell';
import { BRAND_DOMAIN, BRAND_NAME } from '@/lib/constants';

export const metadata = {
  title: `Privacy Policy — ${BRAND_NAME}`,
  description: `Privacy Policy for ${BRAND_NAME} (${BRAND_DOMAIN}), covering account data, birthday entries, cookies, and Google AdSense advertising disclosures.`,
};

export default function PrivacyPolicyPage() {
  return (
    <PublicPageShell>
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold text-[#0b1e5b] dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300">
          <ShieldCheck className="h-3.5 w-3.5" />
          Privacy Policy
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0b1e5b] dark:text-white sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
          Last updated: December 22, 2026 · {BRAND_NAME} ({BRAND_DOMAIN})
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
          <section className="space-y-2">
            <h2 className="text-xl font-extrabold text-[#0b1e5b] dark:text-white">
              1. Information We Collect
            </h2>
            <p>
              When you browse public pages or sign in to {BRAND_NAME}, we collect only the
              information needed to provide your private birthday management workspace:
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong>Account Information:</strong> Name, email address, and profile avatar
                provided via Google Sign-In, along with your preferred language and WhatsApp contact
                number if you choose to enter it.
              </li>
              <li>
                <strong>Birthday &amp; Memory Data:</strong> Names, birth dates, relationship
                labels, optional WhatsApp numbers, notes, and celebration photos you voluntarily add
                to your private account.
              </li>
              <li>
                <strong>Technical Preferences:</strong> Local browser preferences such as theme
                mode (light/dark), selected language, and PWA install status stored in{' '}
                <code>localStorage</code>.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-extrabold text-[#0b1e5b] dark:text-white">
              2. How We Use &amp; Store Your Information
            </h2>
            <p>
              We use your data strictly to display your birthday countdowns, generate personalized
              wishes/cards, and store your private memories. Uploaded photos are securely stored
              using cloud media storage (Cloudinary) or encrypted database records and are only
              accessible to your authenticated account. We do not sell, rent, or trade your
              personal birthday lists or phone numbers to third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-extrabold text-[#0b1e5b] dark:text-white">
              3. Cookies, Google AdSense &amp; Third-Party Advertising
            </h2>
            <p>
              {BRAND_NAME} uses essential cookies for authentication sessions and user preferences.
              In addition, we may display advertisements served by <strong>Google AdSense</strong>{' '}
              and other third-party advertising partners on public pages:
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                Third-party vendors, including Google, use cookies (such as the DoubleClick DART
                cookie) to serve ads based on a user’s prior visits to this website or other
                websites on the internet.
              </li>
              <li>
                Google’s use of advertising cookies enables it and its partners to serve ads to our
                users based on their visit to {BRAND_DOMAIN} and/or other sites on the internet.
              </li>
              <li>
                Users may opt out of personalized advertising by visiting{' '}
                <a
                  href="https://www.google.com/settings/ads"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#ff6f00] underline"
                >
                  Google Ads Settings
                </a>{' '}
                or by visiting{' '}
                <a
                  href="https://www.aboutads.info/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#ff6f00] underline"
                >
                  aboutads.info
                </a>
                .
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-extrabold text-[#0b1e5b] dark:text-white">
              4. Data Deletion &amp; User Rights
            </h2>
            <p>
              You can edit or delete any birthday entry or memory photo directly inside your{' '}
              {BRAND_NAME} dashboard at any time. If you wish to request complete deletion of your
              account and associated data, please contact us at{' '}
              <a
                href={`mailto:hello@${BRAND_DOMAIN}`}
                className="font-semibold text-[#ff6f00] underline"
              >
                hello@{BRAND_DOMAIN}
              </a>{' '}
              or via our{' '}
              <Link href="/contact" className="font-semibold text-[#ff6f00] underline">
                Contact Page
              </Link>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-extrabold text-[#0b1e5b] dark:text-white">
              5. Policy Updates
            </h2>
            <p>
              We may update this Privacy Policy periodically as we add new features or comply with
              regulatory requirements. Any changes will be posted on this page with an updated
              revision date.
            </p>
          </section>
        </div>
      </article>
    </PublicPageShell>
  );
}
