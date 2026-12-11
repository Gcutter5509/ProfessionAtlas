import type { Place } from "@/data/cities";
import { EVENTS, type CareerEvent } from "@/data/events";
import { KLIMOV_KEYS, KLIMOV_QUESTIONS, KLIMOV_TYPES, type KlimovType } from "@/data/klimov";
import { formatStudy, type Sphere, type Trait, TRAITS } from "@/data/professions";
import type { Lang } from "./lang";

export const SPHERE_LABELS: Record<Lang, Record<Sphere, string>> = {
  ru: {
    "IT и цифровые технологии": "IT и цифровые технологии",
    "Медицина и здоровье": "Медицина и здоровье",
    "Образование": "Образование",
    "Инженерия и производство": "Инженерия и производство",
    "Бизнес и финансы": "Бизнес и финансы",
    "Творчество и медиа": "Творчество и медиа",
    "Право и государство": "Право и государство",
    "Строительство и архитектура": "Строительство и архитектура",
    "Транспорт и логистика": "Транспорт и логистика",
    "Сервис и туризм": "Сервис и туризм",
    "Природа и аграрный сектор": "Природа и аграрный сектор",
    "Наука": "Наука",
  },
  kk: {
    "IT и цифровые технологии": "IT және цифрлық технологиялар",
    "Медицина и здоровье": "Медицина және денсаулық",
    "Образование": "Білім беру",
    "Инженерия и производство": "Инженерия және өндіріс",
    "Бизнес и финансы": "Бизнес және қаржы",
    "Творчество и медиа": "Шығармашылық және медиа",
    "Право и государство": "Құқық және мемлекет",
    "Строительство и архитектура": "Құрылыс және сәулет",
    "Транспорт и логистика": "Көлік және логистика",
    "Сервис и туризм": "Сервис және туризм",
    "Природа и аграрный сектор": "Табиғат және аграрлық сектор",
    "Наука": "Ғылым",
  },
  en: {
    "IT и цифровые технологии": "IT & Digital Tech",
    "Медицина и здоровье": "Medicine & Healthcare",
    "Образование": "Education",
    "Инженерия и производство": "Engineering & Industry",
    "Бизнес и финансы": "Business & Finance",
    "Творчество и медиа": "Creative & Media",
    "Право и государство": "Law & Public Service",
    "Строительство и архитектура": "Construction & Architecture",
    "Транспорт и логистика": "Transport & Logistics",
    "Сервис и туризм": "Service & Tourism",
    "Природа и аграрный сектор": "Nature & Agriculture",
    "Наука": "Science",
  },
};

export function sphereLabel(sphere: Sphere, lang: Lang): string {
  return SPHERE_LABELS[lang][sphere] ?? sphere;
}

export const TRAIT_LABELS: Record<Lang, Record<Trait, { name: string; about: string }>> = {
  ru: TRAITS,
  kk: {
    R: {
      name: "Практик",
      about: "қолмен, техника және құралдармен жұмыс істеуді, нақты нәтижені көруді ұнатасың",
    },
    I: {
      name: "Зерттеуші",
      about: "бәрінің қалай жұмыс істейтінін зерттеуді, талдауды және күрделі есептерді шешуді ұнатасың",
    },
    A: {
      name: "Шығармашыл",
      about: "жаңа нәрсе ойлап табуды, идеяны бейне, мәтін, дыбыс немесе пішін арқылы жеткізуді ұнатасың",
    },
    S: {
      name: "Көмекші",
      about: "адамдармен сөйлесуді, түсіндіруді, қамқор болуды және көмектесуді ұнатасың",
    },
    E: {
      name: "Көшбасшы",
      about: "адамдарды сендіруді, ұйымдастыруды, жауапкершілік алуды және тәуекелге баруды ұнатасың",
    },
    C: {
      name: "Ұйымдастырушы",
      about: "тәртіпті, дәлдікті, деректермен, құжаттармен және ережелермен жұмыс істеуді ұнатасың",
    },
  },
  en: {
    R: {
      name: "Doer",
      about: "enjoy working hands-on with tools, tech, and seeing tangible results",
    },
    I: {
      name: "Thinker",
      about: "enjoy figuring out how things work, analyzing data, and solving complex problems",
    },
    A: {
      name: "Creator",
      about: "enjoy inventing new things and expressing ideas through visuals, words, sound, or design",
    },
    S: {
      name: "Helper",
      about: "enjoy communicating, explaining, caring for people, and helping others",
    },
    E: {
      name: "Leader",
      about: "enjoy persuading, organizing teams, taking responsibility, and taking initiative",
    },
    C: {
      name: "Organizer",
      about: "enjoy order, accuracy, and working with data, documents, and clear rules",
    },
  },
};

export function traitLabel(trait: Trait, lang: Lang): { name: string; about: string } {
  return TRAIT_LABELS[lang][trait] ?? TRAITS[trait];
}

export function formatStudyI18n(years: number, lang: Lang): string {
  if (lang === "ru") return formatStudy(years);
  if (lang === "kk") {
    if (years === 0) return "курстар / тәжірибе";
    return `${years} жыл`;
  }
  if (years === 0) return "courses / practice";
  return years === 1 ? "1 year" : `${years} years`;
}

export const COUNTRY_LABELS: Record<Lang, Record<string, string>> = {
  ru: {
    "40": "Казахстан",
    "113": "Россия",
    "97": "Узбекистан",
    "48": "Кыргызстан",
    "16": "Беларусь",
    "9": "Азербайджан",
    "28": "Грузия",
  },
  kk: {
    "40": "Қазақстан",
    "113": "Ресей",
    "97": "Өзбекстан",
    "48": "Қырғызстан",
    "16": "Беларусь",
    "9": "Әзербайжан",
    "28": "Грузия",
  },
  en: {
    "40": "Kazakhstan",
    "113": "Russia",
    "97": "Uzbekistan",
    "48": "Kyrgyzstan",
    "16": "Belarus",
    "9": "Azerbaijan",
    "28": "Georgia",
  },
};

export const CITY_LABELS: Record<"kk" | "en", Record<string, string>> = {
  kk: {
    // Казахстан
    "160": "Алматы",
    "159": "Астана",
    "205": "Шымкент",
    "177": "Қарағанды",
    "154": "Ақтөбе",
    "153": "Атырау",
    "152": "Ақтау",
    "181": "Павлодар",
    "194": "Өскемен",
    "185": "Семей",
    "187": "Тараз",
    "172": "Қостанай",
    "174": "Қызылорда",
    "193": "Орал",
    "180": "Петропавл",
    "190": "Теміртау",
    "192": "Түркістан",
    "176": "Көкшетау",
    "188": "Талдықорған",
    "198": "Екібастұз",
    "166": "Жезқазған",
    "182": "Рудный",
    "164": "Балқаш",
    "171": "Қонаев",
    // Россия
    "1": "Мәскеу",
    "2": "Санкт-Петербург",
    "41": "Калининград",
    "64": "Мурманск",
    "14": "Архангельск",
    "66": "Төменгі Новгород",
    "88": "Қазан",
    "78": "Самара",
    "24": "Волгоград",
    "76": "Дондағы Ростов",
    "53": "Краснодар",
    "99": "Уфа",
    "72": "Пермь",
    "3": "Екатеринбург",
    "95": "Түмен",
    "1381": "Сургут",
    "68": "Омбы",
    "4": "Новосібір",
    "54": "Красноярск",
    "35": "Иркутск",
    "80": "Якутск",
    "102": "Хабаровск",
    "22": "Владивосток",
    "44": "Петропавловск-Камчатский",
    // Узбекистан
    "2759": "Ташкент",
    "2778": "Самарқанд",
    "2781": "Бұхара",
    "2779": "Наманган",
    "2768": "Әндіжан",
    "2782": "Ферғана",
    "2780": "Нүкіс",
    "2783": "Қаршы",
    "2789": "Термез",
    "2790": "Науаи",
    "2786": "Жызақ",
    "2788": "Үргеніш",
    "2870": "Гүлістан",
    "2784": "Қоқан",
    "2787": "Шыршық",
    "2766": "Алмалық",
    "2767": "Ангрен",
    "2785": "Марғылан",
    "2922": "Хиуа",
    "2878": "Зарафшан",
    // Кыргызстан
    "2760": "Бішкек",
    "2796": "Ош",
    "2795": "Жалал-Абад",
    "2792": "Қаракөл",
    "2855": "Тоқмақ",
    "2794": "Нарын",
    "2793": "Талас",
    "2797": "Баткен",
    "2845": "Қара-Балта",
    "2857": "Өзген",
    "2842": "Балықшы",
    "2850": "Қызыл-Қия",
    "2858": "Шолпан-Ата",
    "2844": "Қант",
    "2851": "Майлуу-Суу",
    "2854": "Таш-Көмір",
    "2846": "Қара-Көл",
    "2853": "Сүлікті",
    "2843": "Исфана",
    "2849": "Қошқар-Ата",
    // Беларусь
    "1002": "Минск",
    "1003": "Гомель",
    "1004": "Могилёв",
    "1005": "Витебск",
    "1006": "Гродно",
    "1007": "Брест",
    // Азербайджан
    "2492": "Баку",
    "2494": "Гәнжа",
    "2495": "Сумқайыт",
    // Грузия
    "2758": "Тбилиси",
    "2814": "Батуми",
    "2813": "Кутаиси",
  },
  en: {
    // Kazakhstan
    "160": "Almaty",
    "159": "Astana",
    "205": "Shymkent",
    "177": "Karaganda",
    "154": "Aktobe",
    "153": "Atyrau",
    "152": "Aktau",
    "181": "Pavlodar",
    "194": "Ust-Kamenogorsk",
    "185": "Semey",
    "187": "Taraz",
    "172": "Kostanay",
    "174": "Kyzylorda",
    "193": "Uralsk",
    "180": "Petropavlovsk",
    "190": "Temirtau",
    "192": "Turkestan",
    "176": "Kokshetau",
    "188": "Taldykorgan",
    "198": "Ekibastuz",
    "166": "Zhezkazgan",
    "182": "Rudny",
    "164": "Balkhash",
    "171": "Konayev",
    // Russia
    "1": "Moscow",
    "2": "Saint Petersburg",
    "41": "Kaliningrad",
    "64": "Murmansk",
    "14": "Arkhangelsk",
    "66": "Nizhny Novgorod",
    "88": "Kazan",
    "78": "Samara",
    "24": "Volgograd",
    "76": "Rostov-on-Don",
    "53": "Krasnodar",
    "99": "Ufa",
    "72": "Perm",
    "3": "Yekaterinburg",
    "95": "Tyumen",
    "1381": "Surgut",
    "68": "Omsk",
    "4": "Novosibirsk",
    "54": "Krasnoyarsk",
    "35": "Irkutsk",
    "80": "Yakutsk",
    "102": "Khabarovsk",
    "22": "Vladivostok",
    "44": "Petropavlovsk-Kamchatsky",
    // Uzbekistan
    "2759": "Tashkent",
    "2778": "Samarkand",
    "2781": "Bukhara",
    "2779": "Namangan",
    "2768": "Andijan",
    "2782": "Fergana",
    "2780": "Nukus",
    "2783": "Karshi",
    "2789": "Termez",
    "2790": "Navoi",
    "2786": "Jizzakh",
    "2788": "Urgench",
    "2870": "Gulistan",
    "2784": "Kokand",
    "2787": "Chirchik",
    "2766": "Almalyk",
    "2767": "Angren",
    "2785": "Margilan",
    "2922": "Khiva",
    "2878": "Zarafshan",
    // Kyrgyzstan
    "2760": "Bishkek",
    "2796": "Osh",
    "2795": "Jalal-Abad",
    "2792": "Karakol",
    "2855": "Tokmok",
    "2794": "Naryn",
    "2793": "Talas",
    "2797": "Batken",
    "2845": "Kara-Balta",
    "2857": "Uzgen",
    "2842": "Balykchy",
    "2850": "Kyzyl-Kiya",
    "2858": "Cholpon-Ata",
    "2844": "Kant",
    "2851": "Mailuu-Suu",
    "2854": "Tash-Kumyr",
    "2846": "Kara-Kul",
    "2853": "Sulukta",
    "2843": "Isfana",
    "2849": "Kochkor-Ata",
    // Belarus
    "1002": "Minsk",
    "1003": "Gomel",
    "1004": "Mogilev",
    "1005": "Vitebsk",
    "1006": "Grodno",
    "1007": "Brest",
    "2334": "Bobruisk",
    "2239": "Baranovichi",
    "2311": "Borisov",
    "2251": "Pinsk",
    "2264": "Orsha",
    "2285": "Mozyr",
    "2328": "Soligorsk",
    "2366": "Novopolotsk",
    "2301": "Lida",
    "2323": "Molodechno",
    "2265": "Polotsk",
    "2280": "Zhlobin",
    "2291": "Svetlogorsk",
    "2289": "Rechitsa",
    // Azerbaijan
    "2492": "Baku",
    "2494": "Ganja",
    "2495": "Sumgayit",
    "2499": "Mingachevir",
    "2964": "Shirvan",
    "2498": "Lankaran",
    "2502": "Sheki",
    "2500": "Nakhchivan",
    "2816": "Yevlakh",
    "2497": "Guba",
    "2807": "Khachmaz",
    "2967": "Shamkir",
    "2625": "Barda",
    "2493": "Gabala",
    "2496": "Zagatala",
    "2982": "Astara",
    "2966": "Aghjabadi",
    "2968": "Salyan",
    "2627": "Goychay",
    "2503": "Shamakhi",
    // Georgia
    "2758": "Tbilisi",
    "2814": "Batumi",
    "2813": "Kutaisi",
    "2815": "Rustavi",
    "2824": "Gori",
    "2826": "Zugdidi",
    "2832": "Poti",
    "2836": "Telavi",
    "2820": "Akhaltsikhe",
    "2831": "Ozurgeti",
    "2834": "Samtredia",
    "2825": "Zestafoni",
    "2828": "Kobuleti",
    "2829": "Marneuli",
    "2838": "Khashuri",
    "2830": "Mtskheta",
    "2822": "Borjomi",
    "2841": "Chiatura",
  },
};

export function countryNameI18n(countryId: string, fallback: string, lang: Lang): string {
  return COUNTRY_LABELS[lang][countryId] ?? fallback;
}

export function cityNameI18n(hhId: string, fallback: string, lang: Lang): string {
  if (lang === "ru") return fallback;
  return CITY_LABELS[lang][hhId] ?? fallback;
}

export function placeNameI18n(place: Place, lang: Lang): string {
  if (lang === "ru") return place.name;
  if (place.format === "remote") return lang === "kk" ? "Қашықтан" : "Remote";
  if (place.city.hhId === place.country.id) return countryNameI18n(place.country.id, place.country.name, lang);
  return cityNameI18n(place.city.hhId, place.city.name, lang);
}

export function placeWhereI18n(place: Place, lang: Lang): string {
  if (lang === "ru") return place.where;
  if (place.format === "remote") {
    return lang === "kk" ? "қашықтан (бүкіл әлем)" : "remote worldwide";
  }
  const cName = countryNameI18n(place.country.id, place.country.name, lang);
  if (place.city.hhId === place.country.id) {
    return lang === "kk" ? `${cName}, барлық қала` : `across ${cName}`;
  }
  const cityName = cityNameI18n(place.city.hhId, place.city.name, lang);
  return lang === "kk" ? `${cityName} қаласында` : `in ${cityName}`;
}

export const KLIMOV_TYPES_I18N: Record<
  Lang,
  Record<KlimovType, { name: string; short: string; about: string; needs: string; examples: string }>
> = {
  ru: KLIMOV_TYPES,
  kk: {
    N: {
      name: "Адам – табиғат",
      short: "Табиғат",
      about: "Еңбек нысаны тірі табиғат болатын мамандықтар: өсімдіктер, жануарлар, микроағзалар және олардың тіршілік ортасы.",
      needs: "Байқағыштық, төзімділік пен табандылық, дамыған қиял, табиғатта және күрделі жағдайда жұмыс істеуге дайындық.",
      examples: "агроном, ветеринар, биолог, эколог, зоотехник, бағбан, зертханашы",
    },
    T: {
      name: "Адам – техника",
      short: "Техника",
      about: "Машиналар, механизмдер, аспаптар, материалдар және энергиямен байланысты мамандықтар: құрастыру, басқару және жөндеу.",
      needs: "Қимыл үйлесімділігі, дәл қабылдау, техникалық ойлау мен қиял, зейін қоя білу.",
      examples: "инженер, электрик, автомеханик, дәнекерлеуші, пилот, жүргізуші, құрылысшы",
    },
    H: {
      name: "Адам – адам",
      short: "Адамдар",
      about: "Еңбек нысаны адамдар болатын мамандықтар: оқыту, емдеу, қызмет көрсету, кеңес беру, басқару және қорғау.",
      needs: "Қарым-қатынасқа бейімділік, ізгі ниет, сабырлық, өзгелерді тыңдап түсіне білу, келісімге келу.",
      examples: "мұғалім, дәрігер, психолог, менеджер, заңгер, жаттықтырушы, полицей",
    },
    S: {
      name: "Адам – белгі жүйесі",
      short: "Белгілер",
      about: "Ақпаратпен байланысты мамандықтар: мәтіндер, сандар, формулалар, кестелер, сызбалар, карталар, бағдарламалық код.",
      needs: "Ұсақ-түйекке мұқияттылық, табандылық, логикалық ойлау, деректермен ұзақ уақыт жұмыс істей алу.",
      examples: "бағдарламашы, бухгалтер, деректер талдаушысы, аудармашы, геодезист, экономист",
    },
    A: {
      name: "Адам – көркем бейне",
      short: "Шығармашылық",
      about: "Шығармашылық мамандықтар: сурет, музыка, мәтін, сахна және дизайн арқылы көркем бейнелер жасау.",
      needs: "Көркемдік қабілет, шығармашылық қиял, дамыған көру қабілеті және бейнелі ойлау.",
      examples: "дизайнер, сәулетші, журналист, музыкант, видеограф, актёр",
    },
  },
  en: {
    N: {
      name: "People – Nature",
      short: "Nature",
      about: "Careers centered on living nature: plants, animals, microorganisms, and natural ecosystems.",
      needs: "Observation skills, patience and persistence, imagination, and readiness to work outdoors or in labs.",
      examples: "agronomist, veterinarian, biologist, ecologist, horticulturist, lab technician",
    },
    T: {
      name: "People – Technology",
      short: "Tech",
      about: "Careers focused on machines, mechanisms, instruments, materials, and energy: building, operating, and repairing them.",
      needs: "Good coordination, accurate perception, technical thinking, and strong focus.",
      examples: "engineer, electrician, mechanic, welder, pilot, truck driver, civil engineer",
    },
    H: {
      name: "People – People",
      short: "People",
      about: "Careers centered on interacting with people: teaching, healing, advising, managing, serving, and protecting.",
      needs: "Communication skills, empathy, composure, active listening, and conflict resolution.",
      examples: "teacher, doctor, psychologist, manager, lawyer, coach, police officer",
    },
    S: {
      name: "People – Sign Systems",
      short: "Data & Signs",
      about: "Careers working with structured information: text, numbers, formulas, tables, blueprints, maps, and code.",
      needs: "Attention to detail, persistence, logical thinking, and deep concentration on abstract material.",
      examples: "software developer, accountant, data analyst, translator, surveyor, economist",
    },
    A: {
      name: "People – Artistic Image",
      short: "Creative",
      about: "Creative careers: designing and performing artistic works in visuals, music, writing, stage, and design.",
      needs: "Artistic ability, creative imagination, strong visual sense, and expressive thinking.",
      examples: "designer, architect, journalist, musician, videographer, actor",
    },
  },
};

export const KLIMOV_QUESTIONS_I18N: Record<Lang, { a: string; b: string }[]> = {
  ru: KLIMOV_QUESTIONS,
  kk: [
    { a: "Жануарларға күтім жасау", b: "Машиналар мен аспаптарға қызмет көрсету (қадағалау, реттеу)" },
    { a: "Науқас адамдарға көмектесу, оларды емдеу", b: "Есептеу машиналарына кестелер, сызбалар, бағдарламалар құру" },
    { a: "Кітап иллюстрациялары, плакаттар, көркем ашықхаттар сапасын қадағалау", b: "Өсімдіктердің жай-күйін, өсуін бақылау" },
    { a: "Материалдарды өңдеу (ағаш, мата, металл, пластмасса және т.б.)", b: "Тауарды сатып алушыға жеткізу (жарнамалау, сату)" },
    { a: "Ғылыми-көпшілік кітаптар мен мақалаларды талқылау", b: "Көркем әдебиетті (пьесаларды, концерттерді) талқылау" },
    { a: "Төл өсіру (белгілі бір тұқымды жануарларды)", b: "Құрдастарды немесе кішілерді еңбек, оқу, спорт дағдыларына жаттықтыру" },
    { a: "Суреттерді көшіріп салу (немесе музыкалық аспаптарды күйге келтіру)", b: "Жүк көлігін немесе көтергіш техниканы (кран, трактор, тепловоз) басқару" },
    { a: "Адамдарға қажетті ақпаратты түсіндіру (анықтама бюросында, экскурсияда)", b: "Көрмелер мен витриналарды көркем безендіру (немесе қойылым дайындау)" },
    { a: "Заттарды, бұйымдарды (киім, техника) немесе тұрғын үйді жөндеу", b: "Мәтіндердегі, кестелердегі, суреттердегі қателерді тауып түзету" },
    { a: "Жануарларды емдеу", b: "Есептеулер мен математикалық есептер жүргізу" },
    { a: "Өсімдіктердің жаңа сұрыптарын шығару", b: "Жаңа өнеркәсіп бұйымдарын (машина, киім, үй, өнім) жобалау" },
    { a: "Адамдар арасындағы дауларды шешу, сендіру, түсіндіру", b: "Сызбалар, схемалар мен кестелерді тексеру, нақтылау, ретке келтіру" },
    { a: "Көркемөнерпаздар үйірмелеріне қатысу", b: "Микробтардың тіршілігін бақылап, зерттеу" },
    { a: "Медициналық аспаптар мен аппараттарды баптау, қызмет көрсету", b: "Жарақат, соққы, күйік кезінде адамдарға медициналық көмек көрсету" },
    { a: "Бақыланатын құбылыстар мен нысандар туралы дәл есептер жазу", b: "Оқиғаларды көркем суреттеу, бейнелеу" },
    { a: "Ауруханада зертханалық талдаулар жасау", b: "Науқастарды қабылдау, тексеру, сөйлесу және ем тағайындау" },
    { a: "Бөлме қабырғаларын немесе бұйым бетін бояу, өрнектеу", b: "Ғимараттарды монтаждау немесе машина, аспап құрастыру" },
    { a: "Театр, мұражайға баруды, экскурсия мен жорықтарды ұйымдастыру", b: "Сахнада ойнау, концерттерге қатысу" },
    { a: "Сызба бойынша бөлшектер, бұйымдар жасау, ғимарат салу", b: "Сызумен айналысу, сызбалар мен карталарды көшіру" },
    { a: "Өсімдік ауруларымен, орман мен бақ зиянкестерімен күресу", b: "Пернетақталы машиналарда және мәтін теру құрылғыларында жұмыс істеу" },
  ],
  en: [
    { a: "Care for animals", b: "Operate and maintain machines and instruments" },
    { a: "Help sick people and treat illnesses", b: "Build tables, diagrams, and computer programs" },
    { a: "Review the visual quality of book illustrations, posters, and prints", b: "Monitor the health and growth of plants" },
    { a: "Process materials (wood, fabric, metal, plastic, etc.)", b: "Promote and sell products to customers" },
    { a: "Discuss popular science books and articles", b: "Discuss fiction, plays, and concerts" },
    { a: "Raise young farm or domestic animals", b: "Coach peers or younger students in study, work, or sports" },
    { a: "Copy drawings and artwork (or tune musical instruments)", b: "Operate heavy machinery or vehicles (crane, tractor, locomotive)" },
    { a: "Explain helpful information to people (at an info desk or on tours)", b: "Design exhibitions and displays (or help stage plays and concerts)" },
    { a: "Repair things, appliances, clothing, or homes", b: "Find and fix errors in texts, tables, and drawings" },
    { a: "Treat sick animals", b: "Perform calculations and quantitative analysis" },
    { a: "Breed new varieties of plants", b: "Design and engineer new products (machines, clothes, buildings)" },
    { a: "Resolve disputes between people, persuade, and explain", b: "Check, refine, and organize blueprints, schematics, and tables" },
    { a: "Take part in creative arts clubs and performances", b: "Observe and study microscopic organisms" },
    { a: "Service and calibrate medical equipment and devices", b: "Provide medical aid for injuries, burns, and wounds" },
    { a: "Write precise reports on observed phenomena and measurements", b: "Write creative stories or artistic descriptions of events" },
    { a: "Run laboratory tests in a hospital", b: "Examine patients, talk with them, and prescribe treatment" },
    { a: "Paint or decorate walls and surfaces", b: "Assemble buildings, machinery, or technical equipment" },
    { a: "Organize trips to theaters, museums, and excursions", b: "Perform on stage or participate in concerts" },
    { a: "Build parts, products, or buildings from blueprints", b: "Draft and reproduce technical drawings and maps" },
    { a: "Protect plants, gardens, and forests from diseases and pests", b: "Work with keyboard-based data entry and text systems" },
  ],
};

export function klimovVerdictI18n(scores: Record<KlimovType, number>, lang: Lang): string {
  const types = KLIMOV_TYPES_I18N[lang];
  const sorted = KLIMOV_KEYS.map((t) => [t, scores[t]] as const).sort((a, b) => b[1] - a[1]);
  const top = sorted[0][1];
  const leaders = sorted.filter(([, s]) => s === top).map(([t]) => types[t].name);
  const middle = sorted.filter(([, s]) => s >= 4 && s <= 5).length;

  if (lang === "kk") {
    if (top >= 6 && leaders.length > 1) {
      return `Бірден бірнеше тип бойынша жоғары балл жинадың (${leaders.join(", ")}) — осы салалардың бәріне қызығушылығың айқын.`;
    }
    if (top <= 5 && middle >= 3) {
      return "Балдар біркелкі бөлінген: қызығушылықтарың кең, әлі нақты бір бағытқа тоқтамағансың. Бұл қалыпты — өзіңе не көбірек ұнайтынын түсіну үшін әртүрлі істерді байқап көр.";
    }
    return `Ең айқын қызығушылық «${leaders[0]}» типіне байқалады.`;
  }
  if (lang === "en") {
    if (top >= 6 && leaders.length > 1) {
      return `You scored equally high across multiple types (${leaders.join(", ")}) — your interests are strong in all of these areas.`;
    }
    if (top <= 5 && middle >= 3) {
      return "Your scores are spread fairly evenly: you have broad interests that haven't narrowed down yet. That's completely normal — try different activities to see what excites you most.";
    }
    return `Your strongest interest is in the "${leaders[0]}" type.`;
  }
  if (top >= 6 && leaders.length > 1) {
    return `У тебя одинаково высокие баллы сразу в нескольких типах (${leaders.join(", ")}) — интересы ярко выражены во всех этих областях.`;
  }
  if (top <= 5 && middle >= 3) {
    return "Баллы распределены довольно ровно: интересы у тебя широкие и пока не ярко выражены. Это нормально — попробуй разные занятия, чтобы понять, что нравится больше.";
  }
  return `Ярче всего выражен интерес к типу «${leaders[0]}».`;
}

const EVENTS_KK: Omit<CareerEvent, "professions">[] = [
  {
    title: "ЖОО-дағы ашық есік күндері",
    when: "Әдетте наурыз–мамыр",
    about: "Университеттер факультеттерді, зертханалар мен жатақханаларды көрсетіп, гранттар мен ҰБТ шекті балдары туралы айтады.",
    see: ["Зертханалар мен аудиториялар", "Студенттермен және оқытушылармен кездесу", "Сынақ дәрістері"],
    how: "ЖОО сайттарындағы «Талапкерге» бөлімін және олардың Instagram/Telegram парақшаларын қадағала. Тіркелу әдетте тегін.",
  },
  {
    title: "Колледждердегі ашық есік күндері",
    when: "Әдетте сәуір–маусым",
    about: "Колледждер 2–4 жылда мамандық береді және жиі мемлекеттік тапсырыс бойынша орындар ұсынады. Шеберханалар мен тәжірибені көруге болады.",
    see: ["Оқу шеберханалары", "Студенттердің жұмыстары", "9 және 11 сыныптан кейін түсу шарттары"],
    how: "Өз қалаңдағы колледжден немесе әкімдіктің білім басқармасынан сұра.",
  },
  {
    title: "Кәсіпорынға экскурсия",
    when: "Жыл бойы, жазылу арқылы",
    about: "Зауыттар, энергетикалық және тау-кен компаниялары оқушыларға экскурсиялар мен кәсіби бағдар бағдарламаларын өткізеді.",
    see: ["Өндіріс цехтары", "Диспетчерлік және басқару пульттері", "Инженерлер мен жұмысшылардың еңбегі"],
    how: "Сынып жетекшісінен немесе мектептің кәсіби бағдар берушісінен компанияның HR бөліміне сұраныс жазуды сұра.",
  },
  {
    title: "IT-хакатондар және технопарк күндері",
    when: "Жыл бойы",
    about: "Технопарктер мен IT-хабтар хакатондар, митаптар және IT-компания кеңселеріне экскурсиялар ұйымдастырады — оқушыларға да ашық.",
    see: ["IT-компания кеңсесінің құрылымы", "1–2 күнде командалық жоба жасау", "Индустрия менторлары"],
    how: "Өз қалаңдағы технопарктер мен IT-қауымдастықтардың Telegram-арналарынан хабарландыруларды қара.",
  },
  {
    title: "Ауруханадағы / медициналық университеттегі күн",
    when: "Көбіне көктемде",
    about: "Медициналық ЖОО мен клиникалар ашық есік күндерін өткізіп, манекен-пациенттері бар симуляциялық орталықтарды көрсетеді.",
    see: ["Симуляциялық орталық", "Зертхана жұмысы", "Дәрігерлер мен медбикелердің әңгімелері"],
    how: "Медициналық университеттер мен колледждердің сайттарын қадағала.",
  },
  {
    title: "«Маманмен бір күн» (job shadowing)",
    when: "Келісім бойынша",
    about: "Сен бір жұмыс күнін маманның жанында өткізіп, бәрін іштен көресің — мамандықты тексерудің ең шынайы жолы.",
    see: ["Шынайы жұмыс күні", "Сипаттамаларда жазылмайтын міндеттер", "Артықшылықтар мен кемшіліктер тікелей маманнан"],
    how: "Туыстарыңнан, ата-анаңның таныстарынан немесе мектеп түлектерінен сұра — көбі қуана келіседі.",
  },
  {
    title: "Бос орындар мен мамандықтар жәрмеңкесі",
    when: "Көктем және күз",
    about: "Жұмыспен қамту орталықтары, әкімдіктер мен ЖОО жәрмеңкелер өткізеді, онда жұмыс берушілер вакансиялар мен тағылымдамалар туралы айтады.",
    see: ["Компаниялардың стендтері", "Жұмыс берушілердің талаптары", "Тағылымдама бағдарламалары"],
    how: "Хабарландырулар жұмыспен қамту орталықтарында, әкімдіктерде және enbek.kz порталында жарияланады.",
  },
  {
    title: "Фермаға немесе агрохолдингке сапар",
    when: "Көктем–күз",
    about: "Заманауи ауыл шаруашылығы — бұл дрондар, топырақ датчиктері және спутниктік суреттер. Бәрін өз көзіңмен көруге болады.",
    see: ["Агротехника және дрондар", "Агроном мен ветеринардың жұмысы", "Өнімді қайта өңдеу"],
    how: "Өз өңіріңдегі аграрлық университеттен немесе колледжден оқушыларға арналған бағдарламалар туралы біл.",
  },
];

const EVENTS_EN: Omit<CareerEvent, "professions">[] = [
  {
    title: "University Open Houses",
    when: "Usually March–May",
    about: "Universities showcase faculties, labs, and dorms, and explain scholarships and entrance exam thresholds.",
    see: ["Labs and lecture halls", "Meetings with students and professors", "Sample lectures"],
    how: "Check the Admissions section on university websites and their Instagram/Telegram pages. Registration is usually free.",
  },
  {
    title: "College Open Houses",
    when: "Usually April–June",
    about: "Vocational colleges teach a trade in 2–4 years, often with state-funded seats. You can tour workshops and practical classes.",
    see: ["Training workshops", "Student projects", "Admission rules after grades 9 and 11"],
    how: "Check with local colleges or your city's education department.",
  },
  {
    title: "Company & Plant Tours",
    when: "Year-round, by request",
    about: "Factories, energy, and mining companies run student tours and career outreach programs.",
    see: ["Production floors", "Control rooms and dispatch centers", "Engineers and technicians at work"],
    how: "Ask your homeroom teacher or school career counselor to send a request to the company's HR team.",
  },
  {
    title: "IT Hackathons & Tech Hub Days",
    when: "Year-round",
    about: "Tech parks and IT hubs host hackathons, meetups, and office tours — many are open to high school students.",
    see: ["How an IT office works", "Building a team project in 1–2 days", "Mentors from the industry"],
    how: "Follow Telegram channels of tech hubs and developer communities in your city.",
  },
  {
    title: "Hospital / Medical School Visit",
    when: "Mostly in spring",
    about: "Medical schools and clinics host open days featuring simulation centers with patient mannequins.",
    see: ["Simulation center", "Clinical laboratory work", "Stories from doctors and nurses"],
    how: "Watch the websites of medical universities and nursing colleges.",
  },
  {
    title: "Job Shadowing Day",
    when: "By arrangement",
    about: "Spend one workday alongside a professional and see everything from the inside — the most honest way to test a career.",
    see: ["A real workday", "Everyday tasks rarely mentioned in guides", "Firsthand pros and cons"],
    how: "Ask relatives, family friends, or school alumni — many professionals are happy to host a student.",
  },
  {
    title: "Career & Job Fairs",
    when: "Spring and autumn",
    about: "Employment centers, municipalities, and universities host fairs where employers present openings and internships.",
    see: ["Company booths", "Employer requirements", "Internship programs"],
    how: "Announcements are posted by local employment centers, universities, and regional career portals.",
  },
  {
    title: "Farm or Agrotech Field Trip",
    when: "Spring–Autumn",
    about: "Modern agriculture uses drones, soil sensors, and satellite imagery. You can see it all live.",
    see: ["Agricultural machinery and drones", "Agronomists and vets at work", "Food processing"],
    how: "Ask an agricultural university or college in your region about student visits.",
  },
];

export function localizedEvents(lang: Lang): CareerEvent[] {
  if (lang === "ru") return EVENTS;
  const list = lang === "kk" ? EVENTS_KK : EVENTS_EN;
  return EVENTS.map((e, i) => ({ ...list[i], professions: e.professions }));
}
