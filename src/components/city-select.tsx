"use client";

import { allCities, COUNTRIES, type WorkFormat } from "@/data/cities";
import { useCity } from "./city";

const FORMATS: { id: WorkFormat; label: string; title: string }[] = [
  { id: "onsite", label: "На месте", title: "На месте работодателя — вакансии в городах выбранной страны" },
  { id: "remote", label: "Удалённо", title: "Удалённая работа — вакансии со всего мира" },
];

const selectClass =
  "min-w-0 rounded-lg border border-line bg-card px-2.5 py-1.5 font-medium outline-none focus:border-accent disabled:opacity-50";

export function CitySelect() {
  const { country, cityId, format, setCountry, setCity, setFormat } = useCity();
  const remote = format === "remote";
  const all = allCities(country);
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <select aria-label="Страна" value={country.id} onChange={(e) => setCountry(e.target.value)} className={selectClass}>
        {COUNTRIES.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
      <select
        aria-label="Город"
        title={remote ? "Для удалённой работы город не важен — ищем по всему миру" : undefined}
        value={cityId}
        disabled={remote}
        onChange={(e) => setCity(e.target.value)}
        className={`${selectClass} max-w-[10rem] sm:max-w-none`}
      >
        <option value={all.hhId}>{all.name}</option>
        {country.cities.map((c) => (
          <option key={c.hhId} value={c.hhId}>
            {c.name}
          </option>
        ))}
      </select>
      <div role="radiogroup" aria-label="Формат работы" className="flex rounded-lg border border-line bg-card p-0.5">
        {FORMATS.map((f) => (
          <button
            key={f.id}
            type="button"
            role="radio"
            aria-checked={format === f.id}
            title={f.title}
            onClick={() => setFormat(f.id)}
            className={`whitespace-nowrap rounded-md px-2.5 py-1 font-medium transition-colors ${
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
