import { cacheLife } from "next/cache";
import { FALLBACK_RATES, type Place, type Rates, rate } from "@/data/cities";
import { hhQuery } from "@/data/hh-queries";
import { currencySign } from "./money";

type HHSalary = {
  from: number | null;
  to: number | null;
  currency: string;
  /** true — до вычета налогов, false — «на руки» */
  gross?: boolean | null;
  /** За какой период указана сумма: MONTH, SHIFT, HOUR, FLY_IN_FLY_OUT… (только в salary_range) */
  mode?: { id: string; name: string } | null;
} | null;

type HHVacancy = {
  id: string;
  name: string;
  alternate_url: string;
  salary?: HHSalary;
  salary_range?: HHSalary;
  employer?: { name?: string; alternate_url?: string };
  experience?: { name?: string };
  published_at?: string;
};

export type VacancyItem = {
  id: string;
  name: string;
  url: string;
  employer: string;
  salary: string | null;
  experience: string | null;
  publishedAt: string | null;
};

export type VacancyStats =
  | {
      ok: true;
      /** Сколько всего вакансий нашёл hh по запросу */
      found: number;
      /** По скольким последним вакансиям считаем зарплаты и работодателей (не больше 100) */
      sampled: number;
      /** Сколько из них дали месячную зарплату, вошедшую в расчёт (в валюте страны или пересчитанную в неё) */
      withSalary: number;
      /** Из вошедших в расчёт: сумма указана «на руки» */
      netCount: number;
      /** Из вошедших в расчёт: сумма указана до вычета налогов */
      grossCount: number;
      /** Зарплата указана, но не за месяц (за смену, час, вахту) или в неизвестной валюте — в расчёт не входит */
      skippedSalary: number;
      /** Из вошедших в расчёт: сумма была в другой валюте и пересчитана в валюту страны по курсу hh */
      convertedCount: number;
      /** Валюта, в которой посчитаны avg/median/min/max — валюта выбранной страны */
      currency: string;
      avgSalary: number | null;
      medianSalary: number | null;
      minSalary: number | null;
      maxSalary: number | null;
      topEmployers: { name: string; count: number }[];
      vacancies: VacancyItem[];
      searchUrl: string;
      /** Когда данные получены с hh */
      fetchedAt: string;
    }
  | { ok: false; reason: "no_token" | "no_query" | "error"; message: string; searchUrl: string | null };

const API = "https://api.hh.ru";

/** Форматы работы hh для «на месте работодателя»: всё, кроме полностью удалённой */
const ONSITE_FORMATS = ["ON_SITE", "HYBRID", "FIELD_WORK"];

/**
 * Где ищем: areaId — регион hh (город или страна целиком), null — без ограничения по региону.
 * remote — только удалённые вакансии, иначе только «на месте работодателя».
 */
function applyScope(u: URL, areaId: string | null, remote: boolean) {
  if (areaId) u.searchParams.set("area", areaId);
  for (const f of remote ? ["REMOTE"] : ONSITE_FORMATS) u.searchParams.append("work_format", f);
}

/** Ссылка на тот же поиск на сайте hh страны (hh.kz, hh.ru, rabota.by…) — с тем же запросом и поиском только по названию */
export function hhSearchUrl(query: string, areaId: string | null, remote: boolean, site: string) {
  const u = new URL(`https://${site}/search/vacancy`);
  u.searchParams.set("text", query);
  applyScope(u, areaId, remote);
  u.searchParams.set("search_field", "name");
  u.searchParams.set("order_by", "publication_time");
  return u.toString();
}

function fmt(n: number) {
  return new Intl.NumberFormat("ru-RU").format(Math.round(n));
}

const MODE_TEXT: Record<string, string> = {
  SHIFT: "за смену",
  HOUR: "в час",
  FLY_IN_FLY_OUT: "за вахту",
  SERVICE: "за услугу",
};

/** Зарплата так, как её указал работодатель, с периодом и пометкой о налогах */
function salaryText(s: HHSalary): string | null {
  if (!s || (!s.from && !s.to)) return null;
  const cur = currencySign(s.currency);
  const sum =
    s.from && s.to ? `${fmt(s.from)} – ${fmt(s.to)} ${cur}` : s.from ? `от ${fmt(s.from)} ${cur}` : `до ${fmt(s.to!)} ${cur}`;
  const mode = s.mode && s.mode.id !== "MONTH" ? ` ${MODE_TEXT[s.mode.id] ?? s.mode.name.toLowerCase()}` : "";
  const tax = s.gross === true ? ", до вычета налогов" : s.gross === false ? ", на руки" : "";
  return sum + mode + tax;
}

/** Суммы вне этого диапазона за месяц (в тенге) — почти всегда опечатки (лишний или пропущенный ноль) */
const MIN_MONTHLY_KZT = 50_000;
const MAX_MONTHLY_KZT = 20_000_000;

/**
 * Справочник валют hh — для пересчёта зарплат в другой валюте (удалёнка в рублях, долларах)
 * и оценок из базы (они в тенге) в валюту выбранной страны.
 */
export async function getRates(): Promise<Rates | null> {
  "use cache";
  try {
    const res = await fetch(`${API}/dictionaries`, {
      headers: { "HH-User-Agent": process.env.HH_USER_AGENT || "ProfessionAtlas/1.0" },
    });
    if (!res.ok) {
      cacheLife("minutes");
      return null;
    }
    const data = (await res.json()) as { currency?: { code: string; rate: number }[] };
    cacheLife("days");
    return Object.fromEntries((data.currency ?? []).filter((c) => c.rate > 0).map((c) => [c.code, c.rate]));
  } catch {
    cacheLife("minutes");
    return null;
  }
}

/**
 * Месячная зарплата в валюте currency: середина вилки, а если указана одна граница — она.
 * Другие валюты пересчитываем по курсу hh.
 * null — зарплата не указана, не за месяц, в неизвестной валюте или выглядит как опечатка.
 */
function monthlyIn(s: HHSalary, currency: string, rates: Rates): number | null {
  if (!s) return null;
  if (s.mode && s.mode.id !== "MONTH") return null;
  const raw = s.from && s.to ? (s.from + s.to) / 2 : (s.from ?? s.to ?? null);
  if (!raw) return null;
  const toKzt = rate(rates, s.currency, "KZT");
  const toTarget = rate(rates, s.currency, currency);
  if (!toKzt || !toTarget) return null;
  const kzt = raw * toKzt;
  if (kzt < MIN_MONTHLY_KZT || kzt > MAX_MONTHLY_KZT) return null;
  return raw * toTarget;
}

function median(sorted: number[]): number | null {
  const n = sorted.length;
  if (!n) return null;
  return n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
}

/** hh отвечает 429 при всплеске запросов (например, при сборе сводки по городу) — ждём и пробуем ещё раз */
async function fetchWithRetry(url: URL, init: RequestInit, attempts = 5): Promise<Response> {
  for (let i = 1; ; i++) {
    const res = await fetch(url, init);
    if (i >= attempts || (res.status !== 429 && res.status < 500)) return res;
    const retryAfter = Number(res.headers.get("retry-after"));
    const delay = retryAfter > 0 ? Math.min(retryAfter, 10) * 1000 : 700 * 2 ** (i - 1) + Math.random() * 500;
    await new Promise((r) => setTimeout(r, delay));
  }
}

/**
 * Ищет вакансии на hh и считает статистику по последним 100 вакансиям.
 * currency — в какой валюте считать зарплаты, site — сайт hh страны (для ссылок и параметра host).
 * С 2025 года API hh отдаёт вакансии только авторизованным приложениям —
 * нужен токен приложения (HH_ACCESS_TOKEN), см. README.
 */
export async function getVacancyStats(
  query: string,
  areaId: string | null,
  remote: boolean,
  currency: string,
  site: string,
): Promise<VacancyStats> {
  "use cache";

  const searchUrl = hhSearchUrl(query, areaId, remote, site);
  const token = process.env.HH_ACCESS_TOKEN;
  if (!token) {
    cacheLife("minutes");
    return {
      ok: false,
      reason: "no_token",
      message: "Не задан HH_ACCESS_TOKEN — показываем оценку по встроенной базе.",
      searchUrl,
    };
  }

  const url = new URL(`${API}/vacancies`);
  url.searchParams.set("text", query);
  applyScope(url, areaId, remote);
  url.searchParams.set("per_page", "100");
  url.searchParams.set("search_field", "name");
  url.searchParams.set("order_by", "publication_time");
  url.searchParams.set("host", site);

  try {
    const res = await fetchWithRetry(url, {
      headers: {
        "HH-User-Agent": process.env.HH_USER_AGENT || "ProfessionAtlas/1.0",
        Authorization: `Bearer ${token}`,
      },
    });
    if (!res.ok) {
      // ошибки (лимиты, сбои) не держим в кэше долго
      cacheLife("minutes");
      return {
        ok: false,
        reason: "error",
        message: `${site} ответил ошибкой ${res.status}`,
        searchUrl,
      };
    }
    cacheLife("market");
    const data = (await res.json()) as { found: number; items: HHVacancy[] };
    // курсы hh кэшируются на сутки; если справочник не ответил — запасные курсы
    const rates = (await getRates()) ?? FALLBACK_RATES;

    const points: number[] = [];
    let netCount = 0;
    let grossCount = 0;
    let skippedSalary = 0;
    let convertedCount = 0;
    const employers = new Map<string, number>();
    for (const v of data.items) {
      // salary_range — новое поле hh (с периодом оплаты), salary — старое
      const s = v.salary_range ?? v.salary ?? null;
      const p = monthlyIn(s, currency, rates);
      if (p !== null) {
        points.push(p);
        if (s?.currency !== currency) convertedCount++;
        if (s?.gross === true) grossCount++;
        else if (s?.gross === false) netCount++;
      } else if (s && (s.from || s.to)) {
        skippedSalary++;
      }
      const e = v.employer?.name;
      if (e) employers.set(e, (employers.get(e) ?? 0) + 1);
    }
    points.sort((a, b) => a - b);
    const avg = points.length ? points.reduce((a, b) => a + b, 0) / points.length : null;
    const med = median(points);

    return {
      ok: true,
      found: data.found,
      sampled: data.items.length,
      withSalary: points.length,
      netCount,
      grossCount,
      skippedSalary,
      convertedCount,
      currency,
      avgSalary: avg === null ? null : Math.round(avg),
      medianSalary: med === null ? null : Math.round(med),
      minSalary: points[0] ?? null,
      maxSalary: points.at(-1) ?? null,
      topEmployers: [...employers.entries()]
        .filter(([, count]) => count > 1)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 8)
        .map(([name, count]) => ({ name, count })),
      vacancies: data.items.slice(0, 10).map((v) => ({
        id: v.id,
        name: v.name,
        url: v.alternate_url,
        employer: v.employer?.name ?? "—",
        salary: salaryText(v.salary_range ?? v.salary ?? null),
        experience: v.experience?.name ?? null,
        publishedAt: v.published_at ?? null,
      })),
      searchUrl,
      fetchedAt: new Date().toISOString(),
    };
  } catch (e) {
    cacheLife("minutes");
    return {
      ok: false,
      reason: "error",
      message: e instanceof Error ? e.message : "Сеть недоступна",
      searchUrl,
    };
  }
}

/** Статистика по профессии атласа: берёт проверенный запрос из HH_QUERIES */
export async function getProfessionVacancies(slug: string, place: Place): Promise<VacancyStats> {
  const q = hhQuery(slug);
  if (q.query === null) return { ok: false, reason: "no_query", message: q.reason, searchUrl: null };
  return getVacancyStats(q.query, place.areaId, place.format === "remote", place.currency, place.country.site);
}
