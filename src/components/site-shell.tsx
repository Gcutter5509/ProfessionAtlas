"use client";

import Link from "next/link";
import { AdBanner, AdRails } from "./ad-slot";
import { CitySelect } from "./city-select";
import { HeaderControls } from "./header-controls";
import { useI18n } from "./i18n";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const { t } = useI18n();

  return (
    <>
      <header className="z-20 border-b border-line bg-card/90 backdrop-blur sm:sticky sm:top-0">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2.5 sm:py-3">
          <Link href="/" className="whitespace-nowrap text-base font-bold tracking-tight sm:text-lg">
            {t.brand}
          </Link>
          <div className="ml-auto flex flex-wrap items-center justify-end gap-2 sm:order-last">
            <CitySelect />
            <HeaderControls />
          </div>
          <nav className="no-scrollbar -mx-4 flex w-full gap-1 overflow-x-auto px-3 text-sm text-muted sm:mx-0 sm:w-auto sm:gap-4 sm:overflow-visible sm:px-0">
            <Link href="/" className="whitespace-nowrap rounded-lg px-2 py-1.5 hover:text-foreground sm:px-0 sm:py-0">
              {t.nav.catalog}
            </Link>
            <Link href="/test" className="whitespace-nowrap rounded-lg px-2 py-1.5 hover:text-foreground sm:px-0 sm:py-0">
              {t.nav.test}
            </Link>
            <Link href="/events" className="whitespace-nowrap rounded-lg px-2 py-1.5 hover:text-foreground sm:px-0 sm:py-0">
              {t.nav.events}
            </Link>
            <Link href="/about" className="whitespace-nowrap rounded-lg px-2 py-1.5 hover:text-foreground sm:px-0 sm:py-0">
              {t.nav.about}
            </Link>
          </nav>
        </div>
      </header>
      <AdRails />
      <main className="mx-auto w-full min-w-0 max-w-6xl flex-1 px-4 py-6 sm:py-8">{children}</main>
      <div className="px-4 pb-6">
        <AdBanner id="bottom" />
      </div>
      <footer className="border-t border-line px-4 py-6 text-center text-xs text-muted">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5">
            <Link href="/about" className="hover:text-foreground">
              {t.footer.about}
            </Link>
            <Link href="/about#contacts" className="hover:text-foreground">
              {t.footer.contacts}
            </Link>
            <Link href="/privacy" className="hover:text-foreground">
              {t.footer.privacy}
            </Link>
            <a
              href="https://t.me/dvmb_luck"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground"
            >
              Telegram: @dvmb_luck
            </a>
          </div>
          <p>{t.footer.disclaimer}</p>
        </div>
      </footer>
    </>
  );
}
