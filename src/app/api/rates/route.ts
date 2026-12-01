import { FALLBACK_RATES } from "@/data/cities";
import { getRates } from "@/lib/hh";

/** Курсы валют hh (единиц валюты за 1 рубль) — для пересчёта оценок зарплат в валюту страны на клиенте */
export async function GET() {
  return Response.json((await getRates()) ?? FALLBACK_RATES);
}
