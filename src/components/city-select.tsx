"use client";

import { allCities, COUNTRIES, type WorkFormat } from "@/data/cities";
import { cityNameI18n, countryNameI18n } from "@/lib/i18n-data";
import { useCity } from "./city";
import { useI18n } from "./i18n";

const selectClass =
  "h-8 min-w-0 truncate rounded-lg border border-line bg-card px-2 font-medium outline-none focus:border-accent disabled:opacity-50";

export function CitySelect() {
  const { country, cityId, format, setCountry, setCity, setFormat } = useCity();
  const { lang, t } = useI18n();
  const remote = format === "remote";
  const all = allCities(country);

  const formats: { id: WorkFormat; label: string; title: string }[] = [
    { id: "onsite", label: t.controls.onsite, title: t.controls.onsiteTitle },
    { id: "remote", label: t.controls.remote, title: t.controls.remoteTitle },
  ];

  return (
    <div className="flex flex-wrap items-center gap-1.5 text-xs">
      <select
        aria-label={t.controls.countryAria}
        value={country.id}
        onChange={(e) => setCountry(e.target.value)}
        className={`${selectClass} max-w-[7.25rem]`}
      >
        {COUNTRIES.map((c) => (
          <option key={c.id} value={c.id}>
            {countryNameI18n(c.id, c.name, lang)}
          </option>
        ))}
      </select>
      <select
        aria-label={t.controls.cityAria}
        title={remote ? t.controls.remoteCityTitle : undefined}
        value={cityId}
        disabled={remote}
        onChange={(e) => setCity(e.target.value)}
        className={`${selectClass} max-w-[8rem]`}
      >
        <option value={all.hhId}>{t.controls.allCities}</option>
        {country.cities.map((c) => (
          <option key={c.hhId} value={c.hhId}>
            {cityNameI18n(c.hhId, c.name, lang)}
          </option>
        ))}
      </select>
      <div role="radiogroup" aria-label={t.controls.workFormatAria} className="flex h-8 items-center rounded-lg border border-line bg-card p-0.5">
        {formats.map((f) => (
          <button
            key={f.id}
            type="button"
            role="radio"
            aria-checked={format === f.id}
            title={f.title}
            onClick={() => setFormat(f.id)}
            className={`whitespace-nowrap rounded-md px-2 py-1 font-medium transition-colors ${
              format === f.id ? "bg-accent text-white" : "text-muted hover:text-foreground"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  );
}
