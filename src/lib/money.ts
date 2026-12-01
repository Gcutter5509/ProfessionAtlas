const NBSP = " ";

const int = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 });
const mln = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 2 });

/**
 * Сумма в тенге для людей.
 * От миллиона — «1,25 млн ₸» (до двух знаков после запятой, лишние нули не пишем: «2 млн ₸»).
 * Меньше миллиона — «450 тыс. ₸» (short, по умолчанию) или полным числом «450 000 ₸».
 * sign: false — без «₸», когда валюта уже понятна из подписи.
 */
export function formatKzt(tenge: number, opts: { short?: boolean; sign?: boolean } = {}): string {
  const { short = true, sign = true } = opts;
  const cur = sign ? `${NBSP}₸` : "";
  // 999 600 при округлении до тысяч дал бы «1 000 тыс.» — такие суммы уже пишем в миллионах
  if (Math.round(tenge / 1000) >= 1000) return `${mln.format(tenge / 1_000_000)}${NBSP}млн${cur}`;
  if (short) return `${int.format(Math.round(tenge / 1000))}${NBSP}тыс.${cur}`;
  return `${int.format(Math.round(tenge))}${cur}`;
}
