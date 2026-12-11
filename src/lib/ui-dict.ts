import type { AccentColor } from "@/components/theme";
import type { Lang } from "./lang";

export type UiDict = {
  brand: string;
  nav: {
    catalog: string;
    test: string;
    events: string;
    about: string;
  };
  footer: {
    about: string;
    contacts: string;
    privacy: string;
    disclaimer: string;
  };
  controls: {
    themeToggleLight: string;
    themeToggleDark: string;
    accentLabel: string;
    languageLabel: string;
    accents: Record<AccentColor, string>;
    countryAria: string;
    cityAria: string;
    workFormatAria: string;
    onsite: string;
    onsiteTitle: string;
    remote: string;
    remoteTitle: string;
    remoteCityTitle: string;
    allCities: string;
  };
  home: {
    heroTitle: string;
    heroSubtitle: string;
    takeTest: string;
    careerDays: string;
  };
  catalog: {
    searchPlaceholder: string;
    clearSearch: string;
    sortName: string;
    sortDemand: string;
    sortSalary: string;
    sortStudy: string;
    allSpheres: string;
    foundCount: string;
    salary: string;
    salaryLiveTitle: (site: string) => string;
    salaryEstTitle: string;
    study: string;
    noVacancies: string;
    vacanciesCount: string;
    compareAdd: string;
    compareAdded: string;
    compareBar: string;
    compareRemoveTitle: string;
    comparePickOneMore: string;
    compareBtn: string;
    compareTitle: string;
    close: string;
    compareSalary: string;
    compareBeginner: string;
    compareExperienced: string;
    compareExpert: string;
    compareStudy: string;
    compareEnt: string;
    compareTraits: string;
    compareSkills: string;
    compareBenefit: string;
    rouletteTitle: string;
    rouletteSub: string;
    rouletteMore: string;
    rouletteSpinning: string;
    rouletteAgain: string;
    rouletteStart: string;
    askTitle: string;
    askSub: string;
    askPlaceholder: string;
    askLoading: string;
    askSubmit: string;
  };
  market: {
    remoteTitle: string;
    countryTitle: (countryName: string) => string;
    cityTitle: (cityName: string) => string;
    loading: (site: string) => string;
    fallbackNote: string;
    hasVacancies: string;
    noVacancies: string;
    withSalary: string;
    topDemand: string;
    topPaid: string;
    salaryHint: (minSample: number) => string;
    notEnoughData: string;
  };
  profession: {
    backAll: string;
    benefitTitle: string;
    similarTitle: string;
    careerPathTitle: string;
    careerPathHint: (where: string) => string;
    stepSchool: string;
    stepSchoolWhen: string;
    stepSchoolHead: string;
    stepSchoolBody: (ent: string) => string;
    stepStudy: string;
    stepStudyFewMonths: string;
    stepStudyHeadYears: (yearsText: string) => string;
    stepStudyHeadCourses: string;
    stepFirstJob: string;
    stepFirstJobWhen: string;
    stepFirstJobHead: (money: string) => string;
    stepFirstJobBody: (places: string) => string;
    stepExperience: string;
    stepExperienceWhen: string;
    stepExperienceHead: (money: string) => string;
    stepExperienceBody: (skills: string) => string;
    stepExpert: string;
    stepExpertWhen: string;
    stepExpertHead: (money: string) => string;
    stepExpertBody: string;
    nextBtn: string;
    tabTasks: string;
    tabSkills: string;
    tabWork: string;
    fitTitle: string;
    fitSub: string;
    fitYou: string;
    fitYes: string;
    fitNo: string;
    fitHigh: string;
    fitMid: string;
    fitLow: string;
    aiGuideTitle: (name: string, where: string) => string;
    aiWriting: string;
    aiRefresh: string;
  };
  cityStats: {
    salaryTitle: (where: string) => string;
    perMonth: (sign: string) => string;
    beginnerEst: string;
    experiencedEst: string;
    expertEst: string;
    liveMedianLabel: (site: string) => string;
    estNoteCity: string;
    estNoteCountry: string;
    estNoteConverted: string;
    estNoteSuffix: string;
    liveNote: (
      withSalary: number,
      sampled: number,
      site: string,
      convertedPart: string,
      net: number,
      gross: number,
      unmarkedPart: string,
      skippedPart: string,
    ) => string;
    liveConvertedPart: (n: number, inName: string) => string;
    liveUnmarkedPart: (n: number) => string;
    liveSkippedPart: (n: number) => string;
    liveFewNote: (site: string, withSalary: number, sampled: number, minSample: number) => string;
    vacanciesRemoteTitle: string;
    vacanciesWhereTitle: (where: string) => string;
    searchOnSite: (site: string) => string;
    searchingVacancies: string;
    noToken: (site: string) => string;
    loadError: (msg: string) => string;
    usualWorkplaces: string;
    openVacancies: (site: string) => string;
    asOf: string;
    remoteScope: string;
    onsiteScope: string;
    topEmployers: (sampled: number) => string;
    freshVacancies: string;
    noVacanciesNow: string;
  };
  test: {
    pageTitle: string;
    pageIntro: string;
    pageNote: string;
    pairOf: (step: number, total: number) => string;
    back: string;
    pairAria: (n: number) => string;
    prompt: string;
    altPair: (a: string, b: string) => string;
    letterA: string;
    letterB: string;
    or: string;
    keysHint: string;
    resultTitle: string;
    restart: string;
    inclinationsTitle: string;
    ofMax: (s: number, max: number) => string;
    whatMatters: string;
    forExample: string;
    matchingProfessions: string;
    whyFitsTitle: string;
    aiAnalyzing: string;
    radarHint: string;
  };
  events: {
    title: string;
    intro: string;
    whatYouSee: string;
    howToJoin: string;
    organizersTitle: string;
    organizersBody: string;
    writeUs: string;
  };
  about: {
    title: string;
    intro: string;
    whatTitle: string;
    whatCatalogLead: (count: number) => string;
    whatCatalogBody: string;
    whatMarketLead: string;
    whatMarketBody: string;
    whatTestLead: string;
    whatTestBody: string;
    whatEventsLead: string;
    whatEventsBody: string;
    dataTitle: string;
    dataP1: string;
    dataP2: string;
    contactsTitle: string;
    contactsBody: string;
    backCatalog: string;
    privacyLink: string;
  };
  privacy: {
    title: string;
    intro: string;
    s1Title: string;
    s1Body: string;
    s2Title: string;
    s2P1: string;
    s2P2Before: string;
    s2GoogleSettings: string;
    s2P2Mid: string;
    s2GooglePolicy: string;
    s3Title: string;
    s3Body: string;
    s4Title: string;
    s4Before: string;
    s4OrPage: string;
    s4AboutLink: string;
  };
  aiErrors: {
    empty: string;
    network: string;
    status: (code: number) => string;
  };
};

export const UI: Record<Lang, UiDict> = {
  ru: {
    brand: "Атлас профессий",
    nav: { catalog: "Каталог", test: "Тест", events: "Дни профессий", about: "О нас" },
    footer: {
      about: "О нас",
      contacts: "Контакты",
      privacy: "Политика конфиденциальности",
      disclaimer: "Зарплаты и вакансии носят справочный характер.",
    },
    controls: {
      themeToggleLight: "Включить светлую тему",
      themeToggleDark: "Включить тёмную тему",
      accentLabel: "Цвет темы",
      languageLabel: "Язык",
      accents: { blue: "Синий", emerald: "Зелёный", violet: "Фиолетовый", amber: "Янтарный" },
      countryAria: "Страна",
      cityAria: "Город",
      workFormatAria: "Формат работы",
      onsite: "На месте",
      onsiteTitle: "На месте работодателя — вакансии в городах выбранной страны",
      remote: "Удалённо",
      remoteTitle: "Удалённая работа — вакансии со всего мира",
      remoteCityTitle: "Для удалённой работы город не важен — ищем по всему миру",
      allCities: "Все города",
    },
    home: {
      heroTitle: "Не знаешь, куда поступать после школы? Давай разберёмся вместе.",
      heroSubtitle: "60+ профессий с зарплатами, вакансиями и сроками обучения. Выбери профессию — ИИ расскажет подробнее.",
      takeTest: "Пройти тест за 5 минут →",
      careerDays: "Дни профессий",
    },
    catalog: {
      searchPlaceholder: "Поиск профессии: врач, программист, дизайнер…",
      clearSearch: "Очистить поиск",
      sortName: "По алфавиту",
      sortDemand: "Больше всего вакансий",
      sortSalary: "Сначала с высокой зарплатой",
      sortStudy: "Сначала с коротким обучением",
      allSpheres: "Все сферы",
      foundCount: "Найдено:",
      salary: "Зарплата",
      salaryLiveTitle: (site) => `Медиана по вакансиям ${site}`,
      salaryEstTitle: "Оценка по базе",
      study: "Учиться",
      noVacancies: "Нет вакансий",
      vacanciesCount: "Вакансий:",
      compareAdd: "+ Сравнить",
      compareAdded: "✓ В сравнении",
      compareBar: "Сравнение:",
      compareRemoveTitle: "Убрать из сравнения",
      comparePickOneMore: "Выбери ещё одну",
      compareBtn: "Сравнить",
      compareTitle: "Сравнение профессий",
      close: "Закрыть ✕",
      compareSalary: "Зарплата",
      compareBeginner: "Начинающий",
      compareExperienced: "Опытный",
      compareExpert: "Эксперт",
      compareStudy: "Обучение",
      compareEnt: "Предметы ЕНТ",
      compareTraits: "Тип личности",
      compareSkills: "Навыки",
      compareBenefit: "Польза людям",
      rouletteTitle: "Не знаешь, с чего начать?",
      rouletteSub: "Открой случайную профессию.",
      rouletteMore: "Подробнее",
      rouletteSpinning: "Крутим…",
      rouletteAgain: "Ещё раз",
      rouletteStart: "Случайная профессия",
      askTitle: "Не нашёл профессию? Спроси ИИ",
      askSub: "Напиши название — ИИ расскажет о профессии, обучении и зарплате.",
      askPlaceholder: "Например: сомелье, урбанист, пилот дронов",
      askLoading: "Пишу…",
      askSubmit: "Рассказать",
    },
    market: {
      remoteTitle: "Рынок удалённой работы",
      countryTitle: (c) => `Рынок труда: ${c}, все города`,
      cityTitle: (c) => `Рынок труда: ${c}`,
      loading: (site) => `Загружаем вакансии с ${site}…`,
      fallbackNote: "Показываем ориентировочные зарплаты по базе.",
      hasVacancies: "Есть вакансии",
      noVacancies: "Без вакансий",
      withSalary: "С известной зарплатой",
      topDemand: "Больше всего вакансий",
      topPaid: "Самые высокие зарплаты",
      salaryHint: (min) => `медиана в месяц (от ${min} вакансий)`,
      notEnoughData: "Пока мало данных.",
    },
    profession: {
      backAll: "← Все профессии",
      benefitTitle: "Чем полезна людям",
      similarTitle: "Похожие профессии",
      careerPathTitle: "Путь к профессии",
      careerPathHint: (where) => `Нажимай на шаги · зарплата ${where}`,
      stepSchool: "Школа",
      stepSchoolWhen: "10–11 класс",
      stepSchoolHead: "Готовься к ЕНТ",
      stepSchoolBody: (ent) => `Профильные предметы: ${ent}. Чем выше баллы, тем больше шансов на грант.`,
      stepStudy: "Учёба",
      stepStudyFewMonths: "несколько месяцев",
      stepStudyHeadYears: (y) => `Учиться ${y}`,
      stepStudyHeadCourses: "Можно начать с курсов",
      stepFirstJob: "Первая работа",
      stepFirstJobWhen: "0–1 год",
      stepFirstJobHead: (m) => `Около ${m} в месяц`,
      stepFirstJobBody: (places) => `Начинаешь с простых задач под присмотром опытных коллег. Где искать: ${places}.`,
      stepExperience: "Опыт",
      stepExperienceWhen: "2–5 лет",
      stepExperienceHead: (m) => `Около ${m} в месяц`,
      stepExperienceBody: (skills) => `Работаешь самостоятельно. Ключевые навыки на этом этапе: ${skills}.`,
      stepExpert: "Эксперт",
      stepExpertWhen: "5+ лет",
      stepExpertHead: (m) => `До ${m} в месяц`,
      stepExpertBody: "Берёшь сложные задачи, учишь новичков, можешь вырасти до руководителя или открыть своё дело.",
      nextBtn: "Дальше →",
      tabTasks: "Что делает",
      tabSkills: "Навыки",
      tabWork: "Где работать",
      fitTitle: "Подходит ли тебе?",
      fitSub: "Ответь честно — это про тебя?",
      fitYou: "Ты",
      fitYes: "Да",
      fitNo: "Не очень",
      fitHigh: "По характеру — отличное совпадение! Загляни на день открытых дверей и посмотри работу вживую.",
      fitMid: "Неплохое совпадение. Чего-то может не хватать, но многое развивается с опытом.",
      fitLow: "Похоже, эта работа не очень в твоём характере. Посмотри похожие профессии ниже или пройди тест.",
      aiGuideTitle: (name, where) => `ИИ-гид: «${name}» ${where}`,
      aiWriting: "Пишу…",
      aiRefresh: "Обновить",
    },
    cityStats: {
      salaryTitle: (where) => `Зарплата ${where}`,
      perMonth: (sign) => `${sign} в месяц`,
      beginnerEst: "Начинающий (0–1 год), оценка",
      experiencedEst: "Опытный (2–5 лет), оценка",
      expertEst: "Эксперт (5+ лет), оценка",
      liveMedianLabel: (site) => `Медиана по вакансиям ${site}`,
      estNoteCity: "Оценка по уровням опыта — из нашей базы с поправкой на город",
      estNoteCountry: "Оценка по уровням опыта — из нашей базы в среднем по стране",
      estNoteConverted: ", пересчитана по уровню зарплат и курсу валют",
      estNoteSuffix: ", это не данные вакансий.",
      liveNote: (ws, sampled, site, conv, net, gross, unm, skip) =>
        `Медиана посчитана по ${ws} из ${sampled} последних вакансий ${site}, где указана месячная зарплата (середина вилки или единственная граница).${conv} Из них «на руки» — ${net}, до вычета налогов — ${gross}${unm}.${skip}`,
      liveConvertedPart: (n, inName) => ` ${n} из них — в другой валюте, пересчитаны ${inName} по курсу hh.`,
      liveUnmarkedPart: (n) => `, без пометки — ${n}`,
      liveSkippedPart: (n) => ` Ещё ${n} — оплата за смену, час, вахту или в неизвестной валюте, в расчёт не входят.`,
      liveFewNote: (site, ws, sampled, min) =>
        `По вакансиям ${site} медиану не считаем: месячную зарплату указали только в ${ws} из ${sampled} последних вакансий, нужно хотя бы ${min}.`,
      vacanciesRemoteTitle: "Удалённые вакансии",
      vacanciesWhereTitle: (where) => `Вакансии ${where}`,
      searchOnSite: (site) => `Этот поиск на ${site} →`,
      searchingVacancies: "Ищем вакансии…",
      noToken: (site) => `Подключение к API ${site} не настроено.`,
      loadError: (msg) => `Не удалось получить вакансии${msg ? `: ${msg}` : ""}.`,
      usualWorkplaces: "Где обычно работают (из нашей базы):",
      openVacancies: (site) => `Открытых вакансий на ${site}:`,
      asOf: "на",
      remoteScope: " · удалённо, все страны hh",
      onsiteScope: " · на месте работодателя",
      topEmployers: (sampled) => `У кого несколько вакансий (среди последних ${sampled})`,
      freshVacancies: "Свежие вакансии",
      noVacanciesNow: "Сейчас вакансий нет.",
    },
    test: {
      pageTitle: "Какая профессия тебе подходит?",
      pageIntro:
        "20 пар занятий — в каждой выбери то, что тебе ближе. Представь, что ты уже всему обучен(а) и можешь делать любую работу. Долго не раздумывай: правильных ответов нет. Тест определит, к какому из пяти типов профессий у тебя больше склонность, подберёт профессии, а ИИ объяснит почему.",
      pageNote: "Методика: дифференциально-диагностический опросник (ДДО) Е. А. Климова. Тест помогает задуматься, но не ставит диагноз.",
      pairOf: (step, total) => `Пара ${step} из ${total}`,
      back: "← Назад",
      pairAria: (n) => `Пара ${n}`,
      prompt: "Что бы ты выбрал(а)?",
      altPair: (a, b) => `Слева: ${a}. Справа: ${b}`,
      letterA: "А",
      letterB: "Б",
      or: "или",
      keysHint: "Можно отвечать клавишами ← и →",
      resultTitle: "Твой результат",
      restart: "Пройти заново",
      inclinationsTitle: "Склонности к типам профессий",
      ofMax: (s, max) => `${s} из ${max}`,
      whatMatters: "Что важно: ",
      forExample: "Например: ",
      matchingProfessions: "Подходящие профессии",
      whyFitsTitle: "Почему именно это тебе подходит",
      aiAnalyzing: "ИИ анализирует твои ответы…",
      radarHint: "Наведи или нажми на вершину диаграммы, чтобы узнать о типе подробнее.",
    },
    events: {
      title: "Дни профессий: посмотри работу вживую",
      intro:
        "Лучший способ понять профессию — увидеть, где и как работают специалисты. Здесь собраны форматы, которые доступны школьникам в Казахстане, и подсказки, как на них попасть.",
      whatYouSee: "Что увидишь",
      howToJoin: "Как попасть",
      organizersTitle: "Для школ и организаторов:",
      organizersBody:
        "даты экскурсий и дней открытых дверей меняются каждый год — уточняй их на сайтах вузов, колледжей и компаний. Если хотите предложить мероприятие в подборку,",
      writeUs: "напишите нам",
    },
    about: {
      title: "О проекте «Атлас профессий»",
      intro:
        "«Атлас профессий» (profatlas.me) — независимый профориентационный справочник для старшеклассников, выпускников и их родителей в Казахстане, России и соседних странах. Мы помогаем спокойно разобраться в современных профессиях, сравнить их между собой и выбрать направление для учёбы.",
      whatTitle: "Что есть на сайте",
      whatCatalogLead: (n) => `Каталог из ${n} профессий:`,
      whatCatalogBody: "понятные описания, ключевые навыки, сроки обучения, этапы карьерного роста и чек-листы «подойдёт ли тебе».",
      whatMarketLead: "Ориентиры по рынку труда:",
      whatMarketBody: "сводка по открытым вакансиям и медианным зарплатам в выбранном городе и по удалённой работе.",
      whatTestLead: "Профориентационный тест:",
      whatTestBody: "бесплатный опросник по методике ДДО Е. А. Климова с подбором подходящих направлений.",
      whatEventsLead: "Дни профессий:",
      whatEventsBody: "подборка форматов, где школьники могут увидеть работу специалистов вживую.",
      dataTitle: "Откуда берутся данные",
      dataP1:
        "Описания профессий, учебные траектории и требования к навыкам составлены редакцией проекта и регулярно дополняются. Информация о вакансиях и зарплатах опирается на открытые данные сервисов поиска работы (hh) и справочные оценки по базе.",
      dataP2:
        "Все цифры на сайте носят информационный характер: перед поступлением или выбором курсов рекомендуем сверять условия приёма и программы на официальных сайтах вузов, колледжей и работодателей.",
      contactsTitle: "Контакты",
      contactsBody:
        "Нашли неточность, хотите предложить новую профессию, добавить день открытых дверей вашей школы или вуза либо обсудить сотрудничество? Напишите автору проекта в Telegram:",
      backCatalog: "← Вернуться в каталог",
      privacyLink: "Политика конфиденциальности",
    },
    privacy: {
      title: "Политика конфиденциальности",
      intro: "Настоящая политика описывает, какие данные используются при работе с сайтом «Атлас профессий» (profatlas.me).",
      s1Title: "1. Персональные данные",
      s1Body:
        "Сайт не требует регистрации и не собирает ваши имя, электронную почту, номер телефона или другие персональные данные. Выбранный город, формат работы и результаты профориентационного теста обрабатываются непосредственно в вашем браузере.",
      s2Title: "2. Реклама Google AdSense и файлы cookie",
      s2P1:
        "На сайте могут отображаться рекламные объявления сервиса Google AdSense. Сторонние поставщики, включая Google, используют файлы cookie для показа объявлений на основе ваших предыдущих посещений этого и других сайтов в интернете.",
      s2P2Before:
        "Использование рекламных файлов cookie позволяет Google и его партнёрам показывать более релевантную рекламу. Вы можете отключить персонализированную рекламу в",
      s2GoogleSettings: "Настройках рекламных предпочтений Google",
      s2P2Mid: ", а также ознакомиться с",
      s2GooglePolicy: "политикой Google в отношении рекламы",
      s3Title: "3. Внешние ссылки и сервисы",
      s3Body:
        "Сайт может содержать ссылки на внешние ресурсы (например, сервисы поиска работы, сайты учебных заведений или Telegram). Мы не контролируем политику конфиденциальности сторонних сайтов и рекомендуем знакомиться с ней отдельно.",
      s4Title: "4. Контакты",
      s4Before: "По любым вопросам, связанным с работой сайта или этой политикой, вы можете связаться с автором проекта в Telegram:",
      s4OrPage: "или на странице",
      s4AboutLink: "«О нас и контакты»",
    },
    aiErrors: {
      empty: "ИИ не вернул ответ. Попробуй ещё раз.",
      network: "Не удалось связаться с сервером",
      status: (c) => `Ошибка ${c}`,
    },
  },

  kk: {
    brand: "Мамандықтар атласы",
    nav: { catalog: "Каталог", test: "Тест", events: "Мамандық күндері", about: "Біз туралы" },
    footer: {
      about: "Біз туралы",
      contacts: "Байланыс",
      privacy: "Құпиялылық саясаты",
      disclaimer: "Жалақы мен бос орындар анықтамалық сипатқа ие.",
    },
    controls: {
      themeToggleLight: "Жарық тақырыпты қосу",
      themeToggleDark: "Қараңғы тақырыпты қосу",
      accentLabel: "Тақырып түсі",
      languageLabel: "Тіл",
      accents: { blue: "Көк", emerald: "Жасыл", violet: "Күлгін", amber: "Сары" },
      countryAria: "Ел",
      cityAria: "Қала",
      workFormatAria: "Жұмыс форматы",
      onsite: "Кеңседе",
      onsiteTitle: "Жұмыс берушінің орнында — таңдалған ел қалаларындағы бос орындар",
      remote: "Қашықтан",
      remoteTitle: "Қашықтан жұмыс — бүкіл әлем бойынша бос орындар",
      remoteCityTitle: "Қашықтан жұмыс үшін қала маңызды емес — барлық елден іздейміз",
      allCities: "Барлық қалалар",
    },
    home: {
      heroTitle: "Мектептен кейін қайда түсуді білмейсің бе? Бірге анықтайық.",
      heroSubtitle: "Жалақысы, бос орындары және оқу мерзімі бар 60+ мамандық. Мамандықты таңда — ЖИ толық айтып береді.",
      takeTest: "5 минутта тест тапсыру →",
      careerDays: "Мамандық күндері",
    },
    catalog: {
      searchPlaceholder: "Мамандық іздеу: дәрігер, бағдарламашы, дизайнер…",
      clearSearch: "Іздеуді тазалау",
      sortName: "Әліпби бойынша",
      sortDemand: "Бос орындар саны бойынша",
      sortSalary: "Жоғары жалақы бойынша",
      sortStudy: "Қысқа оқу мерзімі бойынша",
      allSpheres: "Барлық сала",
      foundCount: "Табылды:",
      salary: "Жалақы",
      salaryLiveTitle: (site) => `${site} бос орындары бойынша медиана`,
      salaryEstTitle: "База бойынша бағалау",
      study: "Оқу мерзімі",
      noVacancies: "Бос орын жоқ",
      vacanciesCount: "Бос орын:",
      compareAdd: "+ Салыстыру",
      compareAdded: "✓ Салыстыруда",
      compareBar: "Салыстыру:",
      compareRemoveTitle: "Салыстырудан алу",
      comparePickOneMore: "Тағы біреуін таңда",
      compareBtn: "Салыстыру",
      compareTitle: "Мамандықтарды салыстыру",
      close: "Жабу ✕",
      compareSalary: "Жалақы",
      compareBeginner: "Жаңадан бастаған",
      compareExperienced: "Тәжірибелі",
      compareExpert: "Сарапшы",
      compareStudy: "Оқу",
      compareEnt: "ҰБТ пәндері",
      compareTraits: "Тұлға типі",
      compareSkills: "Дағдылар",
      compareBenefit: "Адамдарға пайдасы",
      rouletteTitle: "Неден бастауды білмейсің бе?",
      rouletteSub: "Кездейсоқ мамандықты аш.",
      rouletteMore: "Толығырақ",
      rouletteSpinning: "Айналдыруда…",
      rouletteAgain: "Тағы да",
      rouletteStart: "Кездейсоқ мамандық",
      askTitle: "Мамандық табылмады ма? ЖИ-дан сұра",
      askSub: "Атауын жаз — ЖИ мамандық, оқу және жалақы туралы айтып береді.",
      askPlaceholder: "Мысалы: сомелье, урбанист, дрон пилоты",
      askLoading: "Жазуда…",
      askSubmit: "Айтып бер",
    },
    market: {
      remoteTitle: "Қашықтан жұмыс нарығы",
      countryTitle: (c) => `Еңбек нарығы: ${c}, барлық қала`,
      cityTitle: (c) => `Еңбек нарығы: ${c}`,
      loading: (site) => `${site} сайтынан бос орындар жүктелуде…`,
      fallbackNote: "База бойынша шамамен жалақы көрсетілуде.",
      hasVacancies: "Бос орын бар",
      noVacancies: "Бос орын жоқ",
      withSalary: "Жалақысы көрсетілген",
      topDemand: "Бос орын ең көп",
      topPaid: "Ең жоғары жалақылар",
      salaryHint: (min) => `айлық медиана (кемі ${min} бос орын)`,
      notEnoughData: "Әзірге дерек жеткіліксіз.",
    },
    profession: {
      backAll: "← Барлық мамандықтар",
      benefitTitle: "Адамдарға қандай пайдасы бар",
      similarTitle: "Ұқсас мамандықтар",
      careerPathTitle: "Мамандыққа жол",
      careerPathHint: (where) => `Қадамдарды бас · жалақы ${where}`,
      stepSchool: "Мектеп",
      stepSchoolWhen: "10–11 сынып",
      stepSchoolHead: "ҰБТ-ға дайындал",
      stepSchoolBody: (ent) => `Бейіндік пәндер: ${ent}. Балл неғұрлым жоғары болса, грантқа мүмкіндік соғұрлым көп.`,
      stepStudy: "Оқу",
      stepStudyFewMonths: "бірнеше ай",
      stepStudyHeadYears: (y) => `${y} оқу`,
      stepStudyHeadCourses: "Курстардан бастауға болады",
      stepFirstJob: "Алғашқы жұмыс",
      stepFirstJobWhen: "0–1 жыл",
      stepFirstJobHead: (m) => `Айына шамамен ${m}`,
      stepFirstJobBody: (places) => `Тәжірибелі әріптестердің жетекшілігімен қарапайым міндеттерден бастайсың. Қайдан іздеуге болады: ${places}.`,
      stepExperience: "Тәжірибе",
      stepExperienceWhen: "2–5 жыл",
      stepExperienceHead: (m) => `Айына шамамен ${m}`,
      stepExperienceBody: (skills) => `Өз бетіңше жұмыс істейсің. Осы кезеңдегі негізгі дағдылар: ${skills}.`,
      stepExpert: "Сарапшы",
      stepExpertWhen: "5+ жыл",
      stepExpertHead: (m) => `Айына ${m} дейін`,
      stepExpertBody: "Күрделі міндеттерді шешесің, жаңадан келгендерді үйретесің, жетекші бола аласың немесе өз ісіңді аша аласың.",
      nextBtn: "Келесі →",
      tabTasks: "Не істейді",
      tabSkills: "Дағдылар",
      tabWork: "Қайда жұмыс істейді",
      fitTitle: "Саған сәйкес пе?",
      fitSub: "Шынайы жауап бер — бұл сен туралы ма?",
      fitYou: "Сен",
      fitYes: "Иә",
      fitNo: "Онша емес",
      fitHigh: "Мінезіңе өте жақсы сәйкес келеді! Ашық есік күніне барып, жұмысты көзбен көріп қайт.",
      fitMid: "Жақсы сәйкестік. Кейбір дағдылар жетіспеуі мүмкін, бірақ көбі тәжірибемен келеді.",
      fitLow: "Бұл жұмыс мінезіңе онша сәйкес емес сияқты. Төмендегі ұқсас мамандықтарды қара немесе тест тапсыр.",
      aiGuideTitle: (name, where) => `ЖИ-гид: «${name}» (${where})`,
      aiWriting: "Жазуда…",
      aiRefresh: "Жаңарту",
    },
    cityStats: {
      salaryTitle: (where) => `Жалақы (${where})`,
      perMonth: (sign) => `айына ${sign}`,
      beginnerEst: "Жаңадан бастаған (0–1 жыл), бағалау",
      experiencedEst: "Тәжірибелі (2–5 жыл), бағалау",
      expertEst: "Сарапшы (5+ жыл), бағалау",
      liveMedianLabel: (site) => `${site} бос орындары бойынша медиана`,
      estNoteCity: "Тәжірибе деңгейі бойынша бағалау — қалаға түзетумен біздің базадан",
      estNoteCountry: "Тәжірибе деңгейі бойынша бағалау — ел бойынша орташа базадан",
      estNoteConverted: ", жалақы деңгейі мен валюта бағамы бойынша қайта есептелген",
      estNoteSuffix: ", бұл бос орындар дерегі емес.",
      liveNote: (ws, sampled, site, conv, net, gross, unm, skip) =>
        `Медиана ${site} соңғы ${sampled} бос орнының айлық жалақысы көрсетілген ${ws} вакансиясы бойынша есептелді.${conv} Оның ішінде «қолға» — ${net}, салыққа дейін — ${gross}${unm}.${skip}`,
      liveConvertedPart: (n, inName) => ` Соның ${n}-і басқа валютада, hh бағамымен ${inName} аударылды.`,
      liveUnmarkedPart: (n) => `, белгісіз — ${n}`,
      liveSkippedPart: (n) => ` Тағы ${n} — ауысым, сағат, вахта немесе белгісіз валюта, есепке кірмейді.`,
      liveFewNote: (site, ws, sampled, min) =>
        `${site} бойынша медиана есептелмеді: айлық жалақы соңғы ${sampled} бос орынның тек ${ws}-інде көрсетілген (кемі ${min} керек).`,
      vacanciesRemoteTitle: "Қашықтан бос орындар",
      vacanciesWhereTitle: (where) => `Бос орындар (${where})`,
      searchOnSite: (site) => `${site} сайтынан ашу →`,
      searchingVacancies: "Бос орындар ізделуде…",
      noToken: (site) => `${site} API қосылымы бапталмаған.`,
      loadError: (msg) => `Бос орындарды алу мүмкін болмады${msg ? `: ${msg}` : ""}.`,
      usualWorkplaces: "Әдетте қайда жұмыс істейді (базадан):",
      openVacancies: (site) => `${site} сайтындағы ашық бос орындар:`,
      asOf: "күні:",
      remoteScope: " · қашықтан, барлық hh елдері",
      onsiteScope: " · жұмыс берушінің орнында",
      topEmployers: (sampled) => `Бірнеше бос орны бар компаниялар (соңғы ${sampled} ішінде)`,
      freshVacancies: "Жаңа бос орындар",
      noVacanciesNow: "Қазір бос орындар жоқ.",
    },
    test: {
      pageTitle: "Саған қандай мамандық сәйкес келеді?",
      pageIntro:
        "20 жұп іс-әрекет — әрқайсысынан өзіңе жақынын таңда. Барлық нәрсені үйреніп алдың және кез келген жұмысты істей аласың деп елестет. Ұзақ ойланба: дұрыс не бұрыс жауап жоқ. Тест 5 мамандық типінің қайсысына бейім екеніңді анықтап, мамандықтарды іріктейді, ал ЖИ себебін түсіндіреді.",
      pageNote: "Әдістеме: Е. А. Климовтың дифференциалды-диагностикалық сауалнамасы (ДДС). Тест ойлануға көмектеседі, бірақ нақты диагноз қоймайды.",
      pairOf: (step, total) => `${total} жұптың ${step}-і`,
      back: "← Артқа",
      pairAria: (n) => `${n}-жұп`,
      prompt: "Қайсысын таңдар едің?",
      altPair: (a, b) => `Сол жақта: ${a}. Оң жақта: ${b}`,
      letterA: "А",
      letterB: "Б",
      or: "немесе",
      keysHint: "Пернетақтадағы ← және → батырмаларымен жауап беруге болады",
      resultTitle: "Сенің нәтижең",
      restart: "Қайта өту",
      inclinationsTitle: "Мамандық типтеріне бейімділік",
      ofMax: (s, max) => `${max} ішінен ${s}`,
      whatMatters: "Маңыздысы: ",
      forExample: "Мысалы: ",
      matchingProfessions: "Сәйкес келетін мамандықтар",
      whyFitsTitle: "Неге дәл осылар саған сәйкес",
      aiAnalyzing: "ЖИ жауаптарыңды талдауда…",
      radarHint: "Тип туралы толығырақ білу үшін диаграмма төбесіне меңзерді апар немесе бас.",
    },
    events: {
      title: "Мамандық күндері: жұмысты көзбен көр",
      intro:
        "Мамандықты түсінудің ең жақсы жолы — мамандардың қайда және қалай жұмыс істейтінін өз көзіңмен көру. Мұнда оқушыларға қолжетімді форматтар мен оларға қалай қатысуға болатыны жиналған.",
      whatYouSee: "Нені көресің",
      howToJoin: "Қалай қатысуға болады",
      organizersTitle: "Мектептер мен ұйымдастырушыларға:",
      organizersBody:
        "экскурсиялар мен ашық есік күндерінің мерзімі жыл сайын өзгереді — ЖОО, колледж және компания сайттарынан нақтыла. Іс-шараны тізімге қосқың келсе,",
      writeUs: "бізге жаз",
    },
    about: {
      title: "«Мамандықтар атласы» жобасы туралы",
      intro:
        "«Мамандықтар атласы» (profatlas.me) — Қазақстан, Ресей және көрші елдердегі жоғары сынып оқушылары, түлектер мен ата-аналарға арналған тәуелсіз кәсіби бағдар беру анықтамалығы. Заманауи мамандықтарды салыстырып, оқу бағытын саналы түрде таңдауға көмектесеміз.",
      whatTitle: "Сайтта не бар",
      whatCatalogLead: (n) => `${n} мамандықтан тұратын каталог:`,
      whatCatalogBody: "түсінікті сипаттамалар, негізгі дағдылар, оқу мерзімі, мансап жолы және «саған сәйкес пе?» чек-листері.",
      whatMarketLead: "Еңбек нарығының бағдары:",
      whatMarketBody: "таңдалған қаладағы және қашықтан жұмыстағы ашық бос орындар мен медианалық жалақылар.",
      whatTestLead: "Кәсіби бағдар тесті:",
      whatTestBody: "Е. А. Климовтың ДДС әдістемесі бойынша тегін сауалнама және мамандық іріктеу.",
      whatEventsLead: "Мамандық күндері:",
      whatEventsBody: "оқушылар мамандардың жұмысын тікелей көре алатын іс-шара форматтары.",
      dataTitle: "Деректер қайдан алынады",
      dataP1:
        "Мамандық сипаттамалары, оқу бағыттары мен дағдылар жоба редакциясымен дайындалып, үнемі толықтырылып отырады. Бос орындар мен жалақы туралы деректер жұмыс іздеу сервистерінің (hh) ашық деректері мен база бағалауына сүйенеді.",
      dataP2:
        "Сайттағы барлық сандар ақпараттық сипатқа ие: оқуға түсер алдында қабылдау шарттарын ЖОО, колледж және жұмыс берушілердің ресми сайттарынан тексеруді ұсынамыз.",
      contactsTitle: "Байланыс",
      contactsBody:
        "Қате тапсаңыз, жаңа мамандық немесе мектеп/ЖОО ашық есік күнін ұсынғыңыз келсе, не ынтымақтастық бойынша жоба авторына Telegram арқылы жазыңыз:",
      backCatalog: "← Каталогқа оралу",
      privacyLink: "Құпиялылық саясаты",
    },
    privacy: {
      title: "Құпиялылық саясаты",
      intro: "Бұл саясат «Мамандықтар атласы» (profatlas.me) сайтын пайдалану кезінде деректердің қалай өңделетінін сипаттайды.",
      s1Title: "1. Дербес деректер",
      s1Body:
        "Сайт тіркелуді талап етпейді және сіздің аты-жөніңізді, электрондық поштаңызды, телефон нөміріңізді немесе басқа дербес деректеріңізді жинамайды. Таңдалған қала, жұмыс форматы және тест нәтижелері тікелей браузеріңізде өңделеді.",
      s2Title: "2. Google AdSense жарнамасы және cookie файлдары",
      s2P1:
        "Сайтта Google AdSense сервисінің жарнамалық хабарландырулары көрсетілуі мүмкін. Үшінші тарап провайдерлері, соның ішінде Google, осы және басқа сайттарға кіру тарихыңыз негізінде жарнама көрсету үшін cookie файлдарын пайдаланады.",
      s2P2Before:
        "Жарнамалық cookie файлдарын пайдалану Google мен оның серіктестеріне неғұрлым сәйкес жарнама көрсетуге мүмкіндік береді. Жекелендірілген жарнаманы",
      s2GoogleSettings: "Google жарнама баптауларында",
      s2P2Mid: " өшіре аласыз, сондай-ақ",
      s2GooglePolicy: "Google-дың жарнама саясатымен",
      s3Title: "3. Сыртқы сілтемелер мен сервистер",
      s3Body:
        "Сайтта сыртқы ресурстарға сілтемелер болуы мүмкін (мысалы, жұмыс іздеу сервистері, оқу орындарының сайттары немесе Telegram). Біз бөгде сайттардың құпиялылық саясатын бақыламаймыз және онымен бөлек танысуды ұсынамыз.",
      s4Title: "4. Байланыс",
      s4Before: "Сайт жұмысы немесе осы саясат бойынша кез келген сұрақпен жоба авторына Telegram арқылы хабарласа аласыз:",
      s4OrPage: "немесе",
      s4AboutLink: "«Біз туралы және байланыс»",
    },
    aiErrors: {
      empty: "ЖИ жауап қайтармады. Қайта байқап көр.",
      network: "Сервермен байланысу мүмкін болмады",
      status: (c) => `Қате ${c}`,
    },
  },

  en: {
    brand: "Profession Atlas",
    nav: { catalog: "Catalog", test: "Career Test", events: "Career Days", about: "About" },
    footer: {
      about: "About",
      contacts: "Contacts",
      privacy: "Privacy Policy",
      disclaimer: "Salaries and job openings are for reference only.",
    },
    controls: {
      themeToggleLight: "Switch to light theme",
      themeToggleDark: "Switch to dark theme",
      accentLabel: "Accent color",
      languageLabel: "Language",
      accents: { blue: "Blue", emerald: "Emerald", violet: "Violet", amber: "Amber" },
      countryAria: "Country",
      cityAria: "City",
      workFormatAria: "Work format",
      onsite: "On-site",
      onsiteTitle: "On-site jobs in cities of the selected country",
      remote: "Remote",
      remoteTitle: "Remote jobs across all supported countries",
      remoteCityTitle: "City doesn't matter for remote work — searching everywhere",
      allCities: "All cities",
    },
    home: {
      heroTitle: "Not sure what to study after school? Let's figure it out together.",
      heroSubtitle: "60+ careers with salaries, job openings, and study paths. Pick a career — AI will explain it in detail.",
      takeTest: "Take the 5-min test →",
      careerDays: "Career Days",
    },
    catalog: {
      searchPlaceholder: "Search careers: doctor, developer, designer…",
      clearSearch: "Clear search",
      sortName: "Alphabetical",
      sortDemand: "Most job openings",
      sortSalary: "Highest salary first",
      sortStudy: "Shortest study time",
      allSpheres: "All fields",
      foundCount: "Found:",
      salary: "Salary",
      salaryLiveTitle: (site) => `Median from ${site} job listings`,
      salaryEstTitle: "Database estimate",
      study: "Study time",
      noVacancies: "No openings",
      vacanciesCount: "Openings:",
      compareAdd: "+ Compare",
      compareAdded: "✓ Comparing",
      compareBar: "Compare:",
      compareRemoveTitle: "Remove from comparison",
      comparePickOneMore: "Pick one more",
      compareBtn: "Compare",
      compareTitle: "Compare careers",
      close: "Close ✕",
      compareSalary: "Salary",
      compareBeginner: "Entry-level",
      compareExperienced: "Mid-level",
      compareExpert: "Senior",
      compareStudy: "Education",
      compareEnt: "Exam subjects",
      compareTraits: "Personality type",
      compareSkills: "Skills",
      compareBenefit: "Impact",
      rouletteTitle: "Don't know where to start?",
      rouletteSub: "Discover a random career.",
      rouletteMore: "Details",
      rouletteSpinning: "Spinning…",
      rouletteAgain: "Spin again",
      rouletteStart: "Random career",
      askTitle: "Can't find a career? Ask AI",
      askSub: "Type any career — AI will explain the job, study path, and salary.",
      askPlaceholder: "e.g., sommelier, urban planner, drone pilot",
      askLoading: "Writing…",
      askSubmit: "Explain",
    },
    market: {
      remoteTitle: "Remote job market",
      countryTitle: (c) => `Job market: ${c}, all cities`,
      cityTitle: (c) => `Job market: ${c}`,
      loading: (site) => `Loading job listings from ${site}…`,
      fallbackNote: "Showing estimated salaries from our database.",
      hasVacancies: "With openings",
      noVacancies: "No openings",
      withSalary: "With salary data",
      topDemand: "Most job openings",
      topPaid: "Highest salaries",
      salaryHint: (min) => `monthly median (${min}+ listings)`,
      notEnoughData: "Not enough data yet.",
    },
    profession: {
      backAll: "← All careers",
      benefitTitle: "How it helps people",
      similarTitle: "Similar careers",
      careerPathTitle: "Path to this career",
      careerPathHint: (where) => `Click steps · salary ${where}`,
      stepSchool: "School",
      stepSchoolWhen: "Grades 10–11",
      stepSchoolHead: "Prepare for exams",
      stepSchoolBody: (ent) => `Key exam subjects: ${ent}. Higher scores increase your chances for a scholarship.`,
      stepStudy: "Study",
      stepStudyFewMonths: "a few months",
      stepStudyHeadYears: (y) => `Study for ${y}`,
      stepStudyHeadCourses: "Can start with courses",
      stepFirstJob: "First job",
      stepFirstJobWhen: "0–1 year",
      stepFirstJobHead: (m) => `Around ${m}/mo`,
      stepFirstJobBody: (places) => `You start with guided tasks alongside experienced teammates. Where to look: ${places}.`,
      stepExperience: "Experience",
      stepExperienceWhen: "2–5 years",
      stepExperienceHead: (m) => `Around ${m}/mo`,
      stepExperienceBody: (skills) => `You work independently. Key skills at this stage: ${skills}.`,
      stepExpert: "Expert",
      stepExpertWhen: "5+ years",
      stepExpertHead: (m) => `Up to ${m}/mo`,
      stepExpertBody: "You tackle complex challenges, mentor juniors, grow into leadership, or start your own business.",
      nextBtn: "Next →",
      tabTasks: "Daily tasks",
      tabSkills: "Skills",
      tabWork: "Where to work",
      fitTitle: "Is it a good fit for you?",
      fitSub: "Answer honestly — does this sound like you?",
      fitYou: "Do you",
      fitYes: "Yes",
      fitNo: "Not really",
      fitHigh: "Great personality match! Visit an open house or talk to someone in this field to see it firsthand.",
      fitMid: "Solid match. A few traits might feel new, but many skills grow naturally with experience.",
      fitLow: "This path might not match your natural style. Check similar careers below or take the career test.",
      aiGuideTitle: (name, where) => `AI Guide: ${name} (${where})`,
      aiWriting: "Writing…",
      aiRefresh: "Refresh",
    },
    cityStats: {
      salaryTitle: (where) => `Salary (${where})`,
      perMonth: (sign) => `${sign} / month`,
      beginnerEst: "Entry-level (0–1 yr), estimate",
      experiencedEst: "Experienced (2–5 yrs), estimate",
      expertEst: "Expert (5+ yrs), estimate",
      liveMedianLabel: (site) => `Median on ${site}`,
      estNoteCity: "Experience-level estimates come from our database adjusted for this city",
      estNoteCountry: "Experience-level estimates come from our database averaged for the country",
      estNoteConverted: ", converted using salary levels and exchange rates",
      estNoteSuffix: " — not live listing data.",
      liveNote: (ws, sampled, site, conv, net, gross, unm, skip) =>
        `Median calculated from ${ws} of the latest ${sampled} ${site} listings with monthly pay.${conv} Net: ${net}, gross: ${gross}${unm}.${skip}`,
      liveConvertedPart: (n, inName) => ` ${n} converted ${inName} at hh rates.`,
      liveUnmarkedPart: (n) => `, unspecified: ${n}`,
      liveSkippedPart: (n) => ` ${n} shift/hourly/unknown-currency listings excluded.`,
      liveFewNote: (site, ws, sampled, min) =>
        `Not enough ${site} salary data for a median: monthly pay was listed in only ${ws} of the latest ${sampled} jobs (need at least ${min}).`,
      vacanciesRemoteTitle: "Remote job openings",
      vacanciesWhereTitle: (where) => `Job openings (${where})`,
      searchOnSite: (site) => `View on ${site} →`,
      searchingVacancies: "Searching job openings…",
      noToken: (site) => `${site} API connection is not configured.`,
      loadError: (msg) => `Could not load job openings${msg ? `: ${msg}` : ""}.`,
      usualWorkplaces: "Typical workplaces (from our database):",
      openVacancies: (site) => `Open listings on ${site}:`,
      asOf: "as of",
      remoteScope: " · remote, all hh countries",
      onsiteScope: " · on-site",
      topEmployers: (sampled) => `Top hiring companies (out of latest ${sampled})`,
      freshVacancies: "Recent openings",
      noVacanciesNow: "No openings right now.",
    },
    test: {
      pageTitle: "Which career suits you best?",
      pageIntro:
        "20 pairs of activities — pick the one you prefer in each pair. Imagine you already have the training to do any job. Don't overthink it: there are no right or wrong answers. The test measures your inclination across 5 career types, suggests careers, and AI explains why.",
      pageNote: "Method: E. A. Klimov's Differential Diagnostic Questionnaire (DDQ). A helpful guide for reflection, not a rigid verdict.",
      pairOf: (step, total) => `Pair ${step} of ${total}`,
      back: "← Back",
      pairAria: (n) => `Pair ${n}`,
      prompt: "Which would you choose?",
      altPair: (a, b) => `Left: ${a}. Right: ${b}`,
      letterA: "A",
      letterB: "B",
      or: "or",
      keysHint: "You can also use ← and → arrow keys",
      resultTitle: "Your result",
      restart: "Take again",
      inclinationsTitle: "Career type inclinations",
      ofMax: (s, max) => `${s} of ${max}`,
      whatMatters: "What matters: ",
      forExample: "Examples: ",
      matchingProfessions: "Matching careers",
      whyFitsTitle: "Why these careers fit you",
      aiAnalyzing: "AI is analyzing your answers…",
      radarHint: "Hover or tap a vertex on the chart to learn more about that type.",
    },
    events: {
      title: "Career Days: see the work in person",
      intro:
        "The best way to understand a career is to see where and how professionals actually work. Here are real-world formats available to students and tips on how to join them.",
      whatYouSee: "What you'll see",
      howToJoin: "How to join",
      organizersTitle: "For schools and organizers:",
      organizersBody:
        "dates for tours and open houses change every year — check university, college, and company websites. Want to suggest an event for this list?",
      writeUs: "Contact us",
    },
    about: {
      title: "About Profession Atlas",
      intro:
        "Profession Atlas (profatlas.me) is an independent career guidance directory for high school students, graduates, and parents across Kazakhstan, Russia, and neighboring countries. We help you compare modern careers calmly and choose your study path.",
      whatTitle: "What's on the site",
      whatCatalogLead: (n) => `Catalog of ${n} careers:`,
      whatCatalogBody: "clear descriptions, core skills, study timelines, career paths, and quick fit checklists.",
      whatMarketLead: "Job market insights:",
      whatMarketBody: "live summaries of open vacancies and median salaries by city or for remote work.",
      whatTestLead: "Career orientation test:",
      whatTestBody: "free questionnaire based on E. A. Klimov's method with tailored career suggestions.",
      whatEventsLead: "Career Days:",
      whatEventsBody: "formats where students can observe professionals on the job.",
      dataTitle: "Where the data comes from",
      dataP1:
        "Career descriptions, study paths, and skill requirements are curated by the project editors and regularly updated. Vacancy counts and salary figures are based on public job board data (hh) and reference estimates.",
      dataP2:
        "All numbers on the site are for reference only: before applying, please verify admission rules and programs on official university, college, and employer websites.",
      contactsTitle: "Contacts",
      contactsBody:
        "Found an inaccuracy, want to suggest a new career, submit a school or university open house, or discuss collaboration? Message the author on Telegram:",
      backCatalog: "← Back to catalog",
      privacyLink: "Privacy Policy",
    },
    privacy: {
      title: "Privacy Policy",
      intro: "This policy explains how data is handled when you use Profession Atlas (profatlas.me).",
      s1Title: "1. Personal data",
      s1Body:
        "This website does not require registration and does not collect your name, email address, phone number, or other personal data. Your selected city, work format, language, theme, and career test results are processed locally in your browser.",
      s2Title: "2. Google AdSense & Cookies",
      s2P1:
        "This site may display advertisements served by Google AdSense. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites.",
      s2P2Before:
        "Google's use of advertising cookies enables it and its partners to serve more relevant ads. You may opt out of personalized advertising in",
      s2GoogleSettings: "Google Ads Settings",
      s2P2Mid: ", and learn more in",
      s2GooglePolicy: "Google's Advertising Privacy Policy",
      s3Title: "3. External links & services",
      s3Body:
        "This site may link to external websites (such as job boards, universities, or Telegram). We do not control the privacy practices of third-party sites and encourage you to review their policies separately.",
      s4Title: "4. Contacts",
      s4Before: "If you have any questions about this site or privacy policy, you can contact the author on Telegram:",
      s4OrPage: "or visit the",
      s4AboutLink: "About & Contacts page",
    },
    aiErrors: {
      empty: "AI returned an empty response. Please try again.",
      network: "Failed to reach the server",
      status: (c) => `Error ${c}`,
    },
  },
};
