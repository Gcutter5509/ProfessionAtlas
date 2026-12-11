import { getPlace } from "@/data/cities";
import { KLIMOV_KEYS, KLIMOV_MAX, type KlimovType } from "@/data/klimov";
import { getProfession, type Profession } from "@/data/professions";
import {
  fallbackProfession,
  fallbackTest,
  freeProfessionPrompt,
  getModel,
  professionPrompt,
  testPrompt,
} from "@/lib/ai";
import { generateCached, pauseAfterError } from "@/lib/ai-cache";
import { getProfessionVacancies, getRates } from "@/lib/hh";
import { type Lang, parseLang } from "@/lib/lang";
import { typoMarkdown } from "@/lib/typograf";

type PlaceParams = { country?: string; city?: string; format?: string; lang?: string };
type Body =
  | ({ kind: "profession"; slug: string } & PlaceParams)
  | ({ kind: "free"; name: string } & PlaceParams)
  | ({ kind: "test"; scores: Record<KlimovType, number>; slugs: string[] } & PlaceParams);

/** Ответ — Markdown; для русского применяем русскую типографику */
function plain(text: string, lang: Lang = "ru", status = 200) {
  const out = lang === "ru" ? typoMarkdown(text) : text;
  return new Response(out, { status, headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

const ERR_MSG: Record<Lang, { bad: string; notFound: string; enterName: string; noProfs: string; unknown: string; paused: string }> = {
  ru: {
    bad: "Некорректный запрос",
    notFound: "Профессия не найдена",
    enterName: "Введите название профессии",
    noProfs: "Нет профессий для объяснения",
    unknown: "Неизвестный тип запроса",
    paused: "*ИИ сейчас недоступен — показана справка из базы.*",
  },
  kk: {
    bad: "Қате сұрау",
    notFound: "Мамандық табылмады",
    enterName: "Мамандық атауын енгізіңіз",
    noProfs: "Түсіндіретін мамандықтар жоқ",
    unknown: "Белгісіз сұрау түрі",
    paused: "*ЖИ қазір қолжетімсіз — базадан анықтама көрсетілді.*",
  },
  en: {
    bad: "Invalid request",
    notFound: "Career not found",
    enterName: "Please enter a career name",
    noProfs: "No careers to explain",
    unknown: "Unknown request type",
    paused: "*AI is temporarily unavailable — showing database summary.*",
  },
};

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return plain("Некорректный запрос", "ru", 400);
  }
  const lang = parseLang(body.lang);
  const msg = ERR_MSG[lang];
  const place = getPlace(body.country, body.city, body.format, (await getRates()) ?? undefined);

  let prompt: string;
  let fallback: string;

  if (body.kind === "profession") {
    const p = getProfession(body.slug);
    if (!p) return plain(msg.notFound, lang, 404);
    const stats = await getProfessionVacancies(p.slug, place);
    prompt = professionPrompt(p, place, stats, lang);
    fallback = fallbackProfession(p, place, lang);
  } else if (body.kind === "free") {
    const name = String(body.name ?? "").trim().replace(/\s+/g, " ").toLowerCase().slice(0, 80);
    if (name.length < 2) return plain(msg.enterName, lang, 400);
    prompt = freeProfessionPrompt(name, place, lang);
    fallback =
      lang === "en"
        ? `## ${name}\n\nTry searching for a similar career in the catalog.\n\n*AI guide is unavailable (GOOGLE_GENERATIVE_AI_API_KEY).*`
        : lang === "kk"
          ? `## ${name}\n\nКаталогтан ұқсас мамандықты іздеп көр.\n\n*ЖИ-сипаттама қолжетімсіз (GOOGLE_GENERATIVE_AI_API_KEY).*`
          : `## ${name}\n\nПопробуй найти похожую профессию в каталоге.\n\n*ИИ-описание недоступно: на сервере не настроен ключ ИИ (GOOGLE_GENERATIVE_AI_API_KEY).*`;
  } else if (body.kind === "test") {
    const scores = Object.fromEntries(
      KLIMOV_KEYS.map((t) => [t, Math.max(0, Math.min(KLIMOV_MAX, Math.round(Number(body.scores?.[t]) || 0)))]),
    ) as Record<KlimovType, number>;
    const top = (body.slugs ?? [])
      .slice(0, 8)
      .map(getProfession)
      .filter((p): p is Profession => Boolean(p));
    if (!top.length) return plain(msg.noProfs, lang, 400);
    prompt = testPrompt(scores, top, place, lang);
    fallback = fallbackTest(scores, top, lang);
  } else {
    return plain(msg.unknown, lang, 400);
  }

  if (!getModel()) return plain(fallback, lang);

  try {
    return plain(await generateCached(prompt, lang), lang);
  } catch (error) {
    if (error instanceof Error && error.name === "AiPausedError") {
      // пауза после отказа провайдера — сразу отдаём справку, без запроса к ИИ
    } else {
      console.error("AI error:", error);
      pauseAfterError(error);
    }
    return plain(fallback.replace(/\*[^*\n]*GOOGLE_GENERATIVE_AI_API_KEY[^*\n]*\*/, msg.paused), lang);
  }
}
