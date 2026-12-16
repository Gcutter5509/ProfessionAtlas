"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { SphereArt } from "@/components/art";
import { useCity } from "@/components/city";
import { useI18n } from "@/components/i18n";
import { PROFESSIONS } from "@/data/professions";
import { findUniversities } from "@/data/universities";
import {
  ENT_GROUP_KEYS,
  ENT_MAX_SCORE,
  type EntGroup,
  evaluateChance,
  getGrantBenchmark,
  matchesEntGroup,
} from "@/lib/ent-tracker";
import { placeNameI18n, sphereLabel } from "@/lib/i18n-data";
import type { Lang } from "@/lib/lang";
import { localizeProfession } from "@/lib/professions-i18n";

type MockAttempt = {
  id: string;
  date: string; // YYYY-MM-DD
  score: number;
  note: string;
};

type SavedEntState = {
  group: EntGroup;
  goal: number;
  attempts: MockAttempt[];
};

const STORAGE_KEY = "atlas-ent-tracker-v1";

const COPY: Record<
  Lang,
  {
    title: string;
    subtitle: string;
    subjectsLabel: string;
    scoreLabel: string;
    goalLabel: string;
    dateLabel: string;
    noteLabel: string;
    notePlaceholder: string;
    addBtn: string;
    latest: string;
    best: string;
    delta: string;
    toGoal: string;
    goalReached: string;
    chartTitle: string;
    chartEmpty: string;
    historyTitle: string;
    removeAria: string;
    resultsTitle: string;
    filterAll: string;
    filterGrant: string;
    filterClose: string;
    grantPass: string;
    grantNoEnt: string;
    grantNeed: (n: number) => string;
    benchmarkLabel: (n: number) => string;
    unisIn: (place: string, count: number) => string;
    noMatches: string;
    disclaimer: string;
    simulateHint: string;
  }
> = {
  ru: {
    title: "Трекер пробных ЕНТ и шансы на грант",
    subtitle:
      "Вбивай балл после каждого пробного ЕНТ — смотри свой рост на графике и сразу проверяй, на какие профессии и вузы ты уже проходишь.",
    subjectsLabel: "Твои профильные предметы ЕНТ",
    scoreLabel: "Балл пробного ЕНТ (из 140)",
    goalLabel: "Твоя цель (баллов)",
    dateLabel: "Дата пробника",
    noteLabel: "Комментарий (необязательно)",
    notePlaceholder: "Например: пробник в школе / Ustudy",
    addBtn: "Сохранить пробник",
    latest: "Последний балл",
    best: "Лучший результат",
    delta: "Прогресс с 1-го раза",
    toGoal: "До цели",
    goalReached: "Цель достигнута!",
    chartTitle: "График твоих пробных ЕНТ",
    chartEmpty: "Сохрани первый пробный балл — здесь появится график твоего роста. Возвращайся после каждого нового пробника!",
    historyTitle: "История пробников",
    removeAria: "Удалить запись",
    resultsTitle: "Куда ты уже проходишь",
    filterAll: "Все по предметам",
    filterGrant: "Прохожу на грант",
    filterClose: "Близко (−15 б.)",
    grantPass: "Проходишь на грант",
    grantNoEnt: "Без ЕНТ / колледж",
    grantNeed: (n) => `Не хватает +${n} б.`,
    benchmarkLabel: (n) => `Ориентир гранта: ~${n} б.`,
    unisIn: (place, count) => `${place}: ${count} вуз(ов)`,
    noMatches: "По этому фильтру профессий пока нет — попробуй подвинуть ползунок балла выше или выбрать «Все по предметам».",
    disclaimer:
      "Пороговые баллы — ориентир по конкурсу грантов прошлых лет и не являются официальной гарантией поступления. Реальные проходные баллы зависят от вуза, квоты и года. Данные сохраняются только в твоём браузере.",
    simulateHint: "Двигай ползунок, чтобы проверить «что если наберу больше», или сохрани реальный результат.",
  },
  kk: {
    title: "Сынама ҰБТ трекері және грант мүмкіндігі",
    subtitle:
      "Әр сынама ҰБТ-дан кейін балыңды енгіз — өсу графигін бақылап, қай мамандықтар мен ЖОО-ларға өтетініңді бірден тексер.",
    subjectsLabel: "Бейіндік ҰБТ пәндерің",
    scoreLabel: "Сынама ҰБТ балы (140-тан)",
    goalLabel: "Мақсатың (балл)",
    dateLabel: "Сынама күні",
    noteLabel: "Түсініктеме (міндетті емес)",
    notePlaceholder: "Мысалы: мектептегі сынама / Ustudy",
    addBtn: "Нәтижені сақтау",
    latest: "Соңғы балл",
    best: "Ең жоғары балл",
    delta: "1-ші реттен өсуі",
    toGoal: "Мақсатқа дейін",
    goalReached: "Мақсат орындалды!",
    chartTitle: "Сынама ҰБТ өсу графигі",
    chartEmpty: "Алғашқы сынама балыңды сақта — мұнда өсу графигің шығады. Әр жаңа сынамадан кейін қайта кіріп отыр!",
    historyTitle: "Сынамалар тарихы",
    removeAria: "Жазбаны өшіру",
    resultsTitle: "Қайда өтіп тұрсың",
    filterAll: "Пән бойынша бәрі",
    filterGrant: "Грантқа өтемін",
    filterClose: "Жақын (−15 б.)",
    grantPass: "Грантқа өтесің",
    grantNoEnt: "ҰБТ-сыз / колледж",
    grantNeed: (n) => `+${n} балл жетпейді`,
    benchmarkLabel: (n) => `Грант бағдары: ~${n} б.`,
    unisIn: (place, count) => `${place}: ${count} ЖОО`,
    noMatches: "Бұл сүзгі бойынша мамандық табылмады — балл сырғытпасын жылжытып көр немесе «Пән бойынша бәрі» таңда.",
    disclaimer:
      "Шекті балдар өткен жылдардың грант конкурсына негізделген шамамен алынған бағдар болып табылады. Нақты балл ЖОО-ға және жылға байланысты. Деректер тек сенің браузеріңде сақталады.",
    simulateHint: "Көбірек балл жинасаң не болатынын көру үшін сырғытпаны жылжыт немесе нақты нәтижеңді сақта.",
  },
  en: {
    title: "Mock Exam Tracker & Grant Chances",
    subtitle:
      "Log your score after every mock exam to track your progress chart and see which professions and universities you already qualify for.",
    subjectsLabel: "Your exam subject pair",
    scoreLabel: "Mock exam score (out of 140)",
    goalLabel: "Target score",
    dateLabel: "Date",
    noteLabel: "Note (optional)",
    notePlaceholder: "e.g. School mock #3",
    addBtn: "Save mock score",
    latest: "Latest score",
    best: "Best score",
    delta: "Progress since 1st",
    toGoal: "To target",
    goalReached: "Goal reached!",
    chartTitle: "Your mock exam progress",
    chartEmpty: "Save your first mock score to unlock your progress chart. Come back after every practice test!",
    historyTitle: "Saved mock exams",
    removeAria: "Delete entry",
    resultsTitle: "Professions you qualify for",
    filterAll: "All for my subjects",
    filterGrant: "Grant-ready",
    filterClose: "Close (−15 pts)",
    grantPass: "Grant-ready",
    grantNoEnt: "No exam / college",
    grantNeed: (n) => `Need +${n} pts`,
    benchmarkLabel: (n) => `Grant benchmark: ~${n} pts`,
    unisIn: (place, count) => `${place}: ${count} uni(s)`,
    noMatches: "No professions in this filter yet — move the score slider or switch to “All for my subjects”.",
    disclaimer:
      "Grant thresholds are approximate benchmarks based on previous years and not an official guarantee. Saved locally in your browser.",
    simulateHint: "Drag the slider to simulate “what if I score higher” or save your actual mock result.",
  },
};

function todayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function EntTrackerView() {
  const { lang, t } = useI18n();
  const { place } = useCity();
  const c = COPY[lang];

  const [group, setGroup] = useState<EntGroup>("math-cs");
  const [goal, setGoal] = useState(110);
  const [score, setScore] = useState(92);
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");
  const [attempts, setAttempts] = useState<MockAttempt[]>([]);
  const [filter, setFilter] = useState<"all" | "grant" | "close">("all");
  const [hydrated, setHydrated] = useState(false);

  // Восстановление истории из localStorage после гидрации
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- восстановление прогресса после гидрации */
    setDate(todayIso());
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SavedEntState>;
        if (parsed.group && ENT_GROUP_KEYS.includes(parsed.group)) setGroup(parsed.group);
        if (typeof parsed.goal === "number" && parsed.goal >= 50 && parsed.goal <= ENT_MAX_SCORE) setGoal(parsed.goal);
        if (Array.isArray(parsed.attempts)) {
          const clean = parsed.attempts.filter(
            (a): a is MockAttempt =>
              Boolean(a) && typeof a.id === "string" && typeof a.date === "string" && typeof a.score === "number",
          );
          setAttempts(clean);
          if (clean.length > 0) setScore(clean[clean.length - 1].score);
        }
      }
    } catch {}
    setHydrated(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  // Автосохранение в localStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      const payload: SavedEntState = { group, goal, attempts };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {}
  }, [group, goal, attempts, hydrated]);

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    const clamped = Math.max(0, Math.min(ENT_MAX_SCORE, Math.round(score)));
    const next: MockAttempt = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      date: date || todayIso(),
      score: clamped,
      note: note.trim().slice(0, 60),
    };
    setAttempts((prev) => [...prev, next].sort((a, b) => a.date.localeCompare(b.date)));
    setNote("");
  }

  function removeAttempt(id: string) {
    setAttempts((prev) => prev.filter((a) => a.id !== id));
  }

  const latestScore = attempts.length > 0 ? attempts[attempts.length - 1].score : score;
  const bestScore = attempts.length > 0 ? Math.max(...attempts.map((a) => a.score)) : score;
  const firstScore = attempts.length > 0 ? attempts[0].score : score;
  const delta = attempts.length > 1 ? latestScore - firstScore : 0;
  const remaining = Math.max(0, goal - score);

  const matchingProfessions = useMemo(() => {
    const placeLabel = placeNameI18n(place, lang);
    return PROFESSIONS.filter((p) => matchesEntGroup(p.slug, group))
      .map((raw) => {
        const benchmark = getGrantBenchmark(raw);
        const chance = evaluateChance(score, benchmark);
        const unis = findUniversities(place, raw);
        return {
          p: localizeProfession(raw, lang),
          benchmark,
          chance,
          uniCount: unis.items.length,
          placeLabel,
        };
      })
      .sort((a, b) => {
        const order = { grant: 0, "no-ent": 1, close: 2, stretch: 3 };
        if (order[a.chance.status] !== order[b.chance.status]) {
          return order[a.chance.status] - order[b.chance.status];
        }
        return b.chance.diff - a.chance.diff;
      });
  }, [group, score, place, lang]);

  const grantCount = matchingProfessions.filter(
    (m) => m.chance.status === "grant" || m.chance.status === "no-ent",
  ).length;
  const closeCount = matchingProfessions.filter((m) => m.chance.status === "close").length;

  const visibleProfessions = useMemo(() => {
    if (filter === "grant") {
      return matchingProfessions.filter((m) => m.chance.status === "grant" || m.chance.status === "no-ent");
    }
    if (filter === "close") {
      return matchingProfessions.filter((m) => m.chance.status === "close");
    }
    return matchingProfessions;
  }, [matchingProfessions, filter]);

  return (
    <div className="space-y-6">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-2xl font-bold sm:text-3xl">{c.title}</h1>
        <p className="mt-2 text-muted">{c.subtitle}</p>
      </div>

      {/* Сводные метрики прогресса */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard label={c.latest} value={`${score} / ${ENT_MAX_SCORE}`} accent />
        <StatCard label={c.best} value={`${bestScore} / ${ENT_MAX_SCORE}`} />
        <StatCard
          label={c.delta}
          value={attempts.length > 1 ? `${delta >= 0 ? "+" : ""}${delta}` : "—"}
          positive={delta > 0}
        />
        <StatCard
          label={c.toGoal}
          value={remaining === 0 ? c.goalReached : `+${remaining}`}
          positive={remaining === 0}
        />
      </div>

      {/* Форма ввода + График прогресса */}
      <div className="grid gap-6 lg:grid-cols-2">
        <form onSubmit={handleAdd} className="space-y-4 rounded-2xl border border-line bg-card p-5">
          <div>
            <label htmlFor="ent-group" className="block text-sm font-medium">
              {c.subjectsLabel}
            </label>
            <select
              id="ent-group"
              value={group}
              onChange={(e) => setGroup(e.target.value as EntGroup)}
              className="mt-1.5 w-full rounded-xl border border-line bg-background px-3 py-2.5 text-sm outline-none focus:border-accent"
            >
              {ENT_GROUP_KEYS.map((k) => (
                <option key={k} value={k}>
                  {t.catalog.entGroups[k]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2 text-sm">
              <label htmlFor="ent-score" className="font-medium">
                {c.scoreLabel}
              </label>
              <span className="text-lg font-bold text-accent">{score}</span>
            </div>
            <input
              id="ent-score"
              type="range"
              min={0}
              max={ENT_MAX_SCORE}
              value={score}
              onChange={(e) => setScore(Number(e.target.value))}
              className="mt-2 w-full accent-[var(--accent)]"
            />
            <div className="mt-2 flex items-center gap-3">
              <input
                type="number"
                min={0}
                max={ENT_MAX_SCORE}
                value={score}
                onChange={(e) => setScore(Math.max(0, Math.min(ENT_MAX_SCORE, Number(e.target.value) || 0)))}
                className="w-24 rounded-xl border border-line bg-background px-3 py-1.5 text-sm font-semibold outline-none focus:border-accent"
              />
              <span className="text-xs text-muted">{c.simulateHint}</span>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="ent-goal" className="block text-xs font-medium text-muted">
                {c.goalLabel}
              </label>
              <input
                id="ent-goal"
                type="number"
                min={50}
                max={ENT_MAX_SCORE}
                value={goal}
                onChange={(e) => setGoal(Math.max(50, Math.min(ENT_MAX_SCORE, Number(e.target.value) || 100)))}
                className="mt-1 w-full rounded-xl border border-line bg-background px-3 py-2 text-sm outline-none focus:border-accent"
              />
            </div>
            <div>
              <label htmlFor="ent-date" className="block text-xs font-medium text-muted">
                {c.dateLabel}
              </label>
              <input
                id="ent-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1 w-full rounded-xl border border-line bg-background px-3 py-2 text-sm outline-none focus:border-accent"
              />
            </div>
          </div>

          <div>
            <label htmlFor="ent-note" className="block text-xs font-medium text-muted">
              {c.noteLabel}
            </label>
            <input
              id="ent-note"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={c.notePlaceholder}
              maxLength={60}
              className="mt-1 w-full rounded-xl border border-line bg-background px-3 py-2 text-sm outline-none focus:border-accent"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
          >
            {c.addBtn}
          </button>
        </form>

        <section className="flex flex-col justify-between rounded-2xl border border-line bg-card p-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-semibold">{c.chartTitle}</h2>
              <span className="text-xs text-muted">
                {c.goalLabel}: {goal}
              </span>
            </div>
            {attempts.length === 0 ? (
              <div className="mt-4 flex min-h-[12rem] items-center justify-center rounded-xl border border-dashed border-line bg-accent-soft/40 p-6 text-center text-sm text-muted">
                {c.chartEmpty}
              </div>
            ) : (
              <ProgressChart attempts={attempts} goal={goal} />
            )}
          </div>

          {attempts.length > 0 && (
            <div className="mt-4 border-t border-line pt-4">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-muted">{c.historyTitle}</h3>
              <ul className="mt-2 max-h-44 space-y-1.5 overflow-y-auto pr-1 text-sm">
                {[...attempts].reverse().map((a) => (
                  <li
                    key={a.id}
                    className="flex items-center justify-between gap-2 rounded-xl bg-accent-soft/50 px-3 py-2"
                  >
                    <div className="min-w-0">
                      <span className="font-semibold text-accent">{a.score}</span>
                      <span className="mx-2 text-xs text-muted">{a.date}</span>
                      {a.note && <span className="truncate text-xs text-muted">· {a.note}</span>}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeAttempt(a.id)}
                      aria-label={c.removeAria}
                      className="shrink-0 rounded-lg px-2 py-0.5 text-xs text-muted hover:bg-card hover:text-foreground"
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </div>

      {/* Куда ты уже проходишь */}
      <section className="space-y-4 rounded-2xl border border-line bg-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold">{c.resultsTitle}</h2>
            <p className="text-xs text-muted">
              {t.catalog.entGroups[group]} · {score} / {ENT_MAX_SCORE}
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5 text-xs font-medium">
            <button
              type="button"
              onClick={() => setFilter("all")}
              className={`rounded-full px-3 py-1.5 transition ${
                filter === "all" ? "bg-accent text-white" : "bg-accent-soft text-foreground hover:opacity-80"
              }`}
            >
              {c.filterAll} ({matchingProfessions.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter("grant")}
              className={`rounded-full px-3 py-1.5 transition ${
                filter === "grant" ? "bg-emerald-600 text-white" : "bg-accent-soft text-foreground hover:opacity-80"
              }`}
            >
              {c.filterGrant} ({grantCount})
            </button>
            <button
              type="button"
              onClick={() => setFilter("close")}
              className={`rounded-full px-3 py-1.5 transition ${
                filter === "close" ? "bg-amber-500 text-white" : "bg-accent-soft text-foreground hover:opacity-80"
              }`}
            >
              {c.filterClose} ({closeCount})
            </button>
          </div>
        </div>

        {visibleProfessions.length === 0 ? (
          <p className="rounded-xl bg-accent-soft/40 p-6 text-center text-sm text-muted">{c.noMatches}</p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProfessions.map(({ p, benchmark, chance, uniCount, placeLabel }) => {
              const badgeClass =
                chance.status === "grant" || chance.status === "no-ent"
                  ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                  : chance.status === "close"
                    ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                    : "bg-accent-soft text-muted";
              const badgeText =
                chance.status === "no-ent"
                  ? c.grantNoEnt
                  : chance.status === "grant"
                    ? c.grantPass
                    : c.grantNeed(Math.abs(chance.diff));

              return (
                <Link
                  key={p.slug}
                  href={`/professions/${p.slug}`}
                  className="flex flex-col overflow-hidden rounded-2xl border border-line bg-background transition hover:border-accent hover:shadow-md"
                >
                  <SphereArt sphere={p.sphere} seed={p.slug} className="h-24 w-full" />
                  <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-semibold leading-snug">{p.name}</h3>
                      </div>
                      <p className="mt-1 text-xs text-muted">{sphereLabel(p.sphere, lang)}</p>
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${badgeClass}`}>
                          {badgeText}
                        </span>
                        {benchmark > 0 && <span className="text-xs text-muted">{c.benchmarkLabel(benchmark)}</span>}
                      </div>
                      {uniCount > 0 && (
                        <p className="text-xs text-muted">{c.unisIn(placeLabel, uniCount)}</p>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        <p className="pt-2 text-xs text-muted">{c.disclaimer}</p>
      </section>
    </div>
  );
}

function StatCard({
  label,
  value,
  accent,
  positive,
}: {
  label: string;
  value: string;
  accent?: boolean;
  positive?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-line bg-card p-4">
      <div className="text-xs text-muted">{label}</div>
      <div
        className={`mt-1 text-xl font-bold sm:text-2xl ${
          positive ? "text-emerald-600 dark:text-emerald-400" : accent ? "text-accent" : ""
        }`}
      >
        {value}
      </div>
    </div>
  );
}

function ProgressChart({ attempts, goal }: { attempts: MockAttempt[]; goal: number }) {
  const W = 440;
  const H = 190;
  const padL = 34;
  const padR = 16;
  const padT = 16;
  const padB = 28;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const yPos = (val: number) => padT + plotH - (Math.max(0, Math.min(ENT_MAX_SCORE, val)) / ENT_MAX_SCORE) * plotH;
  const xPos = (idx: number) =>
    attempts.length === 1 ? padL + plotW / 2 : padL + (idx / (attempts.length - 1)) * plotW;

  const points = attempts.map((a, i) => ({ x: xPos(i), y: yPos(a.score), a }));
  const linePath = points.map((pt, i) => `${i === 0 ? "M" : "L"}${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(" ");
  const areaPath =
    points.length > 1
      ? `${linePath} L${points[points.length - 1].x.toFixed(1)},${(padT + plotH).toFixed(1)} L${points[0].x.toFixed(1)},${(padT + plotH).toFixed(1)} Z`
      : "";
  const goalY = yPos(goal);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="mt-4 w-full overflow-visible">
      {[0, 50, 100, 140].map((tick) => {
        const y = yPos(tick);
        return (
          <g key={tick}>
            <line x1={padL} y1={y} x2={W - padR} y2={y} stroke="var(--line)" strokeDasharray="3 3" />
            <text x={padL - 6} y={y + 3} textAnchor="end" fontSize={10} fill="var(--muted)">
              {tick}
            </text>
          </g>
        );
      })}

      {/* Линия цели */}
      <line x1={padL} y1={goalY} x2={W - padR} y2={goalY} stroke="#10b981" strokeWidth={1.5} strokeDasharray="5 4" />

      {/* Градиент под линией */}
      {areaPath && <path d={areaPath} fill="var(--accent)" fillOpacity={0.14} />}
      {points.length > 1 && (
        <path d={linePath} fill="none" stroke="var(--accent)" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
      )}

      {points.map((pt) => (
        <g key={pt.a.id}>
          <circle cx={pt.x} cy={pt.y} r={5} fill="var(--accent)" stroke="var(--card)" strokeWidth={2} />
          <text x={pt.x} y={pt.y - 9} textAnchor="middle" fontSize={10} fontWeight={700} fill="var(--foreground)">
            {pt.a.score}
          </text>
          <text x={pt.x} y={H - 8} textAnchor="middle" fontSize={9} fill="var(--muted)">
            {pt.a.date.slice(5)}
          </text>
        </g>
      ))}
    </svg>
  );
}
