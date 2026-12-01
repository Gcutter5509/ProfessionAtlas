import { formatStudy, type Profession } from "@/data/professions";
import { KLIMOV_MAX, KLIMOV_TYPES, type KlimovType, PROFESSION_KLIMOV, klimovVerdict } from "@/data/klimov";
import type { Place } from "@/data/cities";
import type { VacancyStats } from "./hh";
import { estimate } from "@/data/cities";
import { CURRENCIES, formatMoney } from "./money";
import { google } from "@ai-sdk/google";
import type { LanguageModel } from "ai";

/**
 * Выбор модели:
 * 1) GOOGLE_GENERATIVE_AI_API_KEY — бесплатный Gemini API (ключ из Google AI Studio);
 * 2) иначе Vercel AI Gateway (AI_GATEWAY_API_KEY или OIDC на Vercel).
 */
export function getModel(): LanguageModel | null {
  if (process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
    return google(process.env.GEMINI_MODEL || "gemini-flash-latest");
  }
  if (process.env.AI_GATEWAY_API_KEY || process.env.VERCEL_OIDC_TOKEN) {
    return process.env.AI_MODEL || "anthropic/claude-sonnet-5.5";
  }
  return null;
}

export const SYSTEM = `Ты — дружелюбный профориентолог для выпускников школ (15–18 лет). Страна школьника указана в запросе.
Пиши по-русски, простым живым языком, обращайся на «ты».
Опирайся на реалии страны школьника: её систему поступления и экзамены (в Казахстане — ЕНТ, гранты, колледжи ТиПО, вузы РК; в других странах — их аналоги), местные вузы, колледжи, компании и зарплаты в валюте этой страны.
Не выдумывай цифры, названия, источники и статистику. Если не уверен — дай диапазон и пометь его как примерный, а если данных нет, так и скажи.
Форматируй ответ в Markdown: заголовки «## », списки «- », выделение **жирным**. Не используй таблицы и эмодзи.

Текст должен звучать как написанный человеком, а не языковой моделью:
- Не используй слова и обороты: погружаться, задействовать, многогранный, важно отметить, стоит подчеркнуть, играет ключевую роль, безусловно, несомненно, в современном мире, раскрыть потенциал, мощный инструмент, комплексный подход, уникальная возможность, значительный вклад, глубокое понимание, целостный, всеобъемлющий, динамичный, беспрецедентный. Пиши простыми глаголами и конкретными фактами.
- Без вступлений-разгонов и ритуальных концовок: никаких «Давай разберёмся», «Итак», «В заключение», «Подводя итог», «Надеюсь, это было полезно», «Отличный вопрос». Начинай сразу с сути, заканчивай содержательной мыслью.
- Не раздувай значимость («это открывает огромные перспективы») и не пиши рекламным тоном. Вместо оценок вроде «впечатляющий» дай конкретный факт.
- Не пиши «эксперты считают» без источника и не используй конструкции «Это не просто X, это Y».
- Не делай по три однородных пункта или эпитета подряд по привычке: бери столько, сколько нужно по смыслу.
- Не начинай каждый пункт списка с жирного слова и двоеточия. Где мысль связная, пиши абзацем, а не списком.
- Не пересказывай заголовок первой фразой раздела и не повторяй одну мысль в разных разделах.
- Тире ставь только там, где оно действительно нужно; чаще подойдёт запятая, точка или двоеточие.
- Варьируй длину предложений, короткое после длинного — это нормально.`;

/** Оценка из базы (тыс. тенге, уровень Алматы) — в валюте места */
function fmtK(place: Place, base: number) {
  return formatMoney(estimate(place, base), place.currency);
}

/** Кто и где ищет работу — строка для промпта */
function placeLine(place: Place): string {
  const country = `Страна школьника: ${place.country.name}.`;
  if (place.format === "remote") {
    return `${country} Он смотрит удалённую работу: вакансии из всех стран, где работает hh, город не важен.`;
  }
  if (place.areaId === place.country.id) return `${country} Он готов работать в любом городе страны: данные по всей стране.`;
  return `${country} Город: ${place.name}.`;
}

function vacancyFacts(stats: VacancyStats, place: Place): string {
  if (!stats.ok) {
    const why = stats.reason === "no_query" ? stats.message : `данные ${place.country.site} сейчас недоступны.`;
    return `Данных о вакансиях нет: ${why} Не называй число вакансий и не ссылайся на hh.`;
  }
  const salary =
    stats.medianSalary !== null && stats.withSalary >= 5
      ? `медиана месячной зарплаты ${formatMoney(stats.medianSalary, stats.currency)} (по ${stats.withSalary} вакансиям с указанной зарплатой; ${stats.netCount} из них — «на руки», ${stats.grossCount} — до вычета налогов)`
      : `зарплату указали только в ${stats.withSalary} вакансиях — этого мало для вывода о зарплате`;
  const converted = stats.convertedCount > 0 ? ` Из них ${stats.convertedCount} зарплат были в другой валюте и пересчитаны ${CURRENCIES[place.currency].inName} по курсу hh.` : "";
  const remote = place.format === "remote" ? ", только удалённая работа" : ", только работа на месте работодателя";
  return `Данные ${place.country.site} ${place.where} (поиск по названию вакансии${remote}): сейчас открыто ${stats.found} вакансий; ${salary}.${converted}`;
}

export function professionPrompt(p: Profession, place: Place, stats: VacancyStats) {
  const liveLine = `${vacancyFacts(stats, place)}
Правило про вакансии: о числе вакансий и зарплатах по вакансиям говори только этими цифрами и называй источник (${place.country.site}). Не придумывай другие числа вакансий, названия работодателей, проценты и тренды спроса. Оценку зарплаты из базы называй оценкой.`;
  return `Расскажи школьнику о профессии «${p.name}» так, чтобы он понял, подходит ли она ему. ${placeLine(place)}

Справка из нашей базы:
- Сфера: ${p.sphere}
- Коротко: ${p.short}
- Польза: ${p.benefit}
- Обучение: ${p.study.path} (минимум ${formatStudy(p.study.years)})
- Профильные предметы ЕНТ (Казахстан; в других странах подбери аналог по системе поступления): ${p.ent}
- Навыки: ${p.skills.join(", ")}
- Грубая оценка зарплаты (${place.name}): начинающий ~${fmtK(place, p.salary[0])}, опытный ~${fmtK(place, p.salary[1])}, эксперт ~${fmtK(place, p.salary[2])}
- Где работать: ${p.workplaces.join(", ")}
${liveLine}

Структура ответа (кратко, 300–450 слов):
## Чем занимается
## Как проходит рабочий день
## Чем полезна людям
## Как стать — путь после школы (${place.country.name})
## Какие качества и навыки нужны
## Зарплата и перспективы ${place.where}
## Плюсы и минусы
## Попробуй уже сейчас — 2–4 конкретных шага для школьника`;
}

export function freeProfessionPrompt(name: string, place: Place) {
  return `Расскажи школьнику о профессии «${name}». ${placeLine(place)}
Если такой профессии не существует или запрос не про профессию — вежливо скажи об этом в одном абзаце и предложи похожие реальные профессии.
У нас нет данных о вакансиях по этой профессии: не называй число вакансий, названия работодателей и статистику спроса.

Структура ответа (кратко, 300–450 слов):
## Чем занимается
## Чем полезна людям
## Как стать — путь после школы (${place.country.name}: колледж/вуз, примерный срок обучения, вступительные экзамены)
## Какие качества и навыки нужны
## Примерная зарплата (${place.country.name}, ${CURRENCIES[place.currency].inName}; диапазон, пометь как ориентир)
## Плюсы и минусы
## Попробуй уже сейчас — 2–4 конкретных шага`;
}

export function testPrompt(scores: Record<KlimovType, number>, top: Profession[], place: Place) {
  const sorted = (Object.entries(scores) as [KlimovType, number][]).sort((a, b) => b[1] - a[1]);
  return `${placeLine(place)}
Школьник прошёл дифференциально-диагностический опросник Е. А. Климова (20 пар занятий, по каждому типу от 0 до ${KLIMOV_MAX} баллов). Баллы по типам профессий:
${sorted.map(([t, s]) => `- «${KLIMOV_TYPES[t].name}»: ${s} из ${KLIMOV_MAX}`).join("\n")}

Вывод по правилам методики: ${klimovVerdict(scores)}

Наш алгоритм подобрал профессии: ${top.map((p) => `«${p.name}» (${p.sphere})`).join(", ")}.

Объясни ему (250–400 слов):
## Твой профиль — что значат ведущие типы профессий, какие у него сильные стороны
## Почему подходят эти профессии — по 1–2 предложения про 3–4 самые подходящие из списка, связывая с его профилем
## Сферы, на которые стоит посмотреть ещё
## Что сделать дальше — конкретные шаги (кружки, олимпиады, дни открытых дверей, профильные предметы ЕНТ)`;
}

/** Описание без ИИ — собирается из базы, если ключ не настроен */
export function fallbackProfession(p: Profession, place: Place) {
  return `## Чем занимается
${p.short}

${p.tasks.map((t) => `- ${t}`).join("\n")}

## Чем полезна людям
${p.benefit}

## Как стать
${p.study.path}. Предметы ЕНТ${place.country.id === "40" ? "" : " (для поступления в Казахстане)"}: **${p.ent}**.

## Какие навыки нужны
${p.skills.map((s) => `- ${s}`).join("\n")}

## Зарплата ${place.where} (оценка)
- Начинающий: ~${fmtK(place, p.salary[0])}
- Опытный: ~${fmtK(place, p.salary[1])}
- Эксперт: ~${fmtK(place, p.salary[2])}

## Где работать
${p.workplaces.map((w) => `- ${w}`).join("\n")}

*ИИ-описание недоступно: на сервере не настроен ключ ИИ (GOOGLE_GENERATIVE_AI_API_KEY). Показана справка из базы.*`;
}

export function fallbackTest(scores: Record<KlimovType, number>, top: Profession[]) {
  const sorted = (Object.entries(scores) as [KlimovType, number][]).sort((a, b) => b[1] - a[1]);
  const [a, b] = sorted.map(([t]) => KLIMOV_TYPES[t]);
  return `## Твой профиль
${klimovVerdict(scores)}

- **${a.name}** — ${a.about.charAt(0).toLowerCase() + a.about.slice(1)} Что важно: ${a.needs.charAt(0).toLowerCase() + a.needs.slice(1)}
- **${b.name}** — ${b.about.charAt(0).toLowerCase() + b.about.slice(1)}

## Почему подходят эти профессии
${top
  .slice(0, 4)
  .map((p) => {
    const types = (PROFESSION_KLIMOV[p.slug] ?? []).map((t) => `«${KLIMOV_TYPES[t].name}»`).join(" и ");
    return `- **${p.name}** — ${p.short.charAt(0).toLowerCase() + p.short.slice(1)}${types ? ` Тип профессии: ${types}.` : ""}`;
  })
  .join("\n")}

## Что сделать дальше
- Открой карточки профессий и посмотри вакансии в своём городе
- Сходи на день открытых дверей в колледж или вуз (раздел «Дни профессий»)
- Выбери профильные предметы ЕНТ под подходящую сферу

*Подробное ИИ-объяснение недоступно: не настроен ключ ИИ (GOOGLE_GENERATIVE_AI_API_KEY).*`;
}
