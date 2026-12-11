"use client";

import Link from "next/link";
import { useI18n } from "@/components/i18n";
import { PROFESSIONS } from "@/data/professions";
import { localizedEvents } from "@/lib/i18n-data";
import { localizeProfession } from "@/lib/professions-i18n";

export function EventsView() {
  const { lang, t } = useI18n();
  const events = localizedEvents(lang);

  return (
    <div className="space-y-8">
      <header className="max-w-3xl">
        <h1 className="text-2xl font-bold sm:text-3xl">{t.events.title}</h1>
        <p className="mt-2 text-muted">{t.events.intro}</p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {events.map((e) => (
          <article key={e.title} className="flex flex-col rounded-2xl border border-line bg-card p-4 sm:p-5">
            <div className="flex flex-col-reverse items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
              <h2 className="text-lg font-semibold">{e.title}</h2>
              <span className="shrink-0 rounded-full bg-accent-soft px-3 py-1 text-xs font-medium">{e.when}</span>
            </div>
            <p className="mt-2 text-sm text-muted">{e.about}</p>
            <h3 className="mt-4 text-sm font-medium">{t.events.whatYouSee}</h3>
            <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm">
              {e.see.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <h3 className="mt-4 text-sm font-medium">{t.events.howToJoin}</h3>
            <p className="mt-1 text-sm">{e.how}</p>
            {e.professions.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2 pt-1">
                {e.professions.map((slug) => {
                  const raw = PROFESSIONS.find((x) => x.slug === slug);
                  if (!raw) return null;
                  const p = localizeProfession(raw, lang);
                  return (
                    <Link
                      key={slug}
                      href={`/professions/${slug}`}
                      className="rounded-full border border-line px-3 py-1 text-xs hover:border-accent"
                    >
                      {p.name}
                    </Link>
                  );
                })}
              </div>
            )}
          </article>
        ))}
      </div>

      <section className="rounded-2xl border border-dashed border-line bg-card p-5 text-sm text-muted">
        <b className="text-foreground">{t.events.organizersTitle}</b> {t.events.organizersBody}{" "}
        <Link href="/about#contacts" className="text-accent underline hover:opacity-80">
          {t.events.writeUs}
        </Link>
        .
      </section>
    </div>
  );
}
