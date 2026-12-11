import type { Lang } from "./lang";

const NBSP = "\u00A0";

/** Коды валют hh (белорусский рубль у hh — BYR, российский — RUR) */
export type CurrencyCode = "KZT" | "RUR" | "UZS" | "KGS" | "BYR" | "AZN" | "GEL";

export const CURRENCIES: Record<CurrencyCode, { sign: string; /** «в тенге», «в рублях» */ inName: string }> = {
  KZT: { sign: "₸", inName: "в тенге" },
  RUR: { sign: "₽", inName: "в рублях" },
  UZS: { sign: "сум", inName: "в сумах" },
  KGS: { sign: "сом", inName: "в сомах" },
  BYR: { sign: "Br", inName: "в белорусских рублях" },
  AZN: { sign: "₼", inName: "в манатах" },
  GEL: { sign: "₾", inName: "в лари" },
};

export const CURRENCY_IN_NAME: Record<Lang, Record<CurrencyCode, string>> = {
  ru: {
    KZT: "в тенге",
    RUR: "в рублях",
    UZS: "в сумах",
    KGS: "в сомах",
    BYR: "в белорусских рублях",
    AZN: "в манатах",
    GEL: "в лари",
  },
  kk: {
    KZT: "теңгемен",
    RUR: "рубльмен",
    UZS: "суммен",
    KGS: "соммен",
    BYR: "беларусь рублімен",
    AZN: "манатпен",
    GEL: "ларимен",
  },
  en: {
    KZT: "in KZT",
    RUR: "in RUB",
    UZS: "in UZS",
    KGS: "in KGS",
    BYR: "in BYN",
    AZN: "in AZN",
    GEL: "in GEL",
  },
};

/** Знак валюты; для валют не из списка (USD, EUR в вакансиях) — свой знак или код */
export function currencySign(code: string): string {
  return CURRENCIES[code as CurrencyCode]?.sign ?? ({ USD: "$", EUR: "€" } as Record<string, string>)[code] ?? code;
}

const INT_FMT: Record<Lang, Intl.NumberFormat> = {
  ru: new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 }),
  kk: new Intl.NumberFormat("kk-KZ", { maximumFractionDigits: 0 }),
  en: new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }),
};

const MLN_FMT: Record<Lang, Intl.NumberFormat> = {
  ru: new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 2 }),
  kk: new Intl.NumberFormat("kk-KZ", { maximumFractionDigits: 2 }),
  en: new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }),
};

const UNITS: Record<Lang, { m: string; k: string }> = {
  ru: { m: "млн", k: "тыс." },
  kk: { m: "млн", k: "мың" },
  en: { m: "M", k: "k" },
};

/**
 * Сумма для людей в валюте currency с учётом выбранного языка.
 */
export function formatMoney(
  amount: number,
  currency: string,
  opts: { short?: boolean; sign?: boolean; lang?: Lang } = {},
): string {
  const { short = true, sign = true, lang = "ru" } = opts;
  const cur = sign ? `${NBSP}${currencySign(currency)}` : "";
  const u = UNITS[lang];
  if (Math.round(amount / 1000) >= 1000) {
    return lang === "en"
      ? `${MLN_FMT[lang].format(amount / 1_000_000)}${u.m}${cur}`
      : `${MLN_FMT[lang].format(amount / 1_000_000)}${NBSP}${u.m}${cur}`;
  }
  if (short && amount >= 10_000) {
    return lang === "en"
      ? `${INT_FMT[lang].format(Math.round(amount / 1000))}${u.k}${cur}`
      : `${INT_FMT[lang].format(Math.round(amount / 1000))}${NBSP}${u.k}${cur}`;
  }
  return `${INT_FMT[lang].format(amount >= 1000 ? Math.round(amount / 10) * 10 : Math.round(amount))}${cur}`;
}
