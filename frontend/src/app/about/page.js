import Link from 'next/link';
import { CalendarHeart, Camera, Sparkles, Users, ArrowRight, Shield } from 'lucide-react';
import PublicPageShell from '@/components/PublicPageShell';
import { BRAND_DOMAIN, BRAND_NAME, BRAND_TAGLINE } from '@/lib/constants';

export const metadata = {
  title: `About Us — ${BRAND_NAME}`,
  description: `Learn about ${BRAND_NAME} (${BRAND_DOMAIN}), our mission to help families and friends never miss a birthday, and the tools we build for thoughtful celebrations.`,
};

const PILLARS = [
  {
    icon: CalendarHeart,
    title: 'Never Miss a Date',
    desc: 'Live countdowns, monthly calendar views, and age milestones keep every important birthday visible well in advance.',
    tone: 'bg-orange-50 text-[#ff6f00] dark:bg-orange-500/15',
  },
  {
    icon: Sparkles,
    title: 'Heartfelt Wishes & Cards',
    desc: 'Create warm English and Hinglish birthday messages, downloadable greeting cards, and 9:16 social stories in seconds.',
    tone: 'bg-emerald-50 text-[#138808] dark:bg-emerald-500/15 dark:text-[#4ade80]',
  },
  {
    icon: Camera,
    title: 'Private Memory Keepsakes',
    desc: 'Store special birthday photos and notes in your private account instead of losing them inside 24-hour social feeds.',
    tone: 'bg-blue-50 text-[#0b1e5b] dark:bg-blue-500/15 dark:text-blue-300',
  },
  {
    icon: Shield,
    title: 'Built With Privacy First',
    desc: 'Your birthday list and photos stay private to your Google-authenticated workspace—never sold or shared publicly.',
    tone: 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200',
  },
];

export default function AboutPage() {
  return (
    <PublicPageShell>
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1 text-xs font-bold text-[#ff6f00] dark:border-orange-500/30 dark:bg-orange-500/10">
          <Users className="h-3.5 w-3.5" />
          About {BRAND_NAME}
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0b1e5b] dark:text-white sm:text-4xl">
          Making Every Celebration Thoughtful, Personal, and Unforgettable
        </h1>
        <p className="mt-3 text-base font-semibold text-[#ff6f00]">{BRAND_TAGLINE}</p>

        <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
          <p>
            <strong className="text-[#0b1e5b] dark:text-white">{BRAND_NAME}</strong> ({BRAND_DOMAIN})
            was created with a simple idea: remembering the people you love should never feel
            stressful or rushed. Between busy work schedules, family responsibilities, and crowded
            notification feeds, it is easy to realize at 11:45 PM that a close friend or relative’s
            birthday slipped past.
          </p>
          <p>
            Instead of sending a last-minute generic text, {BRAND_NAME} brings everything you need
            into one lightweight, mobile-friendly celebration workspace—smart birthday countdowns,
            multilingual wish generators, custom digital cards, 9:16 WhatsApp &amp; Instagram story
            templates, and private photo memories.
          </p>
          <p>
            Built in India for families, students, and friend groups everywhere, {BRAND_NAME} also
            publishes practical{' '}
            <Link href="/guides" className="font-semibold text-[#ff6f00] underline">
              Birthday &amp; Celebration Guides
            </Link>{' '}
            covering thoughtful wishes, milestone party checklists, and budget-friendly gifting
            ideas.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="card p-5 sm:p-6">
                <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${item.tone}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-lg font-extrabold text-[#0b1e5b] dark:text-white">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 rounded-3xl border border-slate-200 bg-gradient-to-r from-orange-50/70 via-white to-emerald-50/70 p-6 dark:border-white/10 dark:from-[#0d1b45] dark:via-[#0b183d] dark:to-[#0c2135] sm:p-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-extrabold text-[#0b1e5b] dark:text-white">
                Have questions or feedback for {BRAND_NAME}?
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Reach out to our team anytime—we love hearing how you celebrate with {BRAND_NAME}.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="btn-outline text-xs sm:text-sm">
                Contact Us
              </Link>
              <Link href="/login" className="btn-green text-xs sm:text-sm">
                Try {BRAND_NAME}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
}
