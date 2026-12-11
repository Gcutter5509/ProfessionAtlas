"use client";

import Link from "next/link";
import { useI18n } from "@/components/i18n";

export function PrivacyView() {
  const { t } = useI18n();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold sm:text-3xl">{t.privacy.title}</h1>
        <p className="mt-2 text-sm text-muted">{t.privacy.intro}</p>
      </header>

      <section className="space-y-3 rounded-2xl border border-line bg-card p-5 text-sm text-muted sm:p-6">
        <h2 className="text-base font-semibold text-foreground">{t.privacy.s1Title}</h2>
        <p>{t.privacy.s1Body}</p>
      </section>

      <section className="space-y-3 rounded-2xl border border-line bg-card p-5 text-sm text-muted sm:p-6">
        <h2 className="text-base font-semibold text-foreground">{t.privacy.s2Title}</h2>
        <p>{t.privacy.s2P1}</p>
        <p>
          {t.privacy.s2P2Before}{" "}
          <a
            href="https://adssettings.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline hover:opacity-80"
          >
            {t.privacy.s2GoogleSettings}
          </a>
          {t.privacy.s2P2Mid}{" "}
          <a
            href="https://policies.google.com/technologies/ads"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline hover:opacity-80"
          >
            {t.privacy.s2GooglePolicy}
          </a>
          .
        </p>
      </section>

      <section className="space-y-3 rounded-2xl border border-line bg-card p-5 text-sm text-muted sm:p-6">
        <h2 className="text-base font-semibold text-foreground">{t.privacy.s3Title}</h2>
        <p>{t.privacy.s3Body}</p>
      </section>

      <section className="space-y-3 rounded-2xl border border-line bg-card p-5 text-sm text-muted sm:p-6">
        <h2 className="text-base font-semibold text-foreground">{t.privacy.s4Title}</h2>
        <p>
          {t.privacy.s4Before}{" "}
          <a
            href="https://t.me/dvmb_luck"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline hover:opacity-80"
          >
            @dvmb_luck
          </a>{" "}
          {t.privacy.s4OrPage}{" "}
          <Link href="/about" className="text-accent underline hover:opacity-80">
            {t.privacy.s4AboutLink}
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
