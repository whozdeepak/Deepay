import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Clock } from 'lucide-react';
import PublicPageShell from '@/components/PublicPageShell';
import { GUIDES, getGuideBySlug } from '@/lib/guidesData';
import { BRAND_NAME } from '@/lib/constants';

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }) {
  const guide = getGuideBySlug(params.slug);
  if (!guide) {
    return { title: `Guide Not Found — ${BRAND_NAME}` };
  }
  return {
    title: `${guide.title} — ${BRAND_NAME}`,
    description: guide.description,
  };
}

export default function GuideDetailPage({ params }) {
  const guide = getGuideBySlug(params.slug);
  if (!guide) notFound();

  const related = GUIDES.filter((item) => item.slug !== guide.slug).slice(0, 3);

  return (
    <PublicPageShell>
      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <Link
          href="/guides"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0b1e5b] transition hover:text-[#ff6f00] dark:text-slate-300"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to All Guides
        </Link>

        <div className="mt-5 flex flex-wrap items-center gap-3 text-xs">
          <span className="rounded-full bg-orange-50 px-3 py-1 font-bold text-[#ff6f00] dark:bg-orange-500/15">
            {guide.category}
          </span>
          <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
            <Clock className="h-3.5 w-3.5" />
            {guide.readingTime}
          </span>
          <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
            <Calendar className="h-3.5 w-3.5" />
            {guide.publishedAt}
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#0b1e5b] dark:text-white sm:text-4xl">
          {guide.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {guide.description}
        </p>

        {guide.highlights?.length > 0 && (
          <div className="mt-7 rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-5 dark:border-emerald-500/20 dark:bg-emerald-500/10">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#138808] dark:text-[#4ade80]">
              What You Will Learn
            </p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {guide.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm font-medium text-[#0b1e5b] dark:text-slate-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#138808] dark:text-[#4ade80]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-9 space-y-8">
          {guide.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="text-xl font-extrabold text-[#0b1e5b] dark:text-white sm:text-2xl">
                {section.heading}
              </h2>
              {section.paragraphs?.map((p, idx) => (
                <p
                  key={idx}
                  className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base"
                >
                  {p}
                </p>
              ))}
              {section.bullets?.length > 0 && (
                <ul className="space-y-2 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-white/10 dark:bg-white/5 sm:p-5">
                  {section.bullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200"
                    >
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#ff6f00]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-10 rounded-3xl border border-orange-200/80 bg-gradient-to-r from-orange-50 via-white to-emerald-50 p-6 dark:border-white/10 dark:from-[#0d1b45] dark:via-[#0b183d] dark:to-[#0c2135] sm:p-7">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-extrabold text-[#0b1e5b] dark:text-white">
                Try {BRAND_NAME}’s Free Wish &amp; Story Tools
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Create personalized birthday cards, 9:16 stories, and countdowns in seconds.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link href="/wishes" className="btn-primary text-xs sm:text-sm">
                Wish Generator
              </Link>
              <Link href="/story-maker" className="btn-green text-xs sm:text-sm">
                Story Maker
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Related Guides */}
        <div className="mt-12 border-t border-slate-200/80 pt-8 dark:border-white/10">
          <h3 className="text-lg font-extrabold text-[#0b1e5b] dark:text-white">
            More Celebration Guides
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/guides/${item.slug}`}
                className="card card-hover p-4"
              >
                <span className="text-[11px] font-bold text-[#ff6f00]">{item.category}</span>
                <p className="mt-1.5 text-sm font-bold leading-snug text-[#0b1e5b] dark:text-white">
                  {item.title}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </PublicPageShell>
  );
}
