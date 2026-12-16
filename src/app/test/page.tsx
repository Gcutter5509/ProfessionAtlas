import type { Metadata } from "next";
import { CareerTest, TestHeader } from "./career-test";

export const metadata: Metadata = {
  title: "Профориентационный тест за 5 минут — Атлас профессий",
  description:
    "Бесплатный тест на профориентацию по методике ДДО Е. А. Климова: узнай свой тип профессий, получи диаграмму и подборку направлений.",
  alternates: { canonical: "/test" },
};

export default function TestPage() {
  return (
    <div className="space-y-6">
      <TestHeader />
      <CareerTest />
    </div>
  );
}
