import Link from 'next/link';
import { FileText } from 'lucide-react';
import PublicPageShell from '@/components/PublicPageShell';
import { BRAND_DOMAIN, BRAND_NAME } from '@/lib/constants';

export const metadata = {
  title: `Terms & Conditions — ${BRAND_NAME}`,
  description: `Terms of Service and acceptable use guidelines for ${BRAND_NAME} (${BRAND_DOMAIN}).`,
};

export default function TermsPage() {
  return (
    <PublicPageShell>
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1 text-xs font-bold text-[#ff6f00] dark:border-orange-500/30 dark:bg-orange-500/10">
          <FileText className="h-3.5 w-3.5" />
          Terms &amp; Conditions
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0b1e5b] dark:text-white sm:text-4xl">
          Terms &amp; Conditions
        </h1>
        <p className="mt-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
          Last updated: December 22, 2026 · {BRAND_NAME} ({BRAND_DOMAIN})
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
          <section className="space-y-2">
            <h2 className="text-xl font-extrabold text-[#0b1e5b] dark:text-white">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using {BRAND_NAME} ({BRAND_DOMAIN}), you agree to be bound by these
              Terms &amp; Conditions and our{' '}
              <Link href="/privacy-policy" className="font-semibold text-[#ff6f00] underline">
                Privacy Policy
              </Link>
              . If you do not agree with any part of these terms, please discontinue using the
              service.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-extrabold text-[#0b1e5b] dark:text-white">
              2. Acceptable Use
            </h2>
            <p>
              {BRAND_NAME} is designed for personal birthday tracking, wish creation, greeting card
              design, and private celebration memory storage. You agree not to:
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Upload illegal, abusive, infringing, or harmful content or images.</li>
              <li>Use the platform for automated spam, bulk unsolicited messaging, or scraping.</li>
              <li>Attempt to bypass authentication or access another user’s private records.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-extrabold text-[#0b1e5b] dark:text-white">
              3. User Content &amp; Ownership
            </h2>
            <p>
              You retain full ownership of the photos, birthday notes, and custom memories you upload
              to {BRAND_NAME}. By uploading media, you grant {BRAND_NAME} permission solely to
              store, optimize, and display that media back to you inside your private workspace.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-extrabold text-[#0b1e5b] dark:text-white">
              4. Service Availability &amp; Disclaimer
            </h2>
            <p>
              {BRAND_NAME} is provided on an &ldquo;as-is&rdquo; and &ldquo;as-available&rdquo;
              basis. While we strive for high reliability, we do not guarantee uninterrupted
              availability or that reminders/notifications will be delivered in every browser or
              device condition.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-extrabold text-[#0b1e5b] dark:text-white">
              5. Contact Information
            </h2>
            <p>
              Questions regarding these Terms &amp; Conditions can be sent to{' '}
              <a
                href={`mailto:hello@${BRAND_DOMAIN}`}
                className="font-semibold text-[#ff6f00] underline"
              >
                hello@{BRAND_DOMAIN}
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </PublicPageShell>
  );
}
