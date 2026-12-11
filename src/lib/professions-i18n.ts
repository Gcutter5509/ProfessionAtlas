import { PROFESSIONS_EN } from "@/data/professions-en";
import { PROFESSIONS_KK } from "@/data/professions-kk";
import type { Profession } from "@/data/professions";
import type { Lang } from "./lang";

export function localizeProfession(p: Profession, lang: Lang): Profession {
  if (lang === "ru") return p;
  const tr = lang === "kk" ? PROFESSIONS_KK[p.slug] : PROFESSIONS_EN[p.slug];
  if (!tr) return p;
  return {
    ...p,
    name: tr.name,
    short: tr.short,
    benefit: tr.benefit,
    tasks: tr.tasks,
    skills: tr.skills,
    study: { ...p.study, path: tr.studyPath },
    ent: tr.ent,
    workplaces: tr.workplaces,
  };
}
