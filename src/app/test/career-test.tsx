"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { gradient, KLIMOV_THEME, KlimovArt, SphereArt, textColor } from "@/components/art";
import { useCity } from "@/components/city";
import { useI18n } from "@/components/i18n";
import { Markdown } from "@/components/markdown";
import { useAiStream } from "@/components/use-ai-stream";
import {
  KLIMOV_KEYS,
  KLIMOV_MAX,
  KLIMOV_QUESTIONS,
  klimovScores,
  type KlimovType,
  matchByKlimov,
} from "@/data/klimov";
import { KLIMOV_QUESTIONS_I18N, KLIMOV_TYPES_I18N, klimovVerdictI18n, sphereLabel } from "@/lib/i18n-data";
import { localizeProfession } from "@/lib/professions-i18n";

const TOTAL = KLIMOV_QUESTIONS.length;

/** Картинка к паре: слева занятие «А», справа — «Б» (сгенерированы под каждый вопрос) */
const questionImage = (step: number) => `/test/q${String(step + 1).padStart(2, "0")}.svg`;

export function TestHeader() {
  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-2xl text-center">
      <h1 className="text-2xl font-bold sm:text-3xl">{t.test.pageTitle}</h1>
      <p className="mt-2 text-muted">{t.test.pageIntro}</p>
      <p className="mt-2 text-xs text-muted">{t.test.pageNote}</p>
    </div>
  );
}

export function CareerTest() {
  const { place } = useCity();
  const { lang, t } = useI18n();
  const [answers, setAnswers] = useState<number[]>([]);
  const [step, setStep] = useState(0);
  const ai = useAiStream();
  const [hover, setHover] = useState<{ step: number; side: number } | null>(null);
  const hoverSide = hover?.step === step ? hover.side : null;
  const setHoverSide = (side: number | null) => setHover(side === null ? null : { step, side });
  const done = answers.length === TOTAL && step >= TOTAL;

  const result = useMemo(() => {
    if (!done) return null;
    const scores = klimovScores(answers);
    return {
      scores,
      top: matchByKlimov(scores).map((m) => ({ ...m, p: localizeProfession(m.p, lang) })),
      verdict: klimovVerdictI18n(scores, lang),
    };
  }, [done, answers, lang]);

  // При завершении теста или смене языка/города на экране результата запрашиваем объяснение ИИ
  const aiRunRef = useRef(ai.run);
  useEffect(() => {
    aiRunRef.current = ai.run;
  });
  const resultScores = result?.scores;
  const resultSlugsKey = result ? result.top.map((m) => m.p.slug).join(",") : "";
  useEffect(() => {
    if (!done || !resultScores || !resultSlugsKey) return;
    aiRunRef.current({
      kind: "test",
      scores: resultScores,
      slugs: resultSlugsKey.split(","),
      country: place.country.id,
      city: place.city.hhId,
      format: place.format,
      lang,
    });
  }, [done, resultScores, resultSlugsKey, place.country.id, place.city.hhId, place.format, lang]);

  function answer(v: number) {
    const next = [...answers];
    next[step] = v;
    setAnswers(next);
    setStep(step + 1);
  }

  // Клавиши: ← / 1 — вариант А, → / 2 — вариант Б, Backspace — назад
  const answerRef = useRef(answer);
  useEffect(() => {
    answerRef.current = answer;
  });
  useEffect(() => {
    if (done) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
      if (e.key === "ArrowLeft" || e.key === "1") answerRef.current(0);
      else if (e.key === "ArrowRight" || e.key === "2") answerRef.current(1);
      else if (e.key === "Backspace") setStep((s) => Math.max(0, s - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [done]);

  // Заранее подгружаем картинку следующего вопроса
  useEffect(() => {
    if (step + 1 < TOTAL) new window.Image().src = questionImage(step + 1);
  }, [step]);

  function restart() {
    setAnswers([]);
    setStep(0);
  }

  const questions = KLIMOV_QUESTIONS_I18N[lang];
  const klimovTypes = KLIMOV_TYPES_I18N[lang];

  if (!done || !result) {
    const q = questions[step];
    return (
      <div className="mx-auto max-w-3xl rounded-3xl border border-line bg-card p-5 sm:p-8">
        <div className="flex items-center justify-between text-sm text-muted">
          <span>{t.test.pairOf(step + 1, TOTAL)}</span>
          {step > 0 && (
            <button onClick={() => setStep(step - 1)} className="hover:text-foreground">
              {t.test.back}
            </button>
          )}
        </div>
        <div className="mt-3 flex gap-1">
          {questions.map((_, i) => (
            <button
              key={i}
              onClick={() => i <= answers.length && setStep(i)}
              disabled={i > answers.length}
              aria-label={t.test.pairAria(i + 1)}
              className={`h-2 flex-1 rounded-full transition-all ${
                i === step ? "bg-accent scale-y-150" : i < answers.length ? "bg-accent/60 hover:bg-accent" : "bg-accent-soft"
              }`}
            />
          ))}
        </div>
        <h2 className="mt-6 text-center text-lg font-semibold sm:text-xl">{t.test.prompt}</h2>
        <div key={step} className="fade-up relative mt-5 overflow-hidden rounded-2xl border border-line">
          <Image
            src={questionImage(step)}
            alt={t.test.altPair(q.a.toLowerCase(), q.b.toLowerCase())}
            width={1200}
            height={600}
            unoptimized
            priority
            className="aspect-[2/1] w-full object-cover"
          />
          {[0, 1].map((i) => (
            <button
              key={i}
              tabIndex={-1}
              aria-hidden
              onClick={() => answer(i)}
              onMouseEnter={() => setHoverSide(i)}
              onMouseLeave={() => setHoverSide(null)}
              className={`absolute inset-y-0 w-1/2 transition-colors ${i === 0 ? "left-0" : "right-0"} ${
                hoverSide !== null && hoverSide !== i ? "bg-background/55" : ""
              }`}
            >
              <span
                className={`absolute bottom-3 flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold shadow transition ${
                  i === 0 ? "left-3" : "right-3"
                } ${hoverSide === i || answers[step] === i ? "bg-accent text-white" : "bg-card text-accent"}`}
              >
                {i === 0 ? t.test.letterA : t.test.letterB}
              </span>
            </button>
          ))}
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-stretch">
          {[q.a, q.b].map((text, i) => (
            <Option
              key={`${step}-${i}`}
              letter={i === 0 ? t.test.letterA : t.test.letterB}
              text={text}
              chosen={answers[step] === i}
              highlighted={hoverSide === i}
              onClick={() => answer(i)}
              onHover={(on) => setHoverSide(on ? i : null)}
              delay={i * 80}
              order={i === 0 ? "order-1" : "order-3"}
            />
          ))}
          <div className="order-2 -my-1 flex items-center justify-center text-sm font-semibold text-muted sm:my-0">{t.test.or}</div>
        </div>
        <p className="mt-5 hidden text-center text-xs text-muted sm:block">{t.test.keysHint}</p>
      </div>
    );
  }

  const sorted = KLIMOV_KEYS.map((k) => [k, result.scores[k]] as const).sort((a, b) => b[1] - a[1]);
  const lead = klimovTypes[sorted[0][0]];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">{t.test.resultTitle}</h1>
        <button onClick={restart} className="rounded-xl border border-line px-4 py-2 text-sm hover:border-accent">
          {t.test.restart}
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="min-w-0 rounded-2xl border border-line bg-card p-4 sm:p-5">
          <h2 className="font-semibold">{t.test.inclinationsTitle}</h2>
          <Radar scores={result.scores} />
          <div className="mt-4 space-y-3">
            {sorted.map(([k, s]) => (
              <div key={k}>
                <div className="flex justify-between gap-3 text-sm">
                  <span className="font-medium">{klimovTypes[k].name}</span>
                  <span className="shrink-0">{t.test.ofMax(s, KLIMOV_MAX)}</span>
                </div>
                <div className="mt-1 h-2.5 rounded-full bg-accent-soft">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${(s / KLIMOV_MAX) * 100}%`, background: gradient(KLIMOV_THEME[k], 90) }}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm">{result.verdict}</p>

          <div className="mt-4 overflow-hidden rounded-xl bg-accent-soft text-sm">
            <KlimovArt type={sorted[0][0]} className="art-float-always h-28" />
            <div className="p-4">
              <div className="font-semibold">{lead.name}</div>
              <p className="mt-1">{lead.about}</p>
              <p className="mt-2">
                <span className="text-muted">{t.test.whatMatters}</span>
                {lead.needs}
              </p>
              <p className="mt-2">
                <span className="text-muted">{t.test.forExample}</span>
                {lead.examples}
              </p>
            </div>
          </div>

          <h2 className="mt-6 font-semibold">{t.test.matchingProfessions}</h2>
          <ul className="mt-3 space-y-2">
            {result.top.map(({ p, match }) => (
              <li key={p.slug}>
                <Link
                  href={`/professions/${p.slug}`}
                  className="flex items-center gap-3 overflow-hidden rounded-xl border border-line pr-4 transition hover:border-accent hover:shadow"
                >
                  <SphereArt sphere={p.sphere} seed={p.slug} className="h-14 w-20 shrink-0" />
                  <span className="min-w-0 flex-1 py-2">
                    <span className="font-medium">{p.name}</span>
                    <span className="block text-xs text-muted">{sphereLabel(p.sphere, lang)}</span>
                  </span>
                  <span className="shrink-0 text-sm font-semibold text-accent">{match}%</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="min-w-0 rounded-2xl border border-accent/40 bg-card p-4 sm:p-5">
          <h2 className="font-semibold">{t.test.whyFitsTitle}</h2>
          <div className="mt-4">
            {ai.error && <p className="text-sm text-red-500">{ai.error}</p>}
            {!ai.text && ai.loading && <p className="text-sm text-muted">{t.test.aiAnalyzing}</p>}
            {ai.text && <Markdown text={ai.text} />}
          </div>
        </section>
      </div>
    </div>
  );
}

function Option({
  letter,
  text,
  chosen,
  highlighted,
  onClick,
  onHover,
  delay,
  order,
}: {
  letter: string;
  text: string;
  chosen: boolean;
  highlighted: boolean;
  onClick: () => void;
  onHover: (on: boolean) => void;
  delay: number;
  order: string;
}) {
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      onFocus={() => onHover(true)}
      onBlur={() => onHover(false)}
      style={{ animationDelay: `${delay}ms` }}
      className={`fade-up group flex items-start gap-3 rounded-2xl border-2 p-4 text-left transition hover:-translate-y-0.5 hover:shadow-lg active:scale-[.98] ${order} ${
        chosen ? "border-accent bg-accent-soft" : highlighted ? "border-accent" : "border-line"
      }`}
    >
      <span
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition ${
          highlighted || chosen ? "bg-accent text-white" : "bg-accent-soft text-accent"
        }`}
      >
        {letter}
      </span>
      <span>{text}</span>
    </button>
  );
}

/** Пятиугольная диаграмма склонностей */
function Radar({ scores }: { scores: Record<KlimovType, number> }) {
  const { lang, t } = useI18n();
  const [hover, setHover] = useState<KlimovType | null>(null);
  const klimovTypes = KLIMOV_TYPES_I18N[lang];
  const R = 80;
  const C = 110;
  const pt = (i: number, v: number) => {
    const a = -Math.PI / 2 + (i / KLIMOV_KEYS.length) * Math.PI * 2;
    return [C + Math.cos(a) * R * v, C + Math.sin(a) * R * v] as const;
  };
  const poly = (v: (i: number) => number) => KLIMOV_KEYS.map((_, i) => pt(i, v(i)).join(",")).join(" ");
  const h = hover ? klimovTypes[hover] : null;

  return (
    <div className="mt-4 flex flex-col items-center gap-3 sm:flex-row">
      <svg viewBox="0 0 220 220" className="w-full max-w-[16rem] shrink-0">
        {[0.25, 0.5, 0.75, 1].map((r) => (
          <polygon key={r} points={poly(() => r)} fill="none" stroke="var(--line)" />
        ))}
        {KLIMOV_KEYS.map((_, i) => {
          const [x, y] = pt(i, 1);
          return <line key={i} x1={C} y1={C} x2={x} y2={y} stroke="var(--line)" />;
        })}
        <polygon
          points={poly((i) => Math.max(0.04, scores[KLIMOV_KEYS[i]] / KLIMOV_MAX))}
          fill="var(--accent)"
          fillOpacity={0.25}
          stroke="var(--accent)"
          strokeWidth={2}
          strokeLinejoin="round"
          className="pop"
          style={{ transformOrigin: `${C}px ${C}px` }}
        />
        {KLIMOV_KEYS.map((k, i) => {
          const [x, y] = pt(i, Math.max(0.04, scores[k] / KLIMOV_MAX));
          const [lx, ly] = pt(i, 1.2);
          return (
            <g
              key={k}
              onMouseEnter={() => setHover(k)}
              onMouseLeave={() => setHover(null)}
              onClick={() => setHover(hover === k ? null : k)}
              className="cursor-pointer"
            >
              <circle cx={x} cy={y} r={hover === k ? 7 : 5} fill={KLIMOV_THEME[k].from} stroke="var(--card)" strokeWidth={2} />
              <text
                x={lx}
                y={ly}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize={10}
                fontWeight={hover === k ? 700 : 500}
                fill="var(--foreground)"
              >
                {klimovTypes[k].short}
              </text>
              <circle cx={lx} cy={ly} r={18} fill="transparent" />
            </g>
          );
        })}
      </svg>
      <div className="min-h-[5rem] flex-1 text-sm">
        {h && hover ? (
          <div key={hover} className="fade-up">
            <div className="font-semibold" style={{ color: textColor(KLIMOV_THEME[hover]) }}>
              {h.name}: {t.test.ofMax(scores[hover], KLIMOV_MAX)}
            </div>
            <p className="mt-1 text-muted">{h.about}</p>
          </div>
        ) : (
          <p className="text-muted">{t.test.radarHint}</p>
        )}
      </div>
    </div>
  );
}
