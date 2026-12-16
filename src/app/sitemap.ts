import type { MetadataRoute } from "next";
import { GUIDES } from "@/data/guides";
import { PROFESSIONS } from "@/data/professions";

const BASE_URL = "https://www.profatlas.me";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/test`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/ent`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/guides`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/events`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/about`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/privacy`, changeFrequency: "yearly", priority: 0.4 },
  ];

  const guidePages: MetadataRoute.Sitemap = GUIDES.map((g) => ({
    url: `${BASE_URL}/guides/${g.slug}`,
    lastModified: g.updatedAt,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const professionPages: MetadataRoute.Sitemap = PROFESSIONS.map((p) => ({
    url: `${BASE_URL}/professions/${p.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticPages, ...guidePages, ...professionPages];
}
