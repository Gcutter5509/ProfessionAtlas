"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { type Place, placeQuery } from "@/data/cities";
import { PROFESSIONS } from "@/data/professions";
import type { CityOverview, ProfessionMarket } from "@/lib/city-overview";
import { gradient, SPHERE_THEME } from "./art";
import { formatMoney } from "@/lib/money";

const fmt = (n: number) => new Intl.NumberFormat("ru-RU").format(Math.round(n));
const NAME = new Map(PROFESSIONS.map((p) => [p.slug, p]));

/** Медиане верим, только если зарплату указали хотя бы в 5 вакансиях */
export const MIN_SAMPLE = 5;
export const liveSalary = (m?: ProfessionMarket) => (m && m.median && m.withSalary >= MIN_SAMPLE ? m.median : null);

export type OverviewState = { loading: boolean; data: CityOverview | null };

export function useCityOverview(place: Place): OverviewState {
  const [state, setState] = useState<{ key: string; data: CityOverview | null }>({ key: "", data: null });
  const key = place.key;
  const qs = placeQuery(place);

  useEffect(() => {
    let alive = true;
    fetch(`/api/city-overview?${qs}`)
      .then((r) => r.json())
      .then((d: CityOverview) => alive && setState({ key, data: d }))
      .catch(() => alive && setState({ key, data: null }));
    return () => {
      alive = false;
    };
  }, [key, qs]);

  return state.key === key ? { loading: false, data: state.data } : { loading: true, data: null };
}

export function CityMarket({ place, overview }: { place: Place; overview: OverviewState }) {
  const { loading, data } = overview;
  const site = place.country.site;
  const wholeCountry = place.areaId === place.country.id;
  const title =
    place.format === "remote"
      ? "Рынок удалённой работы"
      : wholeCountry
        ? `Рынок труда: ${place.country.name}, все города`
        : `Рынок труда: ${place.name}`;

  if (loading) {
    return (
      <section className="rounded-2xl border border-line bg-card p-5">
        <h2 className="text-lg font-semibold">{title}</h2>
        <p className="mt-1 text-sm text-muted">Загружаем вакансии с {site}…</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-20 animate-pulse rounded-xl bg-accent-soft" />
          ))}
        </div>
      </section>
    );
  }

  if (!data || !data.ok) {
    return (
      <section className="rounded-2xl border border-line bg-card p-5 text-sm">
        <h2 className="text-lg font-semibold">{title}</h2>
        <p className="mt-1 text-muted">Показываем ориентировочные зарплаты по базе.</p>
      </section>
    );
  }

  const ps = data.professions;
  const withJobs = ps.filter((m) => m.found > 0);
  const topDemand = [...withJobs].sort((a, b) => b.found - a.found).slice(0, 6);
  const paid = ps.filter((m) => liveSalary(m) !== null);
  const topPaid = [...paid].sort((a, b) => b.median! - a.median!).slice(0, 6);
  const maxFound = topDemand[0]?.found ?? 1;
  const maxPaid = topPaid[0]?.median ?? 1;
  const none = ps.filter((m) => m.found === 0);
  const time = new Date(data.fetchedAt).toLocaleString("ru-RU", {
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <section className="rounded-2xl border border-line bg-card p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-lg font-semibold">{title}</h2>
        <span className="text-xs text-muted">{site} · {time}</span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Stat label="Есть вакансии" value={`${withJobs.length} из ${ps.length}`} />
        <Stat label="Без вакансий" value={String(none.length)} />
        <Stat label="С известной зарплатой" value={String(paid.length)} />
      </div>

      <div className="mt-5 grid gap-6 md:grid-cols-2">
        <Ranking
          title="Больше всего вакансий"
          items={topDemand.map((m) => ({ slug: m.slug, value: m.found, text: fmt(m.found), share: m.found / maxFound }))}
        />
        <Ranking
          title="Самые высокие зарплаты"
          hint={`медиана в месяц (от ${MIN_SAMPLE} вакансий)`}
          items={topPaid.map((m) => ({
            slug: m.slug,
            value: m.median!,
            text: formatMoney(m.median!, data.currency),
            share: m.median! / maxPaid,
          }))}
        />
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-accent-soft px-4 py-3">
      <div className="text-xs text-muted">{label}</div>
      <div className="mt-0.5 text-xl font-bold">{value}</div>
    </div>
  );
}

function Ranking({
  title,
  hint,
  items,
}: {
  title: string;
  hint?: string;
  items: { slug: string; value: number; text: string; share: number }[];
}) {
  return (
    <div className="min-w-0">
      <h3 className="text-sm font-medium">{title}</h3>
      {hint && <div className="text-xs text-muted">{hint}</div>}
      {items.length === 0 ? (
        <p className="mt-2 text-sm text-muted">Пока мало данных.</p>
      ) : (
        <ol className="mt-2 space-y-2">
          {items.map((it) => {
            const p = NAME.get(it.slug);
            if (!p) return null;
            return (
              <li key={it.slug}>
                <Link href={`/professions/${it.slug}`} className="group block">
                  <div className="flex justify-between gap-3 text-sm">
                    <span className="truncate group-hover:text-accent">{p.name}</span>
                    <span className="shrink-0 font-semibold">{it.text}</span>
                  </div>
                  <div className="mt-1 h-2 rounded-full bg-accent-soft">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${Math.max(it.share * 100, 3)}%`, background: gradient(SPHERE_THEME[p.sphere], 90) }}
                    />
                  </div>
                </Link>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
