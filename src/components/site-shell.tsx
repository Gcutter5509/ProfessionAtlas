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
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2.5 xl:flex-nowrap">
          <Link href="/" className="order-1 shrink-0 whitespace-nowrap text-base font-bold tracking-tight">
            {t.brand}
          </Link>

          <nav className="no-scrollbar order-3 -mx-4 flex w-full shrink-0 gap-1 overflow-x-auto px-3 text-sm text-muted md:order-2 md:mx-0 md:w-auto md:gap-3.5 md:overflow-visible md:px-0">
            <Link href="/#catalog" className="whitespace-nowrap rounded-lg px-2 py-1 hover:text-foreground md:px-0 md:py-0">
              {t.nav.catalog}
            </Link>
            <Link href="/test" className="whitespace-nowrap rounded-lg px-2 py-1 hover:text-foreground md:px-0 md:py-0">
              {t.nav.test}
            </Link>
            <Link href="/ent" className="whitespace-nowrap rounded-lg px-2 py-1 hover:text-foreground md:px-0 md:py-0">
              {t.nav.ent}
            </Link>
            <Link href="/guides" className="whitespace-nowrap rounded-lg px-2 py-1 hover:text-foreground md:px-0 md:py-0">
              {t.nav.guides}
            </Link>
            <Link href="/events" className="whitespace-nowrap rounded-lg px-2 py-1 hover:text-foreground md:px-0 md:py-0">
              {t.nav.events}
            </Link>
            <Link href="/about" className="whitespace-nowrap rounded-lg px-2 py-1 hover:text-foreground md:px-0 md:py-0">
              {t.nav.about}
            </Link>
          </nav>

          <div className="order-4 w-full shrink-0 xl:order-3 xl:ml-auto xl:w-auto">
            <CitySelect />
          </div>

          <div className="order-2 ml-auto shrink-0 md:order-3 xl:order-4 xl:ml-0">
            <HeaderControls />
          </div>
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
            <Link href="/guides" className="hover:text-foreground">
              {t.nav.guides}
            </Link>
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
              href="mailto:profatlas13@gmail.com"
              className="hover:text-foreground"
            >
              profatlas13@gmail.com
            </a>
          </div>
          <p>{t.footer.disclaimer}</p>
        </div>
      </footer>
    </>
  );
}
