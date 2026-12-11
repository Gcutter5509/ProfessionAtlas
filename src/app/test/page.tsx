import { CareerTest, TestHeader } from "./career-test";

export const metadata = {
  title: "Профориентационный тест — Атлас профессий",
  description:
    "Бесплатный тест на профориентацию за 5 минут по методике ДДО Е. А. Климова: узнай свой тип профессий и получи подборку направлений.",
};

export default function TestPage() {
  return (
    <div className="space-y-6">
      <TestHeader />
      <CareerTest />
    </div>
  );
}
