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
  title: "Атлас профессий — выбери, кем стать",
  description:
    "Профориентация для выпускников: 61 профессия, зарплаты и вакансии по городам, тест Климова, поиск университетов и гид абитуриента.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Атлас профессий",
    locale: "ru_RU",
    url: "https://www.profatlas.me",
    title: "Атлас профессий — выбери, кем стать",
    description:
      "61 профессия, зарплаты и вакансии по городам, тест Климова, поиск университетов и гид абитуриента.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Атлас профессий — выбери, кем стать",
    description:
      "61 профессия, зарплаты и вакансии по городам, тест Климова, поиск университетов и гид абитуриента.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" suppressHydrationWarning className={`${inter.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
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
