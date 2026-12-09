import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { AdBanner, AdRails } from "@/components/ad-slot";
import { CityProvider } from "@/components/city";
import { CitySelect } from "@/components/city-select";
import { ADS } from "@/lib/ads";

const inter = Inter({ variable: "--font-inter", subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.profatlas.me"),
  title: "Атлас профессий — выбери, кем стать",
  description:
    "Профориентация для выпускников: профессии, зарплаты по городам Казахстана, России и соседних стран, вакансии hh, срок обучения и тест.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${inter.variable} h-full antialiased`}>
      <head>
        {ADS.clientId ? (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADS.clientId}`}
            crossOrigin="anonymous"
          />
        ) : null}
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <CityProvider>
          <header className="z-20 border-b sm:sticky sm:top-0 border-line bg-card/90 backdrop-blur">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-2.5 sm:py-3">
              <Link href="/" className="whitespace-nowrap text-base font-bold tracking-tight sm:text-lg">
                Атлас профессий
              </Link>
              <div className="ml-auto sm:order-last">
                <CitySelect />
              </div>
              <nav className="no-scrollbar -mx-4 flex w-full gap-1 overflow-x-auto px-3 text-sm text-muted sm:mx-0 sm:w-auto sm:gap-4 sm:overflow-visible sm:px-0">
                <Link href="/" className="whitespace-nowrap rounded-lg px-2 py-1.5 hover:text-foreground sm:px-0 sm:py-0">Каталог</Link>
                <Link href="/test" className="whitespace-nowrap rounded-lg px-2 py-1.5 hover:text-foreground sm:px-0 sm:py-0">Тест</Link>
                <Link href="/events" className="whitespace-nowrap rounded-lg px-2 py-1.5 hover:text-foreground sm:px-0 sm:py-0">Дни профессий</Link>
                <Link href="/about" className="whitespace-nowrap rounded-lg px-2 py-1.5 hover:text-foreground sm:px-0 sm:py-0">О нас</Link>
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
                <Link href="/about" className="hover:text-foreground">О нас</Link>
                <Link href="/about#contacts" className="hover:text-foreground">Контакты</Link>
                <Link href="/privacy" className="hover:text-foreground">Политика конфиденциальности</Link>
                <a
                  href="https://t.me/dvmb_luck"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground"
                >
                  Telegram: @dvmb_luck
                </a>
              </div>
              <p>
                Зарплаты — ориентир: живые данные hh или оценка по базе. Проверяй информацию на сайтах вузов и работодателей.
              </p>
            </div>
          </footer>
        </CityProvider>
      </body>
    </html>
  );
}
