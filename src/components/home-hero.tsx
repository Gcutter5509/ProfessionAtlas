"use client";

import Link from "next/link";
import { useI18n } from "./i18n";
import { Mascot } from "./mascot";

export function HomeHero() {
  const { t } = useI18n();
  return (
    <section className="hero-gradient flex flex-col overflow-hidden rounded-3xl px-6 pt-6 text-white sm:flex-row sm:items-end sm:gap-6 sm:px-12 sm:pt-12">
      <div className="min-w-0 flex-1 sm:pb-12">
        <h1 className="max-w-2xl text-2xl font-bold leading-tight sm:text-4xl">{t.home.heroTitle}</h1>
        <p className="mt-4 max-w-2xl text-white/85">{t.home.heroSubtitle}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link
            href="/test"
            className="rounded-xl bg-white px-5 py-3 text-center font-semibold text-accent hover:bg-white/90 sm:py-2.5"
          >
            {t.home.takeTest}
          </Link>
          <Link
            href="/events"
            className="rounded-xl border border-white/50 px-5 py-3 text-center font-semibold hover:bg-white/10 sm:py-2.5"
          >
            {t.home.careerDays}
          </Link>
        </div>
      </div>
      <Mascot variant="curious" className="mx-auto -mb-3 mt-4 w-44 shrink-0 sm:mx-0 sm:mt-0 sm:-mb-4 sm:w-64 lg:w-80" />
    </section>
  );
}
