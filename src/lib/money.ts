const NBSP = " ";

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

/** Знак валюты; для валют не из списка (USD, EUR в вакансиях) — свой знак или код */
export function currencySign(code: string): string {
  return CURRENCIES[code as CurrencyCode]?.sign ?? ({ USD: "$", EUR: "€" } as Record<string, string>)[code] ?? code;
}

const int = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 });
const mln = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 2 });

/**
 * Сумма для людей в валюте currency.
 * От миллиона — «1,25 млн ₸» (до двух знаков после запятой, лишние нули не пишем: «2 млн ₸»).
 * Меньше миллиона — «450 тыс. ₸» (short, по умолчанию) или полным числом «450 000 ₸».
 * Совсем маленькие суммы (манаты, лари, белорусские рубли) — всегда полным числом: «1 200 ₼», а не «1 тыс. ₼».
 * sign: false — без знака валюты, когда она уже понятна из подписи.
 */
export function formatMoney(
  amount: number,
  currency: string,
  opts: { short?: boolean; sign?: boolean } = {},
): string {
  const { short = true, sign = true } = opts;
  const cur = sign ? `${NBSP}${currencySign(currency)}` : "";
  // 999 600 при округлении до тысяч дал бы «1 000 тыс.» — такие суммы уже пишем в миллионах
  if (Math.round(amount / 1000) >= 1000) return `${mln.format(amount / 1_000_000)}${NBSP}млн${cur}`;
  if (short && amount >= 10_000) return `${int.format(Math.round(amount / 1000))}${NBSP}тыс.${cur}`;
  // небольшие суммы округляем до десятков, чтобы оценка не выглядела точнее, чем она есть
  return `${int.format(amount >= 1000 ? Math.round(amount / 10) * 10 : Math.round(amount))}${cur}`;
}
