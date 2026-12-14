"use client";

import { useMemo, useState } from "react";
import type { Profession } from "@/data/professions";
import {
  cityUniversitiesSearchUrl,
  findUniversities,
  universityProgramUrl,
} from "@/data/universities";
import { cityNameI18n, countryNameI18n, placeNameI18n, placeWhereI18n } from "@/lib/i18n-data";
import { useCity } from "./city";
import { useI18n } from "./i18n";

export function UniversityFinder({ p }: { p: Profession }) {
  const { place } = useCity();
  const { lang, t } = useI18n();
  const [filter, setFilter] = useState("");

  const { items, exactCity } = useMemo(() => findUniversities(place, p), [place, p]);

  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (u) =>
        u.name[lang].toLowerCase().includes(q) ||
        u.short.toLowerCase().includes(q) ||
        u.domain.toLowerCase().includes(q),
    );
  }, [items, filter, lang]);

  const where = placeWhereI18n(place, lang);
  const placeName = placeNameI18n(place, lang);
  const cName = countryNameI18n(place.country.id, place.country.name, lang);
  const searchScope = place.format === "remote" ? cName : placeName;

  return (
    <section className="reveal rounded-2xl border border-line bg-card p-4 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-lg font-semibold">{t.universities.title(where)}</h2>
        <a
          href={cityUniversitiesSearchUrl(searchScope, p.name, lang)}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-medium text-accent hover:underline"
        >
          {t.universities.searchMore(searchScope)}
        </a>
      </div>

      {!exactCity && place.format === "onsite" && place.city.hhId !== place.country.id && (
        <p className="mt-1 text-xs text-muted">{t.universities.countryFallback(cName)}</p>
      )}

      {items.length > 3 && (
        <input
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder={t.universities.filterPlaceholder}
          className="mt-3 w-full rounded-xl border border-line bg-background px-3 py-2 text-sm outline-none focus:border-accent"
        />
      )}

      {filtered.length > 0 ? (
        <ul className="mt-3 space-y-2.5">
          {filtered.map((u) => {
            const uCity = cityNameI18n(u.cityId, "", lang);
            return (
              <li key={u.id} className="rounded-xl border border-line bg-background/50 p-3">
                <div className="flex flex-wrap items-baseline justify-between gap-1">
                  <span className="text-sm font-semibold">{u.name[lang]}</span>
                  {!exactCity && uCity && <span className="text-xs text-muted">{uCity}</span>}
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  <a
                    href={u.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-line bg-card px-2.5 py-1 text-xs font-medium transition hover:border-accent hover:text-accent"
                  >
                    {t.universities.siteLink} ({u.domain}) ↗
                  </a>
                  <a
                    href={universityProgramUrl(u, p.name, lang)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent transition hover:opacity-85"
                  >
                    {t.universities.programLink} ↗
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="mt-3 text-sm text-muted">{t.universities.empty}</p>
      )}
    </section>
  );
}
