import type { Metadata } from "next";
import { AboutView } from "./about-view";

export const metadata: Metadata = {
  title: "О нас и контакты — Атлас профессий",
  description:
    "О проекте «Атлас профессий»: как устроен каталог профессий, откуда берутся данные о зарплатах и как связаться с автором.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <AboutView />;
}
