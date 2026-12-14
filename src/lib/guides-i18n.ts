import type { Guide } from "@/data/guides";
import { GUIDES_EN } from "@/data/guides-en";
import { GUIDES_KK } from "@/data/guides-kk";
import type { Lang } from "./lang";

export function localizeGuide(g: Guide, lang: Lang): Guide {
  if (lang === "ru") return g;
  const tr = lang === "kk" ? GUIDES_KK[g.slug] : GUIDES_EN[g.slug];
  if (!tr) return g;
  return {
    ...g,
    title: tr.title,
    excerpt: tr.excerpt,
    category: tr.category,
    sections: tr.sections,
  };
}
