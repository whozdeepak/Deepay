import Link from 'next/link';
import { ArrowRight, BookOpen, Clock, Sparkles } from 'lucide-react';
import PublicPageShell from '@/components/PublicPageShell';
import { GUIDES } from '@/lib/guidesData';
import { BRAND_NAME } from '@/lib/constants';

export const metadata = {
  title: `Birthday & Celebration Guides — ${BRAND_NAME}`,
  description:
    'Read practical guides on heartfelt birthday wishes, milestone party planning, 9:16 WhatsApp story ideas, budget gifts, and preserving memories.',
};

export default function GuidesIndexPage() {
  return (
    <PublicPageShell>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1 text-xs font-bold text-[#ff6f00] dark:border-orange-500/30 dark:bg-orange-500/10">
            <BookOpen className="h-3.5 w-3.5" />
            {BRAND_NAME} Celebration Guides
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0b1e5b] dark:text-white sm:text-4xl">
            Ideas, Wishes &amp; Checklists for Every Birthday
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            Practical, ready-to-use guides to help you write memorable wishes, design standout 9:16
            stories, plan milestone birthdays, and keep your favorite moments organized.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="card card-hover group flex flex-col justify-between p-5 sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="rounded-full bg-orange-50 px-2.5 py-1 font-bold text-[#ff6f00] dark:bg-orange-500/15">
                    {guide.category}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-slate-400">
                    <Clock className="h-3.5 w-3.5" />
                    {guide.readingTime}
                  </span>
                </div>

                <h2 className="mt-4 text-lg font-extrabold leading-snug text-[#0b1e5b] transition group-hover:text-[#ff6f00] dark:text-white">
                  {guide.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {guide.description}
                </p>
              </div>

              <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#138808] dark:text-[#4ade80]">
                Read Guide
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-slate-200 bg-gradient-to-r from-orange-50/70 via-white to-emerald-50/70 p-6 dark:border-white/10 dark:from-[#0d1b45] dark:via-[#0b183d] dark:to-[#0c2135] sm:p-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ff6f00]">
                <Sparkles className="h-3.5 w-3.5" />
                Ready to Put These Ideas Into Action?
              </div>
              <h2 className="mt-1 text-xl font-extrabold text-[#0b1e5b] dark:text-white">
                Save Birthdays, Generate Wishes &amp; Design 9:16 Stories Free
              </h2>
            </div>
            <Link href="/login" className="btn-green shrink-0 text-xs sm:text-sm">
              Open {BRAND_NAME}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
}
