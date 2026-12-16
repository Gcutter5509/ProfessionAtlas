import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CityProvider } from "@/components/city";
import { LanguageProvider } from "@/components/i18n";
import { SiteShell } from "@/components/site-shell";
import { THEME_INIT_SCRIPT, ThemeProvider } from "@/components/theme";
import { ADS } from "@/lib/ads";

const inter = Inter({ variable: "--font-inter", subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.profatlas.me"),
  applicationName: "Атлас профессий",
  title: "Атлас профессий — выбери, кем стать после школы",
  description:
    "Бесплатная профориентация: 61 профессия, реальные зарплаты и вакансии hh по городам, тест Климова, фильтр по предметам ЕНТ и поиск вузов.",
  openGraph: {
    type: "website",
    siteName: "Атлас профессий",
    locale: "ru_RU",
    url: "https://www.profatlas.me",
    title: "Атлас профессий — выбери, кем стать после школы",
    description:
      "61 профессия, реальные зарплаты и вакансии по городам, тест Климова, предметы ЕНТ и поиск вузов.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Атлас профессий — выбери, кем стать после школы",
    description:
      "61 профессия, реальные зарплаты и вакансии по городам, тест Климова, предметы ЕНТ и поиск вузов.",
  },
};

const SITE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.profatlas.me/#website",
      url: "https://www.profatlas.me/",
      name: "Атлас профессий",
      alternateName: ["ProfAtlas", "profatlas.me"],
      inLanguage: ["ru", "kk", "en"],
      description:
        "Бесплатная профориентация для школьников и абитуриентов: 61 профессия, зарплаты и вакансии по городам, тест Климова и вузы.",
    },
    {
      "@type": "Organization",
      "@id": "https://www.profatlas.me/#organization",
      name: "Атлас профессий",
      alternateName: "ProfAtlas",
      url: "https://www.profatlas.me/",
      email: "profatlas13@gmail.com",
      logo: {
        "@type": "ImageObject",
        url: "https://www.profatlas.me/icon-512.png",
        width: 512,
        height: 512,
      },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" suppressHydrationWarning className={`${inter.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_JSON_LD) }} />
        {ADS.clientId ? (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADS.clientId}`}
            crossOrigin="anonymous"
          />
        ) : null}
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <ThemeProvider>
          <LanguageProvider>
            <CityProvider>
              <SiteShell>{children}</SiteShell>
            </CityProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
