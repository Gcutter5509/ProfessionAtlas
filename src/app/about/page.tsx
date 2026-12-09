import type { Metadata } from "next";
import Link from "next/link";
import { PROFESSIONS } from "@/data/professions";

export const metadata: Metadata = {
  title: "О нас и контакты — Атлас профессий",
  description:
    "О проекте «Атлас профессий»: как устроен каталог профессий, откуда берутся данные о зарплатах и как связаться с автором.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <header>
        <h1 className="text-2xl font-bold sm:text-3xl">О проекте «Атлас профессий»</h1>
        <p className="mt-3 text-muted">
          «Атлас профессий» (profatlas.me) — независимый профориентационный справочник для старшеклассников, выпускников
          и их родителей в Казахстане, России и соседних странах. Мы помогаем спокойно разобраться в современных
          профессиях, сравнить их между собой и выбрать направление для учёбы.
        </p>
      </header>

      <section className="space-y-3 rounded-2xl border border-line bg-card p-5 sm:p-6">
        <h2 className="text-lg font-semibold">Что есть на сайте</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm text-muted">
          <li>
            <b className="text-foreground">Каталог из {PROFESSIONS.length} профессий:</b> понятные описания, ключевые
            навыки, сроки обучения, этапы карьерного роста и чек-листы «подойдёт ли тебе».
          </li>
          <li>
            <b className="text-foreground">Ориентиры по рынку труда:</b> сводка по открытым вакансиям и медианным
            зарплатам в выбранном городе и по удалённой работе.
          </li>
          <li>
            <b className="text-foreground">Профориентационный тест:</b> бесплатный опросник по методике ДДО Е. А. Климова
            с подбором подходящих направлений.
          </li>
          <li>
            <b className="text-foreground">Дни профессий:</b> подборка форматов, где школьники могут увидеть работу
            специалистов вживую.
          </li>
        </ul>
      </section>

      <section className="space-y-3 rounded-2xl border border-line bg-card p-5 sm:p-6">
        <h2 className="text-lg font-semibold">Откуда берутся данные</h2>
        <p className="text-sm text-muted">
          Описания профессий, учебные траектории и требования к навыкам составлены редакцией проекта и регулярно
          дополняются. Информация о вакансиях и зарплатах опирается на открытые данные сервисов поиска работы (hh) и
          справочные оценки по базе.
        </p>
        <p className="text-sm text-muted">
          Все цифры на сайте носят информационный характер: перед поступлением или выбором курсов рекомендуем сверять
          условия приёма и программы на официальных сайтах вузов, колледжей и работодателей.
        </p>
      </section>

      <section id="contacts" className="space-y-3 rounded-2xl border border-line bg-card p-5 sm:p-6">
        <h2 className="text-lg font-semibold">Контакты</h2>
        <p className="text-sm text-muted">
          Нашли неточность, хотите предложить новую профессию, добавить день открытых дверей вашей школы или вуза либо
          обсудить сотрудничество? Напишите автору проекта в Telegram:
        </p>
        <div className="pt-1">
          <a
            href="https://t.me/dvmb_luck"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Telegram: @dvmb_luck
          </a>
        </div>
      </section>

      <div className="flex flex-wrap gap-4 text-sm text-muted">
        <Link href="/" className="hover:text-foreground">
          ← Вернуться в каталог
        </Link>
        <Link href="/privacy" className="hover:text-foreground">
          Политика конфиденциальности
        </Link>
      </div>
    </div>
  );
}
