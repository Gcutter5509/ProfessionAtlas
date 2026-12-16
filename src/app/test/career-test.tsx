"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { gradient, KLIMOV_THEME, SphereArt, textColor } from "@/components/art";
import { useI18n } from "@/components/i18n";
import {
  KLIMOV_KEYS,
  KLIMOV_MAX,
  KLIMOV_QUESTIONS,
  klimovScores,
  type KlimovType,
  matchByKlimov,
  PROFESSION_KLIMOV,
} from "@/data/klimov";
import type { Profession } from "@/data/professions";
import { KLIMOV_QUESTIONS_I18N, KLIMOV_TYPES_I18N, klimovVerdictI18n, sphereLabel } from "@/lib/i18n-data";
import type { Lang } from "@/lib/lang";
import { localizeProfession } from "@/lib/professions-i18n";

const TOTAL = KLIMOV_QUESTIONS.length;
const LAST_RESULT_KEY = "atlas-klimov-last-v1";

type FriendProfile = {
  scores: Record<KlimovType, number>;
  name: string;
};

const COMPARE_COPY: Record<
  Lang,
  {
    friendDefault: string;
    youLabel: string;
    bannerTitle: (name: string, lead: string) => string;
    bannerSub: string;
    useSavedBtn: string;
    clearFriendBtn: string;
    compatTitle: (name: string) => string;
    compatHigh: string;
    compatMid: string;
    compatDiff: string;
    sharedTitle: string;
    shareTitle: string;
    shareSub: string;
    namePlaceholder: string;
    copyLinkBtn: string;
    copiedBtn: string;
  }
> = {
  ru: {
    friendDefault: "Друг",
    youLabel: "Ты",
    bannerTitle: (name, lead) => `${name} делится результатом теста (${lead})`,
    bannerSub: "Пройди 20 коротких пар, чтобы увидеть вашу совместимость, двойную диаграмму и общие профессии!",
    useSavedBtn: "Сравнить с моим прошлым результатом",
    clearFriendBtn: "Убрать сравнение",
    compatTitle: (name) => `Совместимость с пользователем «${name}»`,
    compatHigh: "Очень похожий склад ума — вам будет легко учиться и делать совместные проекты!",
    compatMid: "Отличный баланс: у вас есть общие интересы и сильные стороны, которые дополняют друг друга.",
    compatDiff: "Совсем разные суперсилы — в одной команде вы сможете закрыть противоположные задачи!",
    sharedTitle: "Общие профессии для вас двоих",
    shareTitle: "Сравнить результат с другом",
    shareSub: "Отправь ссылку другу — после теста он увидит вашу двойную диаграмму и общие специальности.",
    namePlaceholder: "Твоё имя (необязательно)",
    copyLinkBtn: "Скопировать ссылку",
    copiedBtn: "Ссылка скопирована!",
  },
  kk: {
    friendDefault: "Досың",
    youLabel: "Сен",
    bannerTitle: (name, lead) => `${name} тест нәтижесімен бөлісті (${lead})`,
    bannerSub: "Сәйкестік пайызын, қос диаграмманы және ортақ мамандықтарды көру үшін тесттен өт!",
    useSavedBtn: "Алдыңғы нәтижеммен салыстыру",
    clearFriendBtn: "Салыстыруды өшіру",
    compatTitle: (name) => `«${name}» профилімен сәйкестік`,
    compatHigh: "Ойлау жүйелерің өте ұқсас — бірге оқу және жоба жасау оңай болады!",
    compatMid: "Тамаша теңгерім: ортақ қызығушылықтар да, бір-бірін толықтыратын қырлар да бар.",
    compatDiff: "Мүлде бөлек қабілеттер — бір командада түрлі міндеттерді оңай жаба аласыңдар!",
    sharedTitle: "Екеуіңе ортақ мамандықтар",
    shareTitle: "Нәтижені досыңмен салыстыру",
    shareSub: "Сілтемені досыңа жібер — ол тест тапсырып, екеуіңнің қос диаграммаңды көреді.",
    namePlaceholder: "Есімің (міндетті емес)",
    copyLinkBtn: "Сілтемені көшіру",
    copiedBtn: "Сілтеме көшірілді!",
  },
  en: {
    friendDefault: "Friend",
    youLabel: "You",
    bannerTitle: (name, lead) => `${name} shared their career test (${lead})`,
    bannerSub: "Complete the 20 quick pairs to see your compatibility score, overlaid chart, and shared professions!",
    useSavedBtn: "Compare with my saved result",
    clearFriendBtn: "Clear comparison",
    compatTitle: (name) => `Profile match with ${name}`,
    compatHigh: "Very similar mindset — you’d thrive studying or building projects together!",
    compatMid: "Great balance: shared interests plus complementary strengths.",
    compatDiff: "Complementary superpowers — together you cover completely different roles on a team!",
    sharedTitle: "Best shared professions for both of you",
    shareTitle: "Compare results with a friend",
    shareSub: "Send a link to a friend — once they take the test, you’ll see an overlaid chart and shared careers.",
    namePlaceholder: "Your name (optional)",
    copyLinkBtn: "Copy compare link",
    copiedBtn: "Link copied!",
  },
};

function parseCompareSearch(search: string, defaultName: string): FriendProfile | null {
  try {
    const params = new URLSearchParams(search);
    const raw = params.get("compare");
    if (!raw) return null;
    const nums = raw.split("-").map((x) => Number(x));
    if (nums.length !== KLIMOV_KEYS.length || nums.some((n) => !Number.isFinite(n) || n < 0 || n > KLIMOV_MAX)) {
      return null;
    }
    const scores = {} as Record<KlimovType, number>;
    KLIMOV_KEYS.forEach((k, i) => {
      scores[k] = Math.round(nums[i]);
    });
    const name = (params.get("from") ?? "").trim().slice(0, 24) || defaultName;
    return { scores, name };
  } catch {
    return null;
  }
}

function klimovSimilarity(a: Record<KlimovType, number>, b: Record<KlimovType, number>): number {
  const maxDiff = KLIMOV_KEYS.length * KLIMOV_MAX;
  const totalDiff = KLIMOV_KEYS.reduce((acc, k) => acc + Math.abs(a[k] - b[k]), 0);
  return Math.max(0, Math.min(100, Math.round((1 - totalDiff / maxDiff) * 100)));
}

/** Картинка к паре: слева занятие «А», справа — «Б» */
const questionImage = (step: number) => `/test/q${String(step + 1).padStart(2, "0")}.svg`;
/** Иллюстрация с маскотом для ведущего типа личности */
const klimovImage = (type: KlimovType) => `/klimov/${type}.jpg`;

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

/** Рисует карточку результата теста 1080×1350 на Canvas и запускает скачивание PNG */
async function exportResultPng(opts: {
  leadType: KlimovType;
  scores: Record<KlimovType, number>;
  top: { p: Profession; match: number }[];
  verdict: string;
  lang: Lang;
  brand: string;
  topTitle: string;
}) {
  const { leadType, scores, top, verdict, lang, brand, topTitle } = opts;
  const theme = KLIMOV_THEME[leadType];
  const types = KLIMOV_TYPES_I18N[lang];
  const lead = types[leadType];

  const W = 1080;
  const H = 1350;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Фон
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, theme.from);
  bg.addColorStop(1, theme.to);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Белая внутренняя карточка
  const pad = 48;
  roundRect(ctx, pad, pad, W - pad * 2, H - pad * 2, 44);
  ctx.fillStyle = "#ffffff";
  ctx.fill();

  // Иллюстрация с маскотом сверху карточки
  const imgX = pad + 32;
  const imgY = pad + 32;
  const imgW = W - (pad + 32) * 2;
  const imgH = Math.round((imgW * 9) / 16);
  try {
    const img = await loadImage(klimovImage(leadType));
    ctx.save();
    roundRect(ctx, imgX, imgY, imgW, imgH, 28);
    ctx.clip();
    ctx.drawImage(img, imgX, imgY, imgW, imgH);
    ctx.restore();
  } catch {}

  // Бейдж типа и заголовок
  let y = imgY + imgH + 56;
  ctx.fillStyle = theme.from;
  ctx.font = "700 26px Inter, system-ui, sans-serif";
  ctx.fillText(`${brand.toUpperCase()}  ·  ${scores[leadType]} / ${KLIMOV_MAX}`, imgX, y);

  y += 56;
  ctx.fillStyle = "#14161f";
  ctx.font = "800 50px Inter, system-ui, sans-serif";
  ctx.fillText(lead.name, imgX, y);

  y += 38;
  ctx.fillStyle = "#5d6475";
  ctx.font = "500 24px Inter, system-ui, sans-serif";
  y = drawWrapped(ctx, verdict, imgX, y, imgW, 34, 2);

  // Горизонтальные полосы по 5 типам (слева) и топ-3 профессий (справа)
  y += 28;
  const colGap = 40;
  const leftW = 430;
  const rightX = imgX + leftW + colGap;
  const rightW = imgW - leftW - colGap;

  let ly = y;
  for (const k of KLIMOV_KEYS) {
    const s = scores[k];
    ctx.fillStyle = "#14161f";
    ctx.font = "600 22px Inter, system-ui, sans-serif";
    ctx.fillText(types[k].short, imgX, ly + 20);
    ctx.fillStyle = "#5d6475";
    ctx.textAlign = "right";
    ctx.fillText(`${s}/${KLIMOV_MAX}`, imgX + leftW, ly + 20);
    ctx.textAlign = "left";

    roundRect(ctx, imgX, ly + 30, leftW, 14, 7);
    ctx.fillStyle = "#e8eeff";
    ctx.fill();

    const fillW = Math.max(18, (s / KLIMOV_MAX) * leftW);
    roundRect(ctx, imgX, ly + 30, fillW, 14, 7);
    const barGrad = ctx.createLinearGradient(imgX, 0, imgX + leftW, 0);
    barGrad.addColorStop(0, KLIMOV_THEME[k].from);
    barGrad.addColorStop(1, KLIMOV_THEME[k].to);
    ctx.fillStyle = barGrad;
    ctx.fill();
    ly += 64;
  }

  // Топ-3 подходящие профессии справа
  let ry = y;
  ctx.fillStyle = "#14161f";
  ctx.font = "700 24px Inter, system-ui, sans-serif";
  ctx.fillText(topTitle, rightX, ry + 20);
  ry += 44;

  for (const { p, match } of top.slice(0, 3)) {
    roundRect(ctx, rightX, ry, rightW, 74, 18);
    ctx.fillStyle = "#f6f7fb";
    ctx.fill();
    ctx.fillStyle = "#14161f";
    ctx.font = "700 22px Inter, system-ui, sans-serif";
    const nameText = p.name.length > 26 ? `${p.name.slice(0, 25)}…` : p.name;
    ctx.fillText(nameText, rightX + 20, ry + 34);
    ctx.fillStyle = "#5d6475";
    ctx.font = "500 18px Inter, system-ui, sans-serif";
    ctx.fillText(sphereLabel(p.sphere, lang), rightX + 20, ry + 58);

    ctx.fillStyle = theme.from;
    ctx.font = "800 24px Inter, system-ui, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(`${match}%`, rightX + rightW - 20, ry + 45);
    ctx.textAlign = "left";
    ry += 88;
  }

  // Футер карточки
  const footY = H - pad - 34;
  ctx.fillStyle = "#5d6475";
  ctx.font = "600 24px Inter, system-ui, sans-serif";
  ctx.fillText("profatlas.me", imgX, footY);
  ctx.textAlign = "right";
  ctx.fillStyle = theme.from;
  ctx.fillText(brand, imgX + imgW, footY);
  ctx.textAlign = "left";

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) return;
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `profatlas-${leadType.toLowerCase()}.png`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawWrapped(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxW: number,
  lineH: number,
  maxLines: number,
): number {
  const words = text.split(" ");
  let line = "";
  let lines = 0;
  let curY = y;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxW && line) {
      lines++;
      if (lines >= maxLines) {
        ctx.fillText(`${line}…`, x, curY);
        return curY + lineH;
      }
      ctx.fillText(line, x, curY);
      curY += lineH;
      line = w;
    } else {
      line = test;
    }
  }
  if (line) {
    ctx.fillText(line, x, curY);
    curY += lineH;
  }
  return curY;
}

export function CareerTest() {
  const { lang, t } = useI18n();
  const cc = COMPARE_COPY[lang];
  const [answers, setAnswers] = useState<number[]>([]);
  const [step, setStep] = useState(0);
  const [exporting, setExporting] = useState(false);
  const [hover, setHover] = useState<{ step: number; side: number } | null>(null);
  const [friend, setFriend] = useState<FriendProfile | null>(null);
  const [savedAnswers, setSavedAnswers] = useState<number[] | null>(null);
  const [shareName, setShareName] = useState("");
  const [copied, setCopied] = useState(false);
  const hoverSide = hover?.step === step ? hover.side : null;
  const setHoverSide = (side: number | null) => setHover(side === null ? null : { step, side });
  const done = answers.length === TOTAL && step >= TOTAL;

  // Читаем ?compare= из URL и прошлый результат из localStorage после гидрации
  useEffect(() => {
    const parsed = parseCompareSearch(window.location.search, COMPARE_COPY[lang].friendDefault);
    /* eslint-disable react-hooks/set-state-in-effect -- чтение URL-параметров и localStorage после гидрации */
    if (parsed) setFriend(parsed);
    try {
      const raw = localStorage.getItem(LAST_RESULT_KEY);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr) && arr.length === TOTAL && arr.every((x) => x === 0 || x === 1)) {
          setSavedAnswers(arr);
        }
      }
    } catch {}
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [lang]);

  // Сохраняем завершённый результат в localStorage
  useEffect(() => {
    if (!done) return;
    try {
      localStorage.setItem(LAST_RESULT_KEY, JSON.stringify(answers));
      /* eslint-disable react-hooks/set-state-in-effect -- синхронизация сохранённого результата */
      setSavedAnswers(answers);
      /* eslint-enable react-hooks/set-state-in-effect */
    } catch {}
  }, [done, answers]);

  const result = useMemo(() => {
    if (!done) return null;
    const scores = klimovScores(answers);
    return {
      scores,
      top: matchByKlimov(scores).map((m) => ({ ...m, p: localizeProfession(m.p, lang) })),
      verdict: klimovVerdictI18n(scores, lang),
    };
  }, [done, answers, lang]);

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
    const friendLead = friend
      ? KLIMOV_KEYS.map((k) => [k, friend.scores[k]] as const).sort((a, b) => b[1] - a[1])[0][0]
      : null;
    return (
      <div className="mx-auto max-w-3xl space-y-4">
        {friend && friendLead && (
          <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-semibold">
                {cc.bannerTitle(friend.name, klimovTypes[friendLead].name)}
              </div>
              <button
                type="button"
                onClick={() => setFriend(null)}
                className="text-xs text-muted underline hover:text-foreground"
              >
                {cc.clearFriendBtn}
              </button>
            </div>
            <p className="mt-1 text-muted">{cc.bannerSub}</p>
            {savedAnswers && (
              <button
                type="button"
                onClick={() => {
                  setAnswers(savedAnswers);
                  setStep(TOTAL);
                }}
                className="mt-3 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-white transition hover:opacity-90"
              >
                {cc.useSavedBtn}
              </button>
            )}
          </div>
        )}
        <div className="rounded-3xl border border-line bg-card p-5 sm:p-8">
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
      </div>
    );
  }

  const sorted = KLIMOV_KEYS.map((k) => [k, result.scores[k]] as const).sort((a, b) => b[1] - a[1]);
  const leadType = sorted[0][0];
  const lead = klimovTypes[leadType];
  const second = klimovTypes[sorted[1][0]];

  async function handleDownload() {
    if (!result || exporting) return;
    setExporting(true);
    try {
      await exportResultPng({
        leadType,
        scores: result.scores,
        top: result.top,
        verdict: result.verdict,
        lang,
        brand: t.brand,
        topTitle: t.test.cardTopMatches,
      });
    } finally {
      setExporting(false);
    }
  }

  async function handleCopyCompareLink() {
    if (!result) return;
    const code = KLIMOV_KEYS.map((k) => result.scores[k]).join("-");
    const url = new URL("/test", window.location.origin);
    url.searchParams.set("compare", code);
    if (shareName.trim()) url.searchParams.set("from", shareName.trim().slice(0, 24));
    try {
      await navigator.clipboard.writeText(url.toString());
    } catch {
      const inp = document.createElement("input");
      inp.value = url.toString();
      document.body.appendChild(inp);
      inp.select();
      document.execCommand("copy");
      inp.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  const friendCompat = friend ? klimovSimilarity(result.scores, friend.scores) : null;
  const sharedProfessions = friend
    ? matchByKlimov(
        KLIMOV_KEYS.reduce(
          (acc, k) => {
            acc[k] = (result.scores[k] + friend.scores[k]) / 2;
            return acc;
          },
          {} as Record<KlimovType, number>,
        ),
      )
        .slice(0, 4)
        .map((m) => ({ ...m, p: localizeProfession(m.p, lang) }))
    : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">{t.test.resultTitle}</h1>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleDownload}
            disabled={exporting}
            className="rounded-xl bg-accent px-4 py-2 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-60"
          >
            {exporting ? t.test.downloadingCard : t.test.downloadCard}
          </button>
          <button onClick={restart} className="rounded-xl border border-line px-4 py-2 text-sm hover:border-accent">
            {t.test.restart}
          </button>
        </div>
      </div>

      {friend && friendCompat !== null && (
        <section className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-sm font-semibold">{cc.compatTitle(friend.name)}</div>
              <p className="mt-1 text-sm text-muted">
                {friendCompat >= 75 ? cc.compatHigh : friendCompat >= 50 ? cc.compatMid : cc.compatDiff}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-2xl bg-card px-4 py-2 text-2xl font-extrabold text-amber-600 dark:text-amber-400">
                {friendCompat}%
              </span>
              <button
                type="button"
                onClick={() => setFriend(null)}
                className="text-xs text-muted underline hover:text-foreground"
              >
                {cc.clearFriendBtn}
              </button>
            </div>
          </div>

          {sharedProfessions.length > 0 && (
            <div className="mt-4">
              <div className="text-xs font-semibold uppercase tracking-wide text-muted">{cc.sharedTitle}</div>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {sharedProfessions.map(({ p, match }) => (
                  <Link
                    key={p.slug}
                    href={`/professions/${p.slug}`}
                    className="flex items-center justify-between gap-2 rounded-xl border border-line bg-card px-3 py-2 text-sm transition hover:border-accent"
                  >
                    <span className="truncate font-medium">{p.name}</span>
                    <span className="shrink-0 font-semibold text-accent">{match}%</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="min-w-0 rounded-2xl border border-line bg-card p-4 sm:p-5">
          <h2 className="font-semibold">{t.test.inclinationsTitle}</h2>
          <Radar scores={result.scores} friendScores={friend?.scores} friendName={friend?.name} youLabel={cc.youLabel} />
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
            <Image
              src={klimovImage(leadType)}
              alt={lead.name}
              width={1280}
              height={720}
              unoptimized
              className="aspect-video w-full object-cover"
            />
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
        </section>

        <section className="min-w-0 space-y-5 rounded-2xl border border-line bg-card p-4 sm:p-5">
          <div>
            <h2 className="font-semibold">{t.test.whyFitsTitle}</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>
                <b className="text-foreground">{lead.name}:</b> {lead.about}
              </li>
              <li>
                <b className="text-foreground">{second.name}:</b> {second.about}
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold">{t.test.matchingProfessions}</h2>
            <ul className="mt-3 space-y-2">
              {result.top.map(({ p, match }) => {
                const types = (PROFESSION_KLIMOV[p.slug] ?? []).map((k) => klimovTypes[k].short).join(" · ");
                return (
                  <li key={p.slug}>
                    <Link
                      href={`/professions/${p.slug}`}
                      className="flex items-center gap-3 overflow-hidden rounded-xl border border-line pr-4 transition hover:border-accent hover:shadow"
                    >
                      <SphereArt sphere={p.sphere} seed={p.slug} className="h-14 w-20 shrink-0" />
                      <span className="min-w-0 flex-1 py-2">
                        <span className="font-medium">{p.name}</span>
                        <span className="block truncate text-xs text-muted">
                          {sphereLabel(p.sphere, lang)}
                          {types ? ` · ${types}` : ""}
                        </span>
                      </span>
                      <span className="shrink-0 text-sm font-semibold text-accent">{match}%</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-xl border border-line bg-background p-4 text-sm">
            <h3 className="font-semibold">{cc.shareTitle}</h3>
            <p className="mt-1 text-xs text-muted">{cc.shareSub}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <input
                type="text"
                value={shareName}
                onChange={(e) => setShareName(e.target.value)}
                placeholder={cc.namePlaceholder}
                maxLength={24}
                className="min-w-0 flex-1 rounded-xl border border-line bg-card px-3 py-2 text-sm outline-none focus:border-accent"
              />
              <button
                type="button"
                onClick={handleCopyCompareLink}
                className="shrink-0 rounded-xl bg-accent px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
              >
                {copied ? cc.copiedBtn : cc.copyLinkBtn}
              </button>
            </div>
          </div>

          <div className="rounded-xl bg-accent-soft p-4 text-sm">
            <h3 className="font-semibold">{t.test.nextStepsTitle}</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
              {t.test.nextSteps.map((stepText) => (
                <li key={stepText}>{stepText}</li>
              ))}
            </ul>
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

/** Пятиугольная диаграмма склонностей (поддерживает наложение профиля друга) */
function Radar({
  scores,
  friendScores,
  friendName,
  youLabel,
}: {
  scores: Record<KlimovType, number>;
  friendScores?: Record<KlimovType, number>;
  friendName?: string;
  youLabel: string;
}) {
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
      <div className="flex w-full max-w-[17rem] shrink-0 flex-col items-center">
        <svg viewBox="-18 -6 256 232" className="w-full">
          {[0.25, 0.5, 0.75, 1].map((r) => (
            <polygon key={r} points={poly(() => r)} fill="none" stroke="var(--line)" />
          ))}
          {KLIMOV_KEYS.map((_, i) => {
            const [x, y] = pt(i, 1);
            return <line key={i} x1={C} y1={C} x2={x} y2={y} stroke="var(--line)" />;
          })}
          {friendScores && (
            <polygon
              points={poly((i) => Math.max(0.04, friendScores[KLIMOV_KEYS[i]] / KLIMOV_MAX))}
              fill="#f59e0b"
              fillOpacity={0.18}
              stroke="#f59e0b"
              strokeWidth={2}
              strokeDasharray="4 3"
              strokeLinejoin="round"
            />
          )}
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
        {friendScores && (
          <div className="mt-1 flex items-center gap-4 text-xs text-muted">
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-accent" />
              {youLabel}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
              {friendName}
            </span>
          </div>
        )}
      </div>
      <div className="min-h-[5rem] flex-1 text-sm">
        {h && hover ? (
          <div key={hover} className="fade-up">
            <div className="font-semibold" style={{ color: textColor(KLIMOV_THEME[hover]) }}>
              {h.name}: {t.test.ofMax(scores[hover], KLIMOV_MAX)}
              {friendScores ? ` · ${friendName}: ${friendScores[hover]}` : ""}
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
