"use client";

import { useState } from "react";
import { estimate } from "@/data/cities";
import type { Profession } from "@/data/professions";
import { formatStudyI18n, placeWhereI18n, traitLabel } from "@/lib/i18n-data";
import { formatMoney } from "@/lib/money";
import { gradient, SPHERE_THEME } from "./art";
import { useCity } from "./city";
import { useI18n } from "./i18n";

/** Путь к профессии по шагам: школа → учёба → первая работа → опыт → эксперт */
export function CareerPath({ p }: { p: Profession }) {
  const { place } = useCity();
  const { lang, t } = useI18n();
  const [active, setActive] = useState(0);
  const theme = SPHERE_THEME[p.sphere];
  const k = (i: number) => formatMoney(estimate(place, p.salary[i]), place.currency, { lang });
  const yearsText = formatStudyI18n(p.study.years, lang);

  const steps = [
    {
      title: t.profession.stepSchool,
      when: t.profession.stepSchoolWhen,
      head: t.profession.stepSchoolHead,
      body: t.profession.stepSchoolBody(p.ent),
    },
    {
      title: t.profession.stepStudy,
      when: p.study.years ? yearsText : t.profession.stepStudyFewMonths,
      head: p.study.years ? t.profession.stepStudyHeadYears(yearsText) : t.profession.stepStudyHeadCourses,
      body: p.study.path,
    },
    {
      title: t.profession.stepFirstJob,
      when: t.profession.stepFirstJobWhen,
      head: t.profession.stepFirstJobHead(k(0)),
      body: t.profession.stepFirstJobBody(p.workplaces.slice(0, 2).join(", ")),
    },
    {
      title: t.profession.stepExperience,
      when: t.profession.stepExperienceWhen,
      head: t.profession.stepExperienceHead(k(1)),
      body: t.profession.stepExperienceBody(p.skills.slice(0, 3).join(", ")),
    },
    {
      title: t.profession.stepExpert,
      when: t.profession.stepExpertWhen,
      head: t.profession.stepExpertHead(k(2)),
      body: t.profession.stepExpertBody,
    },
  ];
  const s = steps[active];

  return (
    <section className="reveal rounded-2xl border border-line bg-card p-4 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-lg font-semibold">{t.profession.careerPathTitle}</h2>
        <span className="text-xs text-muted">{t.profession.careerPathHint(placeWhereI18n(place, lang))}</span>
      </div>

      <ol className="relative mt-5 grid grid-cols-5 gap-1">
        <div className="absolute left-[10%] right-[10%] top-4 h-1 rounded-full bg-accent-soft" />
        <div
          className="absolute left-[10%] top-4 h-1 rounded-full transition-all duration-500"
          style={{ width: `${(active / (steps.length - 1)) * 80}%`, background: gradient(theme, 90) }}
        />
        {steps.map((st, i) => (
          <li key={st.title} className="relative flex flex-col items-center text-center">
            <button
              onClick={() => setActive(i)}
              aria-current={i === active}
              className={`flex h-9 w-9 items-center justify-center rounded-full border-2 text-sm font-semibold transition ${
                i <= active ? "border-transparent text-white" : "border-line bg-card text-muted hover:border-accent"
              } ${i === active ? "scale-110 shadow-lg" : ""}`}
              style={i <= active ? { background: gradient(theme) } : undefined}
            >
              {i + 1}
            </button>
            <span className={`mt-2 text-xs leading-tight sm:text-sm ${i === active ? "font-semibold" : "text-muted"}`}>{st.title}</span>
          </li>
        ))}
      </ol>

      <div key={active} className="fade-up mt-5 rounded-xl bg-accent-soft p-4">
        <div className="text-xs font-medium uppercase tracking-wide text-accent">{s.when}</div>
        <div className="mt-1 text-lg font-semibold">{s.head}</div>
        <p className="mt-1 text-sm text-muted">{s.body}</p>
        <div className="mt-3 flex gap-2">
          <button
            onClick={() => setActive(Math.max(0, active - 1))}
            disabled={active === 0}
            className="rounded-lg border border-line px-3 py-1 text-sm disabled:opacity-40"
          >
            ←
          </button>
          <button
            onClick={() => setActive(Math.min(steps.length - 1, active + 1))}
            disabled={active === steps.length - 1}
            className="rounded-lg border border-line px-3 py-1 text-sm disabled:opacity-40"
          >
            {t.profession.nextBtn}
          </button>
        </div>
      </div>
    </section>
  );
}

/** Что делает / Навыки / Где работать — вкладками */
export function ProfessionTabs({ p }: { p: Profession }) {
  const { t } = useI18n();
  const tabs = [
    { id: "tasks", label: t.profession.tabTasks, items: p.tasks },
    { id: "skills", label: t.profession.tabSkills, items: p.skills },
    { id: "work", label: t.profession.tabWork, items: p.workplaces },
  ] as const;
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("tasks");
  const current = tabs.find((x) => x.id === tab)!;
  const theme = SPHERE_THEME[p.sphere];

  return (
    <section className="reveal rounded-2xl border border-line bg-card p-4 sm:p-5">
      <div role="tablist" className="flex gap-1 rounded-xl bg-accent-soft p-1">
        {tabs.map((x) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={tab === x.id}
            onClick={() => setTab(x.id)}
            className={`flex-1 rounded-lg px-2 py-2 text-sm font-medium transition ${
              tab === x.id ? "bg-card shadow" : "text-muted hover:text-foreground"
            }`}
          >
            {x.label}
          </button>
        ))}
      </div>
      <ul key={tab} className="mt-4 space-y-2">
        {current.items.map((item, i) => (
          <li key={item} className="fade-up flex items-start gap-3" style={{ animationDelay: `${i * 50}ms` }}>
            <span
              className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white"
              style={{ background: gradient(theme) }}
            >
              {i + 1}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Мини-проверка: отвечаешь «да/нет» про себя — видишь, насколько профессия по характеру */
export function FitCheck({ p }: { p: Profession }) {
  const { lang, t } = useI18n();
  const [ans, setAns] = useState<Record<string, boolean>>({});
  const answered = Object.keys(ans).length;
  const yes = Object.values(ans).filter(Boolean).length;
  const all = answered === p.traits.length;
  const pct = Math.round((yes / p.traits.length) * 100);

  return (
    <section className="reveal rounded-2xl border border-line bg-card p-4 sm:p-5">
      <h2 className="text-lg font-semibold">{t.profession.fitTitle}</h2>
      <p className="mt-1 text-sm text-muted">{t.profession.fitSub}</p>
      <div className="mt-4 space-y-3">
        {p.traits.map((tr) => (
          <div key={tr} className="flex flex-col gap-2 rounded-xl border border-line p-3 sm:flex-row sm:items-center">
            <p className="flex-1 text-sm">
              {t.profession.fitYou} <b>{traitLabel(tr, lang).about}</b>?
            </p>
            <div className="flex shrink-0 gap-2">
              {[true, false].map((v) => (
                <button
                  key={String(v)}
                  onClick={() => setAns({ ...ans, [tr]: v })}
                  className={`rounded-lg border px-4 py-1.5 text-sm transition ${
                    ans[tr] === v
                      ? v
                        ? "border-emerald-500 bg-emerald-500 text-white"
                        : "border-slate-400 bg-slate-400 text-white"
                      : "border-line hover:border-accent"
                  }`}
                >
                  {v ? t.profession.fitYes : t.profession.fitNo}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      {all && (
        <div className="pop mt-4 flex items-center gap-4 rounded-xl bg-accent-soft p-4">
          <div
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full text-lg font-bold"
            style={{ background: `conic-gradient(var(--accent) ${pct * 3.6}deg, var(--line) 0)` }}
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-card">{pct}%</span>
          </div>
          <p className="text-sm">{pct === 100 ? t.profession.fitHigh : pct >= 50 ? t.profession.fitMid : t.profession.fitLow}</p>
        </div>
      )}
    </section>
  );
}
