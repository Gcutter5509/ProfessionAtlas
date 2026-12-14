"use client";

import Link from "next/link";
import type { Profession } from "@/data/professions";
import { formatStudyI18n, sphereLabel, traitLabel } from "@/lib/i18n-data";
import { localizeProfession } from "@/lib/professions-i18n";
import { AdBanner } from "./ad-slot";
import { accentVars, SPHERE_THEME, SphereArt } from "./art";
import { CityStats } from "./city-stats";
import { useI18n } from "./i18n";
import { CareerPath, FitCheck, ProfessionTabs } from "./profession-interactive";
import { UniversityFinder } from "./university-finder";

export function ProfessionView({ p: raw, similar: rawSimilar }: { p: Profession; similar: Profession[] }) {
  const { lang, t } = useI18n();
  const p = localizeProfession(raw, lang);
  const similar = rawSimilar.map((o) => localizeProfession(o, lang));
  const sp = sphereLabel(p.sphere, lang);
  const studyYears = formatStudyI18n(p.study.years, lang);

  return (
    <div className="sphere-accent space-y-6" style={accentVars(SPHERE_THEME[p.sphere])}>
      <Link href="/" className="text-sm text-muted hover:text-foreground">
        {t.profession.backAll}
      </Link>

      <header className="relative overflow-hidden rounded-3xl text-white">
        <SphereArt sphere={p.sphere} seed={p.slug} bare className="absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/15 to-transparent" />
        <div className="relative grid gap-4 p-5 sm:grid-cols-[1fr_14rem] sm:p-8">
          <div>
            <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium backdrop-blur">{sp}</span>
            <h1 className="mt-3 text-2xl font-bold drop-shadow sm:text-4xl">{p.name}</h1>
            <p className="mt-2 max-w-2xl text-base text-white/90 sm:text-lg">{p.short}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.traits.map((tr) => {
                const info = traitLabel(tr, lang);
                return (
                  <span key={tr} className="rounded-full bg-white/20 px-3 py-1 text-sm backdrop-blur" title={info.about}>
                    {info.name}
                  </span>
                );
              })}
            </div>
          </div>
          <SphereArt
            sphere={p.sphere}
            seed={`${p.slug}-hero`}
            className="art-float-always order-first h-28 self-center rounded-2xl shadow-2xl ring-4 ring-white/30 sm:order-none sm:h-36"
          />
        </div>
      </header>

      <blockquote className="reveal rounded-2xl border-l-4 border-accent bg-card p-4 sm:p-5">
        <div className="text-sm text-muted">{t.profession.benefitTitle}</div>
        <p className="mt-1 font-medium">{p.benefit}</p>
      </blockquote>

      <CareerPath p={p} />

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="min-w-0 space-y-6">
          <ProfessionTabs p={p} />
          <FitCheck p={p} />
          <UniversityFinder p={p} />
        </div>
        <CityStats p={p} />
      </div>

      {/* Полный видимый текстовый справочник и FAQ — всегда в HTML для читателей и поисковых систем */}
      <section className="reveal rounded-2xl border border-line bg-card p-5 sm:p-6">
        <h2 className="text-lg font-semibold">{t.profession.overviewTitle}</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {t.profession.overviewLead(p.name, sp, p.short, p.benefit)}
        </p>

        <div className="mt-5 grid gap-5 md:grid-cols-3">
          <div>
            <h3 className="text-sm font-semibold">{t.profession.tabTasks}</h3>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-muted">
              {p.tasks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold">{t.profession.tabSkills}</h3>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-muted">
              {p.skills.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold">{t.profession.tabWork}</h3>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-muted">
              {p.workplaces.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 border-t border-line pt-5">
          <h3 className="text-base font-semibold">{t.profession.faqTitle}</h3>
          <dl className="mt-3 space-y-3 text-sm">
            <div>
              <dt className="font-medium text-foreground">{t.profession.faqStudyQ(p.name)}</dt>
              <dd className="mt-0.5 text-muted">{t.profession.faqStudyA(p.study.path, studyYears)}</dd>
            </div>
            <div>
              <dt className="font-medium text-foreground">{t.profession.faqEntQ(p.name)}</dt>
              <dd className="mt-0.5 text-muted">{t.profession.faqEntA(p.ent)}</dd>
            </div>
            <div>
              <dt className="font-medium text-foreground">{t.profession.faqWorkQ(p.name)}</dt>
              <dd className="mt-0.5 text-muted">
                {t.profession.faqWorkA(p.workplaces.join(", "), p.skills.join(", "))}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <AdBanner id="profession-middle" />

      {similar.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold">{t.profession.similarTitle}</h2>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {similar.map((o) => (
              <Link
                key={o.slug}
                href={`/professions/${o.slug}`}
                className="reveal group overflow-hidden rounded-xl border border-line bg-card transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <SphereArt sphere={o.sphere} seed={o.slug} className="h-16" />
                <div className="p-2.5 text-sm font-medium leading-snug group-hover:text-accent">{o.name}</div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
