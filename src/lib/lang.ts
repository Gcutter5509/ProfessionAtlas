export type Lang = "ru" | "kk" | "en";

export const LANGS: { id: Lang; short: string; label: string; intl: string }[] = [
  { id: "ru", short: "RU", label: "Русский", intl: "ru-RU" },
  { id: "kk", short: "KK", label: "Қазақша", intl: "kk-KZ" },
  { id: "en", short: "EN", label: "English", intl: "en-US" },
];

export function parseLang(v: string | null | undefined): Lang {
  return v === "kk" || v === "en" ? v : "ru";
}

export type ProfessionTranslation = {
  name: string;
  short: string;
  benefit: string;
  tasks: string[];
  skills: string[];
  studyPath: string;
  ent: string;
  workplaces: string[];
};
