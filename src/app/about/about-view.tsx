"use client";

import Link from "next/link";
import { useI18n } from "@/components/i18n";
import { PROFESSIONS } from "@/data/professions";

export function AboutView() {
  const { t } = useI18n();

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <header>
        <h1 className="text-2xl font-bold sm:text-3xl">{t.about.title}</h1>
        <p className="mt-3 text-muted">{t.about.intro}</p>
      </header>

      <section className="space-y-3 rounded-2xl border border-line bg-card p-5 sm:p-6">
        <h2 className="text-lg font-semibold">{t.about.whatTitle}</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm text-muted">
          <li>
            <b className="text-foreground">{t.about.whatCatalogLead(PROFESSIONS.length)}</b> {t.about.whatCatalogBody}
          </li>
          <li>
            <b className="text-foreground">{t.about.whatMarketLead}</b> {t.about.whatMarketBody}
          </li>
          <li>
            <b className="text-foreground">{t.about.whatTestLead}</b> {t.about.whatTestBody}
          </li>
          <li>
            <b className="text-foreground">{t.about.whatEventsLead}</b> {t.about.whatEventsBody}
          </li>
        </ul>
      </section>

      <section className="space-y-3 rounded-2xl border border-line bg-card p-5 sm:p-6">
        <h2 className="text-lg font-semibold">{t.about.dataTitle}</h2>
        <p className="text-sm text-muted">{t.about.dataP1}</p>
        <p className="text-sm text-muted">{t.about.dataP2}</p>
      </section>

      <section id="contacts" className="space-y-3 rounded-2xl border border-line bg-card p-5 sm:p-6">
        <h2 className="text-lg font-semibold">{t.about.contactsTitle}</h2>
        <p className="text-sm text-muted">{t.about.contactsBody}</p>
        <div className="pt-1">
          <a
            href="https://t.me/dvmb_luck"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Telegram: @dvmb_luck
          </a>
        </div>
      </section>

      <div className="flex flex-wrap gap-4 text-sm text-muted">
        <Link href="/" className="hover:text-foreground">
          {t.about.backCatalog}
        </Link>
        <Link href="/privacy" className="hover:text-foreground">
          {t.about.privacyLink}
        </Link>
      </div>
    </div>
  );
}
