import type { Metadata } from "next";
import { GuidesListView } from "@/components/guides-view";

export const metadata: Metadata = {
  title: "Гид абитуриента: статьи и советы — Атлас профессий",
  description:
    "Статьи и пошаговые руководства для выпускников 9 и 11 классов: выбор профессии, ЕНТ и гранты, колледж или вуз, методика Климова и старт карьеры.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return <GuidesListView />;
}
