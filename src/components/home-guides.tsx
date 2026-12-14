"use client";

import Link from "next/link";
import { GUIDES } from "@/data/guides";
import { localizeGuide } from "@/lib/guides-i18n";
import { useI18n } from "./i18n";

export function HomeGuides() {
  const { lang, t } = useI18n();
  const featured = GUIDES.slice(0, 4).map((g) => localizeGuide(g, lang));

  return (
    <div className="space-y-8 pt-4">
      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-xl font-bold">{t.guides.homeSectionTitle}</h2>
          <Link href="/guides" className="text-sm font-medium text-accent hover:underline">
            {t.guides.homeAllLink}
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {featured.map((g) => (
            <Link
              key={g.slug}
              href={`/guides/${g.slug}`}
              className="group flex flex-col rounded-2xl border border-line bg-card p-5 transition hover:-translate-y-0.5 hover:border-accent hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-2 text-xs text-muted">
                <span className="font-medium text-accent">{g.category}</span>
                <span>{t.guides.readTime(g.readMinutes)}</span>
              </div>
              <h3 className="mt-2 font-semibold leading-snug group-hover:text-accent">{g.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{g.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-line bg-card p-5 sm:p-6">
        <h2 className="text-lg font-semibold">{t.guides.homeFaqTitle}</h2>
        <dl className="mt-4 space-y-4 text-sm">
          {t.guides.homeFaq.map((item) => (
            <div key={item.q}>
              <dt className="font-medium text-foreground">{item.q}</dt>
              <dd className="mt-1 leading-relaxed text-muted">{item.a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
