"use client";

import Link from "next/link";
import { GUIDES, type Guide } from "@/data/guides";
import { getProfession } from "@/data/professions";
import { localizeGuide } from "@/lib/guides-i18n";
import { sphereLabel } from "@/lib/i18n-data";
import { localizeProfession } from "@/lib/professions-i18n";
import { SphereArt } from "./art";
import { useI18n } from "./i18n";

export function GuidesListView() {
  const { lang, t } = useI18n();
  const guides = GUIDES.map((g) => localizeGuide(g, lang));

  return (
    <div className="space-y-8">
      <header className="max-w-3xl">
        <h1 className="text-2xl font-bold sm:text-3xl">{t.guides.pageTitle}</h1>
        <p className="mt-2 text-muted">{t.guides.pageIntro}</p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {guides.map((g) => (
          <Link
            key={g.slug}
            href={`/guides/${g.slug}`}
            className="group flex flex-col rounded-2xl border border-line bg-card p-5 transition hover:-translate-y-0.5 hover:border-accent hover:shadow-lg"
          >
            <div className="flex items-center justify-between gap-2 text-xs text-muted">
              <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-medium text-accent">{g.category}</span>
              <span>{t.guides.readTime(g.readMinutes)}</span>
            </div>
            <h2 className="mt-3 text-lg font-semibold leading-snug group-hover:text-accent">{g.title}</h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{g.excerpt}</p>
            <span className="mt-4 text-sm font-medium text-accent">{t.guides.readMore}</span>
          </Link>
        ))}
      </div>

      <section className="hero-gradient rounded-2xl p-6 text-white sm:p-8">
        <h2 className="text-xl font-bold">{t.guides.ctaTitle}</h2>
        <p className="mt-2 max-w-2xl text-sm text-white/90">{t.guides.ctaBody}</p>
        <Link
          href="/test"
          className="mt-4 inline-block rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-accent hover:bg-white/90"
        >
          {t.guides.ctaBtn}
        </Link>
      </section>
    </div>
  );
}

export function GuideArticleView({ guide: raw }: { guide: Guide }) {
  const { lang, t } = useI18n();
  const guide = localizeGuide(raw, lang);
  const related = guide.relatedSlugs
    .map((slug) => getProfession(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .map((p) => localizeProfession(p, lang));

  return (
    <article className="mx-auto max-w-3xl space-y-8">
      <Link href="/guides" className="text-sm text-muted hover:text-foreground">
        {t.guides.backAll}
      </Link>

      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
          <span className="rounded-full bg-accent-soft px-3 py-1 font-medium text-accent">{guide.category}</span>
          <span>{t.guides.readTime(guide.readMinutes)}</span>
        </div>
        <h1 className="text-2xl font-bold leading-tight sm:text-4xl">{guide.title}</h1>
        <p className="text-base leading-relaxed text-muted">{guide.excerpt}</p>
      </header>

      <div className="space-y-6 rounded-2xl border border-line bg-card p-5 sm:p-8">
        {guide.sections.map((sec) => (
          <section key={sec.heading} className="space-y-3">
            <h2 className="text-lg font-semibold sm:text-xl">{sec.heading}</h2>
            {sec.paragraphs.map((para) => (
              <p key={para} className="text-sm leading-relaxed text-foreground/90 sm:text-base">
                {para}
              </p>
            ))}
            {sec.bullets && sec.bullets.length > 0 && (
              <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-foreground/90 sm:text-base">
                {sec.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {related.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold">{t.guides.relatedProfessions}</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {related.map((p) => (
              <Link
                key={p.slug}
                href={`/professions/${p.slug}`}
                className="group flex items-center gap-3 overflow-hidden rounded-xl border border-line bg-card pr-3 transition hover:border-accent hover:shadow"
              >
                <SphereArt sphere={p.sphere} seed={p.slug} className="h-16 w-20 shrink-0" />
                <div className="min-w-0 py-2">
                  <div className="truncate text-sm font-semibold group-hover:text-accent">{p.name}</div>
                  <div className="truncate text-xs text-muted">{sphereLabel(p.sphere, lang)}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="hero-gradient rounded-2xl p-6 text-white">
        <h2 className="text-lg font-bold">{t.guides.ctaTitle}</h2>
        <p className="mt-1.5 text-sm text-white/90">{t.guides.ctaBody}</p>
        <Link
          href="/test"
          className="mt-4 inline-block rounded-xl bg-white px-4 py-2 text-sm font-semibold text-accent hover:bg-white/90"
        >
          {t.guides.ctaBtn}
        </Link>
      </section>
    </article>
  );
}
