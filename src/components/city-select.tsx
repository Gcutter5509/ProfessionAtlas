"use client";

import { ALL_CITIES, CITIES, type WorkFormat } from "@/data/cities";
import { useCity } from "./city";

const FORMATS: { id: WorkFormat; label: string; title: string }[] = [
  { id: "onsite", label: "На месте", title: "На месте работодателя — вакансии в городах Казахстана" },
  { id: "remote", label: "Удалённо", title: "Удалённая работа — вакансии со всего мира" },
];

export function CitySelect() {
  const { city, format, setCity, setFormat } = useCity();
  const remote = format === "remote";
  return (
    <div className="flex items-center gap-2 text-sm">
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
      <label className="flex items-center gap-2" title={remote ? "Для удалённой работы город не важен — ищем по всему миру" : undefined}>
        <span className="hidden text-muted sm:inline">Город:</span>
        <select
          aria-label="Город"
          value={city.hhId}
          disabled={remote}
          onChange={(e) => setCity(e.target.value)}
          className="max-w-[9.5rem] rounded-lg border border-line bg-card px-3 py-1.5 font-medium outline-none focus:border-accent disabled:opacity-50 sm:max-w-none"
        >
          <option value={ALL_CITIES.hhId}>{ALL_CITIES.name}</option>
          {CITIES.map((c) => (
            <option key={c.hhId} value={c.hhId}>
              {c.name}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
