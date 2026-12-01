import type { CurrencyCode } from "@/lib/money";

export type City = {
  /** ID региона в API hh (одинаковый для всех сайтов hh) */
  hhId: string;
  name: string;
  /**
   * Уровень зарплат относительно Алматы (Алматы = 1) — для оценки, когда нет живых данных.
   * Это грубая поправка «насколько здесь платят больше или меньше», в пересчёте через курс валют.
   */
  salaryK: number;
};

export type Country = {
  /** ID страны в API hh — он же регион «все города страны» */
  id: string;
  name: string;
  /** Родительный падеж: «по всем городам Казахстана» */
  gen: string;
  currency: CurrencyCode;
  /** Сайт hh этой страны: на него ведут ссылки, и он же — параметр host в API */
  site: string;
  /** Уровень зарплат по стране в среднем (для «Все города» и удалёнки), Алматы = 1 */
  salaryK: number;
  /** Город по умолчанию — столица или крупнейший город */
  defaultCity: string;
  cities: City[];
};

/** Около 20 крупных городов на страну, выбраны так, чтобы покрыть всю территорию, а не только центр */
const COUNTRY_LIST: Country[] = [
  {
    id: "40",
    name: "Казахстан",
    gen: "Казахстана",
    currency: "KZT",
    site: "hh.kz",
    salaryK: 0.9,
    defaultCity: "160",
    cities: [
      { hhId: "160", name: "Алматы", salaryK: 1 },
      { hhId: "159", name: "Астана", salaryK: 1.03 },
      { hhId: "205", name: "Шымкент", salaryK: 0.75 },
      { hhId: "177", name: "Караганда", salaryK: 0.8 },
      { hhId: "154", name: "Актобе", salaryK: 0.82 },
      { hhId: "153", name: "Атырау", salaryK: 1.15 },
      { hhId: "152", name: "Актау", salaryK: 1.05 },
      { hhId: "181", name: "Павлодар", salaryK: 0.8 },
      { hhId: "194", name: "Усть-Каменогорск", salaryK: 0.8 },
      { hhId: "185", name: "Семей", salaryK: 0.72 },
      { hhId: "187", name: "Тараз", salaryK: 0.7 },
      { hhId: "172", name: "Костанай", salaryK: 0.76 },
      { hhId: "174", name: "Кызылорда", salaryK: 0.74 },
      { hhId: "193", name: "Уральск", salaryK: 0.8 },
      { hhId: "180", name: "Петропавловск", salaryK: 0.72 },
      { hhId: "190", name: "Темиртау", salaryK: 0.78 },
      { hhId: "192", name: "Туркестан", salaryK: 0.68 },
      { hhId: "176", name: "Кокшетау", salaryK: 0.72 },
      { hhId: "188", name: "Талдыкорган", salaryK: 0.72 },
      { hhId: "198", name: "Экибастуз", salaryK: 0.85 },
      { hhId: "166", name: "Жезказган", salaryK: 0.82 },
      { hhId: "182", name: "Рудный", salaryK: 0.78 },
      { hhId: "164", name: "Балхаш", salaryK: 0.78 },
      { hhId: "171", name: "Конаев", salaryK: 0.75 },
    ],
  },
  {
    id: "113",
    name: "Россия",
    gen: "России",
    currency: "RUR",
    site: "hh.ru",
    salaryK: 1,
    defaultCity: "1",
    cities: [
      { hhId: "1", name: "Москва", salaryK: 1.7 },
      { hhId: "2", name: "Санкт-Петербург", salaryK: 1.3 },
      { hhId: "41", name: "Калининград", salaryK: 0.85 },
      { hhId: "64", name: "Мурманск", salaryK: 1.2 },
      { hhId: "14", name: "Архангельск", salaryK: 0.9 },
      { hhId: "66", name: "Нижний Новгород", salaryK: 0.85 },
      { hhId: "88", name: "Казань", salaryK: 0.95 },
      { hhId: "78", name: "Самара", salaryK: 0.85 },
      { hhId: "24", name: "Волгоград", salaryK: 0.75 },
      { hhId: "76", name: "Ростов-на-Дону", salaryK: 0.85 },
      { hhId: "53", name: "Краснодар", salaryK: 0.85 },
      { hhId: "99", name: "Уфа", salaryK: 0.85 },
      { hhId: "72", name: "Пермь", salaryK: 0.85 },
      { hhId: "3", name: "Екатеринбург", salaryK: 1 },
      { hhId: "95", name: "Тюмень", salaryK: 1 },
      { hhId: "1381", name: "Сургут", salaryK: 1.35 },
      { hhId: "68", name: "Омск", salaryK: 0.8 },
      { hhId: "4", name: "Новосибирск", salaryK: 1 },
      { hhId: "54", name: "Красноярск", salaryK: 1 },
      { hhId: "35", name: "Иркутск", salaryK: 0.95 },
      { hhId: "80", name: "Якутск", salaryK: 1.25 },
      { hhId: "102", name: "Хабаровск", salaryK: 1.05 },
      { hhId: "22", name: "Владивосток", salaryK: 1.05 },
      { hhId: "44", name: "Петропавловск-Камчатский", salaryK: 1.35 },
    ],
  },
  {
    id: "97",
    name: "Узбекистан",
    gen: "Узбекистана",
    currency: "UZS",
    site: "hh.uz",
    salaryK: 0.45,
    defaultCity: "2759",
    cities: [
      { hhId: "2759", name: "Ташкент", salaryK: 0.6 },
      { hhId: "2778", name: "Самарканд", salaryK: 0.42 },
      { hhId: "2781", name: "Бухара", salaryK: 0.42 },
      { hhId: "2779", name: "Наманган", salaryK: 0.38 },
      { hhId: "2768", name: "Андижан", salaryK: 0.38 },
      { hhId: "2782", name: "Фергана", salaryK: 0.4 },
      { hhId: "2780", name: "Нукус", salaryK: 0.4 },
      { hhId: "2783", name: "Карши", salaryK: 0.42 },
      { hhId: "2789", name: "Термез", salaryK: 0.38 },
      { hhId: "2790", name: "Навои", salaryK: 0.5 },
      { hhId: "2786", name: "Джизак", salaryK: 0.38 },
      { hhId: "2788", name: "Ургенч", salaryK: 0.4 },
      { hhId: "2870", name: "Гулистан", salaryK: 0.38 },
      { hhId: "2784", name: "Коканд", salaryK: 0.38 },
      { hhId: "2787", name: "Чирчик", salaryK: 0.45 },
      { hhId: "2766", name: "Алмалык", salaryK: 0.5 },
      { hhId: "2767", name: "Ангрен", salaryK: 0.45 },
      { hhId: "2785", name: "Маргилан", salaryK: 0.38 },
      { hhId: "2922", name: "Хива", salaryK: 0.38 },
      { hhId: "2878", name: "Зарафшан", salaryK: 0.5 },
    ],
  },
  {
    id: "48",
    name: "Кыргызстан",
    gen: "Кыргызстана",
    currency: "KGS",
    site: "headhunter.kg",
    salaryK: 0.4,
    defaultCity: "2760",
    cities: [
      { hhId: "2760", name: "Бишкек", salaryK: 0.5 },
      { hhId: "2796", name: "Ош", salaryK: 0.38 },
      { hhId: "2795", name: "Джалал-Абад", salaryK: 0.33 },
      { hhId: "2792", name: "Каракол", salaryK: 0.35 },
      { hhId: "2855", name: "Токмок", salaryK: 0.35 },
      { hhId: "2794", name: "Нарын", salaryK: 0.33 },
      { hhId: "2793", name: "Талас", salaryK: 0.33 },
      { hhId: "2797", name: "Баткен", salaryK: 0.3 },
      { hhId: "2845", name: "Кара-Балта", salaryK: 0.35 },
      { hhId: "2857", name: "Узген", salaryK: 0.3 },
      { hhId: "2842", name: "Балыкчы", salaryK: 0.33 },
      { hhId: "2850", name: "Кызыл-Кия", salaryK: 0.3 },
      { hhId: "2858", name: "Чолпон-Ата", salaryK: 0.35 },
      { hhId: "2844", name: "Кант", salaryK: 0.35 },
      { hhId: "2851", name: "Майлуу-Суу", salaryK: 0.3 },
      { hhId: "2854", name: "Таш-Кумыр", salaryK: 0.3 },
      { hhId: "2846", name: "Кара-Куль", salaryK: 0.33 },
      { hhId: "2853", name: "Сулюкта", salaryK: 0.3 },
      { hhId: "2843", name: "Исфана", salaryK: 0.3 },
      { hhId: "2849", name: "Кочкор-Ата", salaryK: 0.33 },
    ],
  },
  {
    id: "16",
    name: "Беларусь",
    gen: "Беларуси",
    currency: "BYR",
    site: "rabota.by",
    salaryK: 0.75,
    defaultCity: "1002",
    cities: [
      { hhId: "1002", name: "Минск", salaryK: 0.95 },
      { hhId: "1003", name: "Гомель", salaryK: 0.7 },
      { hhId: "1004", name: "Могилёв", salaryK: 0.68 },
      { hhId: "1005", name: "Витебск", salaryK: 0.66 },
      { hhId: "1006", name: "Гродно", salaryK: 0.7 },
      { hhId: "1007", name: "Брест", salaryK: 0.7 },
      { hhId: "2334", name: "Бобруйск", salaryK: 0.65 },
      { hhId: "2239", name: "Барановичи", salaryK: 0.65 },
      { hhId: "2311", name: "Борисов", salaryK: 0.68 },
      { hhId: "2251", name: "Пинск", salaryK: 0.63 },
      { hhId: "2264", name: "Орша", salaryK: 0.63 },
      { hhId: "2285", name: "Мозырь", salaryK: 0.75 },
      { hhId: "2328", name: "Солигорск", salaryK: 0.85 },
      { hhId: "2366", name: "Новополоцк", salaryK: 0.8 },
      { hhId: "2301", name: "Лида", salaryK: 0.65 },
      { hhId: "2323", name: "Молодечно", salaryK: 0.68 },
      { hhId: "2265", name: "Полоцк", salaryK: 0.63 },
      { hhId: "2280", name: "Жлобин", salaryK: 0.7 },
      { hhId: "2291", name: "Светлогорск", salaryK: 0.68 },
      { hhId: "2289", name: "Речица", salaryK: 0.68 },
    ],
  },
  {
    id: "9",
    name: "Азербайджан",
    gen: "Азербайджана",
    currency: "AZN",
    site: "hh1.az",
    salaryK: 0.55,
    defaultCity: "2492",
    cities: [
      { hhId: "2492", name: "Баку", salaryK: 0.65 },
      { hhId: "2494", name: "Гянджа", salaryK: 0.45 },
      { hhId: "2495", name: "Сумгаит", salaryK: 0.5 },
      { hhId: "2499", name: "Мингечаур", salaryK: 0.45 },
      { hhId: "2964", name: "Ширван", salaryK: 0.45 },
      { hhId: "2498", name: "Ленкорань", salaryK: 0.42 },
      { hhId: "2502", name: "Шеки", salaryK: 0.42 },
      { hhId: "2500", name: "Нахичевань", salaryK: 0.45 },
      { hhId: "2816", name: "Евлах", salaryK: 0.42 },
      { hhId: "2497", name: "Губа", salaryK: 0.42 },
      { hhId: "2807", name: "Хачмаз", salaryK: 0.42 },
      { hhId: "2967", name: "Шамкир", salaryK: 0.42 },
      { hhId: "2625", name: "Барда", salaryK: 0.4 },
      { hhId: "2493", name: "Габала", salaryK: 0.42 },
      { hhId: "2496", name: "Загатала", salaryK: 0.4 },
      { hhId: "2982", name: "Астара", salaryK: 0.4 },
      { hhId: "2966", name: "Агджабеди", salaryK: 0.4 },
      { hhId: "2968", name: "Сальяны", salaryK: 0.4 },
      { hhId: "2627", name: "Гёйчай", salaryK: 0.4 },
      { hhId: "2503", name: "Шемаха", salaryK: 0.4 },
    ],
  },
  {
    id: "28",
    name: "Грузия",
    gen: "Грузии",
    currency: "GEL",
    site: "headhunter.ge",
    salaryK: 0.7,
    defaultCity: "2758",
    cities: [
      { hhId: "2758", name: "Тбилиси", salaryK: 0.8 },
      { hhId: "2814", name: "Батуми", salaryK: 0.65 },
      { hhId: "2813", name: "Кутаиси", salaryK: 0.55 },
      { hhId: "2815", name: "Рустави", salaryK: 0.6 },
      { hhId: "2824", name: "Гори", salaryK: 0.52 },
      { hhId: "2826", name: "Зугдиди", salaryK: 0.5 },
      { hhId: "2832", name: "Поти", salaryK: 0.55 },
      { hhId: "2836", name: "Телави", salaryK: 0.5 },
      { hhId: "2820", name: "Ахалцихе", salaryK: 0.5 },
      { hhId: "2831", name: "Озургети", salaryK: 0.5 },
      { hhId: "2834", name: "Самтредиа", salaryK: 0.5 },
      { hhId: "2825", name: "Зестафони", salaryK: 0.52 },
      { hhId: "2828", name: "Кобулети", salaryK: 0.52 },
      { hhId: "2829", name: "Марнеули", salaryK: 0.5 },
      { hhId: "2838", name: "Хашури", salaryK: 0.5 },
      { hhId: "2830", name: "Мцхета", salaryK: 0.55 },
      { hhId: "2822", name: "Боржоми", salaryK: 0.5 },
      { hhId: "2841", name: "Чиатура", salaryK: 0.55 },
    ],
  },
];

/** Страны по алфавиту, города в каждой — тоже */
export const COUNTRIES: Country[] = COUNTRY_LIST.map((c) => ({
  ...c,
  cities: [...c.cities].sort((a, b) => a.name.localeCompare(b.name, "ru")),
})).sort((a, b) => a.name.localeCompare(b.name, "ru"));

/** По умолчанию — Казахстан, Алматы */
export const DEFAULT_COUNTRY = COUNTRIES.find((c) => c.id === "40")!;

export function findCountry(id: string | null | undefined): Country {
  return COUNTRIES.find((c) => c.id === id) ?? DEFAULT_COUNTRY;
}

/** Страна, в которой есть этот город (ID регионов hh не повторяются между странами) */
export function countryOfCity(cityId: string | null | undefined): Country | null {
  return COUNTRIES.find((c) => c.id === cityId || c.cities.some((x) => x.hhId === cityId)) ?? null;
}

/** «Все города» страны: в API hh это регион самой страны */
export function allCities(country: Country): City {
  return { hhId: country.id, name: "Все города", salaryK: country.salaryK };
}

/** Город этой страны; если такого нет — город страны по умолчанию */
export function findCity(country: Country, hhId: string | null | undefined): City {
  if (hhId === country.id) return allCities(country);
  return (
    country.cities.find((c) => c.hhId === hhId) ?? country.cities.find((c) => c.hhId === country.defaultCity)!
  );
}

/**
 * Формат работы:
 * onsite — на месте работодателя (включая гибрид и разъездную), ищем в выбранном городе или по всей стране;
 * remote — удалённо, ищем по всем странам, где работает hh, город не важен.
 */
export type WorkFormat = "onsite" | "remote";

export function parseFormat(v: string | null | undefined): WorkFormat {
  return v === "remote" ? "remote" : "onsite";
}

/** Курсы валют hh: сколько единиц валюты за 1 российский рубль (RUR = 1) */
export type Rates = Partial<Record<string, number>>;

/**
 * Запасные курсы — из справочника hh на 1 декабря 2026 года.
 * Живые курсы подгружаются с hh; эти нужны, пока они не пришли или если hh не ответил.
 */
export const FALLBACK_RATES: Rates = {
  RUR: 1,
  KZT: 5.561921,
  UZS: 145.900417,
  KGS: 1.061683,
  BYR: 0.036602,
  AZN: 0.020639,
  GEL: 0.031457,
  USD: 0.01214,
  EUR: 0.01108,
};

/** Сколько единиц валюты to за 1 единицу валюты from */
export function rate(rates: Rates, from: string, to: string): number | null {
  if (from === to) return 1;
  const f = rates[from] ?? FALLBACK_RATES[from];
  const t = rates[to] ?? FALLBACK_RATES[to];
  return f && t ? t / f : null;
}

/** Где ищем работу: страна, город (или все города страны) и формат работы */
export type Place = {
  /** Уникальный ключ — для кэша и зависимостей эффектов */
  key: string;
  country: Country;
  city: City;
  format: WorkFormat;
  /** Регион поиска hh; null — без ограничения по региону (удалёнка по всему миру) */
  areaId: string | null;
  /** Коротко: «Алматы», «Казахстан», «Удалённо» */
  name: string;
  /** Для фраз: «в городе Алматы», «по всем городам Казахстана», «на удалёнке по всему миру» */
  where: string;
  /** Уровень зарплат относительно Алматы (для оценки из базы) */
  salaryK: number;
  /** В какой валюте показываем зарплаты — валюта страны */
  currency: CurrencyCode;
  /** Сколько единиц этой валюты за 1 тенге — для пересчёта оценок из базы (они в тенге) */
  kztRate: number;
};

export function getPlace(
  countryId: string | null | undefined,
  cityId: string | null | undefined,
  format: string | null | undefined,
  rates: Rates = FALLBACK_RATES,
): Place {
  const country = findCountry(countryId);
  const city = findCity(country, cityId);
  const f = parseFormat(format);
  const money = { currency: country.currency, kztRate: rate(rates, "KZT", country.currency) ?? 1 };
  if (f === "remote") {
    return {
      key: `remote:${country.id}`,
      country,
      city,
      format: f,
      areaId: null,
      name: "Удалённо",
      where: "на удалёнке по всему миру",
      salaryK: country.salaryK,
      ...money,
    };
  }
  if (city.hhId === country.id) {
    return {
      key: country.id,
      country,
      city,
      format: f,
      areaId: country.id,
      name: country.name,
      where: `по всем городам ${country.gen}`,
      salaryK: country.salaryK,
      ...money,
    };
  }
  return {
    key: city.hhId,
    country,
    city,
    format: f,
    areaId: city.hhId,
    name: city.name,
    where: `в городе ${city.name}`,
    salaryK: city.salaryK,
    ...money,
  };
}

/** Оценка зарплаты из базы для этого места, в валюте места. base — сумма из базы в тысячах тенге (уровень Алматы) */
export function estimate(place: Place, base: number): number {
  return base * 1000 * place.salaryK * place.kztRate;
}

/** Параметры места для запросов к API: ?country=…&city=…&format=… */
export const placeQuery = (place: Place) => `country=${place.country.id}&city=${place.city.hhId}&format=${place.format}`;
