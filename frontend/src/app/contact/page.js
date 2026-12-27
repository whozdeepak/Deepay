import { Clock, Globe, Mail, MessageSquareHeart } from 'lucide-react';
import PublicPageShell from '@/components/PublicPageShell';
import ContactForm from '@/components/ContactForm';
import { BRAND_DOMAIN, BRAND_NAME } from '@/lib/constants';

export const metadata = {
  title: `Contact Us — ${BRAND_NAME}`,
  description: `Get in touch with the ${BRAND_NAME} team for support, feedback, privacy inquiries, or partnerships.`,
};

export default function ContactPage() {
  return (
    <PublicPageShell>
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-bold text-[#138808] dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-[#4ade80]">
          <MessageSquareHeart className="h-3.5 w-3.5" />
          Contact {BRAND_NAME}
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0b1e5b] dark:text-white sm:text-4xl">
          We Would Love to Hear From You
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
          Have a question about managing birthdays, privacy, or feature suggestions? Reach out
          using the form below or email us directly.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <div className="card p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-[#ff6f00] dark:bg-orange-500/15">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Support Email
                  </p>
                  <a
                    href={`mailto:hello@${BRAND_DOMAIN}`}
                    className="text-sm font-bold text-[#0b1e5b] hover:text-[#ff6f00] dark:text-white"
                  >
                    hello@{BRAND_DOMAIN}
                  </a>
                </div>
              </div>
            </div>

            <div className="card p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#138808] dark:bg-emerald-500/15 dark:text-[#4ade80]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Response Time
                  </p>
                  <p className="text-sm font-bold text-[#0b1e5b] dark:text-white">
                    Usually within 24–48 hours
                  </p>
                </div>
              </div>
            </div>

            <div className="card p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#0b1e5b] dark:bg-blue-500/15 dark:text-blue-300">
                  <Globe className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Website
                  </p>
                  <p className="text-sm font-bold text-[#0b1e5b] dark:text-white">{BRAND_DOMAIN}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
}
