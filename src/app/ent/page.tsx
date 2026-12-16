import type { Metadata } from "next";
import { EntTrackerView } from "./ent-tracker";

export const metadata: Metadata = {
  title: "Трекер пробных ЕНТ и шансы на грант — Атлас профессий",
  description:
    "Сохраняй баллы пробных ЕНТ на графике прогресса и смотри, на какие профессии и вузы своего города ты уже проходишь на грант.",
  alternates: { canonical: "/ent" },
};

export default function EntPage() {
  return <EntTrackerView />;
}
