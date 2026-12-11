import { google } from "@ai-sdk/google";
import type { LanguageModel } from "ai";
import { estimate, type Place } from "@/data/cities";
import { KLIMOV_MAX, type KlimovType, PROFESSION_KLIMOV } from "@/data/klimov";
import type { Profession } from "@/data/professions";
import {
  countryNameI18n,
  formatStudyI18n,
  KLIMOV_TYPES_I18N,
  klimovVerdictI18n,
  placeNameI18n,
  placeWhereI18n,
  sphereLabel,
} from "./i18n-data";
import type { VacancyStats } from "./hh";
import type { Lang } from "./lang";
import { CURRENCY_IN_NAME, formatMoney } from "./money";
import { localizeProfession } from "./professions-i18n";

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

export function systemPrompt(lang: Lang): string {
  if (lang === "kk") {
    return `Сен мектеп түлектеріне (15–18 жас) арналған мейірімді кәсіби бағдар беруші мамансың. Оқушының елі сұрауда көрсетілген.
Тек таза, табиғи қазақ тілінде («сен» деп) қарапайым, тірі тілмен жаз.
Оқушының елінің шындығына сүйен: оқуға түсу жүйесі мен емтихандар (Қазақстанда — ҰБТ, гранттар, ТжКБ колледждері, ҚР ЖОО; басқа елдерде — олардың баламалары), жергілікті оқу орындары, компаниялар және сол елдің валютасындағы жалақы.
Цифрларды, атауларды, дереккөздер мен статистиканы ойдан шығарма. Сенімсіз болсаң, шамамен ауқым бер де, солай белгіле; дерек болмаса, тура айт.
Жауапты Markdown форматында бер: «## » тақырыптары, «- » тізімдері, **қалың** мәтін. Кестелер мен эмодзи қолданба.
Жасанды кіріспелер мен дайын қорытындыларсыз («Қорытындылай келе», «Керемет сұрақ» демей), бірден мәнінен бастап, нақты фактілермен жаз.`;
  }

  if (lang === "en") {
    return `You are a friendly career counselor for high school students (ages 15–18). The student's country is specified in the prompt.
Write strictly in clear, natural, everyday English, addressing the student directly as "you".
Ground your advice in the student's country: its university/college admission system and exams (e.g., UNT and state grants in Kazakhstan, or the local equivalent in other countries), local universities, employers, and salaries in the local currency.
Never invent numbers, names, sources, or statistics. If unsure, give an approximate range and label it as an estimate; if data is missing, say so plainly.
Format the response in Markdown: "## " headings, "- " lists, **bold** highlights. Do not use tables or emojis.
Sound like a thoughtful human, not an AI: avoid cliches ("delve into", "in today's world", "plays a crucial role", "unlock your potential", "in conclusion", "great question"). Start directly with useful substance and keep paragraphs crisp.`;
  }

  return `Ты — дружелюбный профориентолог для выпускников школ (15–18 лет). Страна школьника указана в запросе.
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
}

/** Оценка из базы (тыс. тенге, уровень Алматы) — в валюте места */
function fmtK(place: Place, base: number, lang: Lang) {
  return formatMoney(estimate(place, base), place.currency, { lang });
}

/** Кто и где ищет работу — строка для промпта */
function placeLine(place: Place, lang: Lang): string {
  const cName = countryNameI18n(place.country.id, place.country.name, lang);
  const pName = placeNameI18n(place, lang);
  if (lang === "kk") {
    const country = `Оқушының елі: ${cName}.`;
    if (place.format === "remote") return `${country} Қашықтан жұмысты қарайды: hh жұмыс істейтін барлық елден.`;
    if (place.areaId === place.country.id) return `${country} Елдің кез келген қаласында жұмыс істеуге дайын.`;
    return `${country} Қала: ${pName}.`;
  }
  if (lang === "en") {
    const country = `Student's country: ${cName}.`;
    if (place.format === "remote") return `${country} Looking at remote work across all hh-supported countries.`;
    if (place.areaId === place.country.id) return `${country} Open to any city in the country.`;
    return `${country} City: ${pName}.`;
  }
  const country = `Страна школьника: ${place.country.name}.`;
  if (place.format === "remote") {
    return `${country} Он смотрит удалённую работу: вакансии из всех стран, где работает hh, город не важен.`;
  }
  if (place.areaId === place.country.id) return `${country} Он готов работать в любом городе страны: данные по всей стране.`;
  return `${country} Город: ${place.name}.`;
}

function vacancyFacts(stats: VacancyStats, place: Place, lang: Lang): string {
  const where = placeWhereI18n(place, lang);
  const inName = CURRENCY_IN_NAME[lang][place.currency];
  if (!stats.ok) {
    if (lang === "en") {
      return `No live vacancy data available (${place.country.site}). Do not invent vacancy counts or reference hh.`;
    }
    if (lang === "kk") {
      return `Бос орындар туралы тікелей дерек жоқ (${place.country.site}). Вакансия санын ойдан шығарма және hh-ке сілтеме жасама.`;
    }
    const why = stats.reason === "no_query" ? stats.message : `данные ${place.country.site} сейчас недоступны.`;
    return `Данных о вакансиях нет: ${why} Не называй число вакансий и не ссылайся на hh.`;
  }
  const salaryText =
    stats.medianSalary !== null && stats.withSalary >= 5
      ? lang === "en"
        ? `median monthly salary ${formatMoney(stats.medianSalary, stats.currency, { lang })} (from ${stats.withSalary} listings; ${stats.netCount} net, ${stats.grossCount} gross)`
        : lang === "kk"
          ? `айлық жалақы медианасы ${formatMoney(stats.medianSalary, stats.currency, { lang })} (${stats.withSalary} вакансия бойынша; ${stats.netCount} — «қолға», ${stats.grossCount} — салыққа дейін)`
          : `медиана месячной зарплаты ${formatMoney(stats.medianSalary, stats.currency, { lang })} (по ${stats.withSalary} вакансиям с указанной зарплатой; ${stats.netCount} из них — «на руки», ${stats.grossCount} — до вычета налогов)`
      : lang === "en"
        ? `salary listed in only ${stats.withSalary} jobs (too few for a median)`
        : lang === "kk"
          ? `жалақы тек ${stats.withSalary} бос орында көрсетілген — қорытынды жасауға жеткіліксіз`
          : `зарплату указали только в ${stats.withSalary} вакансиях — этого мало для вывода о зарплате`;

  if (lang === "en") {
    return `Live ${place.country.site} data (${where}): ${stats.found} open vacancies; ${salaryText}. Currency: ${inName}.`;
  }
  if (lang === "kk") {
    return `${place.country.site} деректері (${where}): қазір ${stats.found} ашық бос орын бар; ${salaryText}.`;
  }
  const converted =
    stats.convertedCount > 0 ? ` Из них ${stats.convertedCount} зарплат были в другой валюте и пересчитаны ${inName} по курсу hh.` : "";
  const remote = place.format === "remote" ? ", только удалённая работа" : ", только работа на месте работодателя";
  return `Данные ${place.country.site} ${place.where} (поиск по названию вакансии${remote}): сейчас открыто ${stats.found} вакансий; ${salaryText}.${converted}`;
}

export function professionPrompt(raw: Profession, place: Place, stats: VacancyStats, lang: Lang = "ru") {
  const p = localizeProfession(raw, lang);
  const cName = countryNameI18n(place.country.id, place.country.name, lang);
  const pName = placeNameI18n(place, lang);
  const where = placeWhereI18n(place, lang);
  const sp = sphereLabel(p.sphere, lang);
  const study = formatStudyI18n(p.study.years, lang);

  if (lang === "kk") {
    return `Оқушыға «${p.name}» мамандығы туралы оның өзіне сәйкес келетінін түсінуі үшін айтып бер. ${placeLine(place, lang)}
Жауап тілі: ҚАЗАҚША.

Базадан анықтама:
- Сала: ${sp}
- Қысқаша: ${p.short}
- Пайдасы: ${p.benefit}
- Оқу: ${p.study.path} (кемінде ${study})
- ҰБТ бейіндік пәндері: ${p.ent}
- Дағдылар: ${p.skills.join(", ")}
- Жалақыны шамамен бағалау (${pName}): жаңадан бастаған ~${fmtK(place, p.salary[0], lang)}, тәжірибелі ~${fmtK(place, p.salary[1], lang)}, сарапшы ~${fmtK(place, p.salary[2], lang)}
- Қайда жұмыс істейді: ${p.workplaces.join(", ")}
${vacancyFacts(stats, place, lang)}
Ереже: бос орындар мен олардағы жалақы туралы тек осы сандармен жаз және дереккөзді (${place.country.site}) ата.

Құрылымы (қысқаша, 300–450 сөз):
## Не істейді
## Жұмыс күні қалай өтеді
## Адамдарға қандай пайдасы бар
## Қалай маман болуға болады — мектептен кейінгі жол (${cName})
## Қандай қасиеттер мен дағдылар керек
## Жалақы және болашағы (${where})
## Артықшылықтары мен кемшіліктері
## Дәл қазір байқап көр — оқушыға 2–4 нақты қадам`;
  }

  if (lang === "en") {
    return `Explain the career "${p.name}" to a high school student so they can tell if it suits them. ${placeLine(place, lang)}
Response language: ENGLISH.

Reference facts from our database:
- Field: ${sp}
- Summary: ${p.short}
- Impact: ${p.benefit}
- Education: ${p.study.path} (at least ${study})
- Typical exam subjects: ${p.ent}
- Skills: ${p.skills.join(", ")}
- Estimated salary (${pName}): entry ~${fmtK(place, p.salary[0], lang)}, mid ~${fmtK(place, p.salary[1], lang)}, senior ~${fmtK(place, p.salary[2], lang)}
- Workplaces: ${p.workplaces.join(", ")}
${vacancyFacts(stats, place, lang)}
Rule: cite only these numbers for live job openings/salaries and name the source (${place.country.site}). Clearly label database estimates as estimates.

Structure (concise, 300–450 words):
## What they do
## A typical workday
## How it helps people
## How to get started after school (${cName})
## Skills and traits you need
## Salary and outlook (${where})
## Pros and cons
## Try it now — 2–4 concrete steps for a student`;
  }

  const liveLine = `${vacancyFacts(stats, place, lang)}
Правило про вакансии: о числе вакансий и зарплатах по вакансиям говори только этими цифрами и называй источник (${place.country.site}). Не придумывай другие числа вакансий, названия работодателей, проценты и тренды спроса. Оценку зарплаты из базы называй оценкой.`;
  return `Расскажи школьнику о профессии «${p.name}» так, чтобы он понял, подходит ли она ему. ${placeLine(place, lang)}

Справка из нашей базы:
- Сфера: ${p.sphere}
- Коротко: ${p.short}
- Польза: ${p.benefit}
- Обучение: ${p.study.path} (минимум ${study})
- Профильные предметы ЕНТ (Казахстан; в других странах подбери аналог по системе поступления): ${p.ent}
- Навыки: ${p.skills.join(", ")}
- Грубая оценка зарплаты (${place.name}): начинающий ~${fmtK(place, p.salary[0], lang)}, опытный ~${fmtK(place, p.salary[1], lang)}, эксперт ~${fmtK(place, p.salary[2], lang)}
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

export function freeProfessionPrompt(name: string, place: Place, lang: Lang = "ru") {
  const cName = countryNameI18n(place.country.id, place.country.name, lang);
  const inName = CURRENCY_IN_NAME[lang][place.currency];

  if (lang === "kk") {
    return `Оқушыға «${name}» мамандығы туралы айтып бер. ${placeLine(place, lang)}
Жауап тілі: ҚАЗАҚША.
Егер мұндай мамандық болмаса, бір абзацпен сыпайы түсіндіріп, ұқсас нақты мамандықтарды ұсын.
Бос орындар саны мен жұмыс берушілерді ойдан шығарма.

Құрылымы (300–450 сөз):
## Не істейді
## Адамдарға қандай пайдасы бар
## Қалай маман болуға болады (${cName}: колледж/ЖОО, оқу мерзімі, емтихандар)
## Қандай қасиеттер мен дағдылар керек
## Шамамен жалақысы (${cName}, ${inName}; бағдар ретінде)
## Артықшылықтары мен кемшіліктері
## Дәл қазір байқап көр — 2–4 нақты қадам`;
  }

  if (lang === "en") {
    return `Tell a high school student about the career "${name}". ${placeLine(place, lang)}
Response language: ENGLISH.
If this career does not exist or the query is not a profession, politely explain in one paragraph and suggest real related careers.
Do not invent vacancy counts, employer names, or demand statistics.

Structure (300–450 words):
## What they do
## How it helps people
## How to become one (${cName}: college/university, study duration, entrance exams)
## Skills and traits you need
## Approximate salary (${cName}, ${inName}; label as estimate)
## Pros and cons
## Try it now — 2–4 concrete steps`;
  }

  return `Расскажи школьнику о профессии «${name}». ${placeLine(place, lang)}
Если такой профессии не существует или запрос не про профессию — вежливо скажи об этом в одном абзаце и предложи похожие реальные профессии.
У нас нет данных о вакансиях по этой профессии: не называй число вакансий, названия работодателей и статистику спроса.

Структура ответа (кратко, 300–450 слов):
## Чем занимается
## Чем полезна людям
## Как стать — путь после школы (${place.country.name}: колледж/вуз, примерный срок обучения, вступительные экзамены)
## Какие качества и навыки нужны
## Примерная зарплата (${place.country.name}, ${inName}; диапазон, пометь как ориентир)
## Плюсы и минусы
## Попробуй уже сейчас — 2–4 конкретных шага`;
}

export function testPrompt(scores: Record<KlimovType, number>, rawTop: Profession[], place: Place, lang: Lang = "ru") {
  const types = KLIMOV_TYPES_I18N[lang];
  const top = rawTop.map((p) => localizeProfession(p, lang));
  const sorted = (Object.entries(scores) as [KlimovType, number][]).sort((a, b) => b[1] - a[1]);

  if (lang === "kk") {
    return `${placeLine(place, lang)}
Жауап тілі: ҚАЗАҚША.
Оқушы Е. А. Климовтың ДДС сауалнамасын өтті (20 жұп, әр тип бойынша 0-ден ${KLIMOV_MAX}-ге дейін балл):
${sorted.map(([t, s]) => `- «${types[t].name}»: ${s} / ${KLIMOV_MAX}`).join("\n")}

Әдістеме бойынша қорытынды: ${klimovVerdictI18n(scores, lang)}
Іріктелген мамандықтар: ${top.map((p) => `«${p.name}» (${sphereLabel(p.sphere, lang)})`).join(", ")}.

Оқушыға түсіндір (250–400 сөз):
## Сенің профилің — жетекші типтер нені білдіреді, мықты жақтарың қандай
## Бұл мамандықтар неге сәйкес — тізімдегі 3–4 үздік мамандық туралы 1–2 сөйлемнен
## Тағы қай салаларға қарауға болады
## Әрі қарай не істеу керек — нақты қадамдар (үйірмелер, олимпиадалар, ашық есік күндері, ҰБТ пәндері)`;
  }

  if (lang === "en") {
    return `${placeLine(place, lang)}
Response language: ENGLISH.
The student completed E. A. Klimov's career questionnaire (20 pairs, 0 to ${KLIMOV_MAX} points per type):
${sorted.map(([t, s]) => `- "${types[t].name}": ${s} of ${KLIMOV_MAX}`).join("\n")}

Method verdict: ${klimovVerdictI18n(scores, lang)}
Matched careers: ${top.map((p) => `"${p.name}" (${sphereLabel(p.sphere, lang)})`).join(", ")}.

Explain to the student (250–400 words):
## Your profile — what your leading types mean and your core strengths
## Why these careers fit — 1–2 sentences each for 3–4 top matches tied to your profile
## Other fields worth exploring
## What to do next — concrete steps (clubs, olympiads, open houses, exam subjects)`;
  }

  return `${placeLine(place, lang)}
Школьник прошёл дифференциально-диагностический опросник Е. А. Климова (20 пар занятий, по каждому типу от 0 до ${KLIMOV_MAX} баллов). Баллы по типам профессий:
${sorted.map(([t, s]) => `- «${types[t].name}»: ${s} из ${KLIMOV_MAX}`).join("\n")}

Вывод по правилам методики: ${klimovVerdictI18n(scores, lang)}

Наш алгоритм подобрал профессии: ${top.map((p) => `«${p.name}» (${p.sphere})`).join(", ")}.

Объясни ему (250–400 слов):
## Твой профиль — что значат ведущие типы профессий, какие у него сильные стороны
## Почему подходят эти профессии — по 1–2 предложения про 3–4 самые подходящие из списка, связывая с его профилем
## Сферы, на которые стоит посмотреть ещё
## Что сделать дальше — конкретные шаги (кружки, олимпиады, дни открытых дверей, профильные предметы ЕНТ)`;
}

/** Описание без ИИ — собирается из базы, если ключ не настроен */
export function fallbackProfession(raw: Profession, place: Place, lang: Lang = "ru") {
  const p = localizeProfession(raw, lang);
  const where = placeWhereI18n(place, lang);

  if (lang === "kk") {
    return `## Не істейді
${p.short}

${p.tasks.map((t) => `- ${t}`).join("\n")}

## Адамдарға пайдасы
${p.benefit}

## Қалай маман болуға болады
${p.study.path}. ҰБТ пәндері: **${p.ent}**.

## Қандай дағдылар керек
${p.skills.map((s) => `- ${s}`).join("\n")}

## Жалақы (${where}, бағалау)
- Жаңадан бастаған: ~${fmtK(place, p.salary[0], lang)}
- Тәжірибелі: ~${fmtK(place, p.salary[1], lang)}
- Сарапшы: ~${fmtK(place, p.salary[2], lang)}

## Қайда жұмыс істейді
${p.workplaces.map((w) => `- ${w}`).join("\n")}

*ЖИ-сипаттама қолжетімсіз (GOOGLE_GENERATIVE_AI_API_KEY). Базадан анықтама көрсетілді.*`;
  }

  if (lang === "en") {
    return `## What they do
${p.short}

${p.tasks.map((t) => `- ${t}`).join("\n")}

## How it helps people
${p.benefit}

## How to get started
${p.study.path}. Exam subjects: **${p.ent}**.

## Key skills
${p.skills.map((s) => `- ${s}`).join("\n")}

## Salary (${where}, estimate)
- Entry-level: ~${fmtK(place, p.salary[0], lang)}
- Mid-level: ~${fmtK(place, p.salary[1], lang)}
- Senior: ~${fmtK(place, p.salary[2], lang)}

## Where to work
${p.workplaces.map((w) => `- ${w}`).join("\n")}

*AI guide is unavailable (GOOGLE_GENERATIVE_AI_API_KEY). Showing database summary.*`;
  }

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
- Начинающий: ~${fmtK(place, p.salary[0], lang)}
- Опытный: ~${fmtK(place, p.salary[1], lang)}
- Эксперт: ~${fmtK(place, p.salary[2], lang)}

## Где работать
${p.workplaces.map((w) => `- ${w}`).join("\n")}

*ИИ-описание недоступно: на сервере не настроен ключ ИИ (GOOGLE_GENERATIVE_AI_API_KEY). Показана справка из базы.*`;
}

export function fallbackTest(scores: Record<KlimovType, number>, rawTop: Profession[], lang: Lang = "ru") {
  const types = KLIMOV_TYPES_I18N[lang];
  const top = rawTop.map((p) => localizeProfession(p, lang));
  const sorted = (Object.entries(scores) as [KlimovType, number][]).sort((a, b) => b[1] - a[1]);
  const [a, b] = sorted.map(([t]) => types[t]);

  if (lang === "kk") {
    return `## Сенің профилің
${klimovVerdictI18n(scores, lang)}

- **${a.name}** — ${a.about} Маңыздысы: ${a.needs}
- **${b.name}** — ${b.about}

## Бұл мамандықтар неге сәйкес
${top
  .slice(0, 4)
  .map((p) => {
    const tNames = (PROFESSION_KLIMOV[p.slug] ?? []).map((t) => `«${types[t].name}»`).join(" және ");
    return `- **${p.name}** — ${p.short}${tNames ? ` Тип: ${tNames}.` : ""}`;
  })
  .join("\n")}

## Әрі қарай не істеу керек
- Мамандық беттерін ашып, өз қалаңдағы бос орындарды қара
- Колледж немесе ЖОО ашық есік күніне барып көр («Мамандық күндері» бөлімі)
- Сәйкес салаға қарай ҰБТ бейіндік пәндерін таңда

*Толық ЖИ-түсіндірме қолжетімсіз (GOOGLE_GENERATIVE_AI_API_KEY).*`;
  }

  if (lang === "en") {
    return `## Your profile
${klimovVerdictI18n(scores, lang)}

- **${a.name}** — ${a.about} What matters: ${a.needs}
- **${b.name}** — ${b.about}

## Why these careers fit
${top
  .slice(0, 4)
  .map((p) => {
    const tNames = (PROFESSION_KLIMOV[p.slug] ?? []).map((t) => `"${types[t].name}"`).join(" & ");
    return `- **${p.name}** — ${p.short}${tNames ? ` Type: ${tNames}.` : ""}`;
  })
  .join("\n")}

## What to do next
- Open the career pages and check live vacancies in your city
- Attend a college or university open house (see Career Days)
- Pick exam subjects matching your target field

*Detailed AI explanation is unavailable (GOOGLE_GENERATIVE_AI_API_KEY).*`;
  }

  return `## Твой профиль
${klimovVerdictI18n(scores, lang)}

- **${a.name}** — ${a.about.charAt(0).toLowerCase() + a.about.slice(1)} Что важно: ${a.needs.charAt(0).toLowerCase() + a.needs.slice(1)}
- **${b.name}** — ${b.about.charAt(0).toLowerCase() + b.about.slice(1)}

## Почему подходят эти профессии
${top
  .slice(0, 4)
  .map((p) => {
    const tNames = (PROFESSION_KLIMOV[p.slug] ?? []).map((t) => `«${types[t].name}»`).join(" и ");
    return `- **${p.name}** — ${p.short.charAt(0).toLowerCase() + p.short.slice(1)}${tNames ? ` Тип профессии: ${tNames}.` : ""}`;
  })
  .join("\n")}

## Что сделать дальше
- Открой карточки профессий и посмотри вакансии в своём городе
- Сходи на день открытых дверей в колледж или вуз (раздел «Дни профессий»)
- Выбери профильные предметы ЕНТ под подходящую сферу

*Подробное ИИ-объяснение недоступно: не настроен ключ ИИ (GOOGLE_GENERATIVE_AI_API_KEY).*`;
}
