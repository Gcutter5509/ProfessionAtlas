import { PROFESSIONS, type Profession } from "@/data/professions";

export type EntGroup =
  | "math-cs"
  | "math-phys"
  | "math-geo"
  | "bio-chem"
  | "bio-geo"
  | "hist-law"
  | "creative"
  | "no-ent";

export const ENT_GROUP_KEYS: EntGroup[] = [
  "math-cs",
  "math-phys",
  "math-geo",
  "bio-chem",
  "bio-geo",
  "hist-law",
  "creative",
  "no-ent",
];

export const ENT_MAX_SCORE = 140;

const RAW_BY_SLUG = new Map(PROFESSIONS.map((p) => [p.slug, p]));

/** Определяет, подходит ли профессия под выбранную комбинацию предметов ЕНТ (по базовому русскому полю ent) */
export function matchesEntGroup(slug: string, group: EntGroup): boolean {
  const ent = (RAW_BY_SLUG.get(slug)?.ent ?? "").toLowerCase();
  switch (group) {
    case "math-cs":
      return ent.includes("информатик");
    case "math-phys":
      return ent.includes("математик") && ent.includes("физик");
    case "math-geo":
      return ent.includes("математик") && ent.includes("географ");
    case "bio-chem":
      return ent.includes("биолог") && ent.includes("хими");
    case "bio-geo":
      return ent.includes("биолог") && ent.includes("географ");
    case "hist-law":
      return ent.includes("истор") || ent.includes("прав") || ent.includes("иностранн");
    case "creative":
      return ent.includes("творческ");
    case "no-ent":
      return ent.includes("не требует") || ent === "—" || ent.includes("колледж");
  }
}

/**
 * Ориентировочный проходной балл на государственный грант ЕНТ (из 140) по направлениям прошлых лет.
 * Для направлений без ЕНТ (колледж / аттестат) возвращается 0.
 */
const GRANT_BY_SLUG: Record<string, number> = {
  // IT
  programmist: 105,
  frontend: 98,
  "data-analyst": 103,
  cybersecurity: 104,
  sysadmin: 88,
  qa: 94,
  "game-dev": 98,
  "ux-designer": 96,
  "ai-engineer": 108,
  // Медицина
  stomatolog: 124,
  hirurg: 118,
  "vrach-terapevt": 112,
  farmacevt: 102,
  psiholog: 98,
  medsestra: 0,
  laborant: 0,
  // Образование
  uchitel: 85,
  "prepodavatel-angl": 104,
  vospitatel: 78,
  logoped: 88,
  trener: 85,
  // Инженерия и строительство
  arhitektor: 104,
  "inzhener-stroitel": 82,
  "inzhener-energetik": 78,
  "inzhener-mehanik": 76,
  "inzhener-neftegaz": 92,
  geodezist: 75,
  geolog: 74,
  elektrik: 0,
  svarshchik: 0,
  // Бизнес и право
  "finansovyy-analitik": 102,
  buhgalter: 92,
  marketolog: 96,
  "hr-menedzher": 94,
  "menedzher-prodazh": 88,
  yurist: 112,
  gossluzhashchiy: 106,
  perevodchik: 110,
  // Творчество и медиа
  "graficheskiy-dizayner": 102,
  "dizayner-interera": 102,
  zhurnalist: 105,
  videograf: 96,
  "smm-specialist": 90,
  // Логистика, сервис, природа, наука
  logist: 86,
  pilot: 112,
  avtomehanik: 0,
  voditel: 0,
  povar: 0,
  barista: 0,
  parikmaher: 0,
  "turagent-gid": 90,
  agronom: 70,
  veterinar: 74,
  ekolog: 76,
  biotehnolog: 95,
  himik: 84,
  fizik: 82,
};

export function getGrantBenchmark(p: Profession): number {
  const raw = RAW_BY_SLUG.get(p.slug) ?? p;
  if (raw.slug in GRANT_BY_SLUG) return GRANT_BY_SLUG[raw.slug];
  const ent = raw.ent.toLowerCase();
  if (ent.includes("не требует") || ent === "—" || ent.includes("колледж")) return 0;
  return 90;
}

export type ChanceStatus = "grant" | "close" | "stretch" | "no-ent";

export function evaluateChance(score: number, grantBenchmark: number): { status: ChanceStatus; diff: number } {
  if (grantBenchmark === 0) return { status: "no-ent", diff: 0 };
  const diff = score - grantBenchmark;
  if (diff >= 0) return { status: "grant", diff };
  if (diff >= -15) return { status: "close", diff };
  return { status: "stretch", diff };
}
