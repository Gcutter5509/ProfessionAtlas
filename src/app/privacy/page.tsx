import type { Metadata } from "next";
import { PrivacyView } from "./privacy-view";

export const metadata: Metadata = {
  title: "Политика конфиденциальности — Атлас профессий",
  description:
    "Политика конфиденциальности сайта profatlas.me: обработка данных, файлы cookie и использование Google AdSense.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <PrivacyView />;
}
