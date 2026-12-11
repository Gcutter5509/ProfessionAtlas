"use client";

import { useEffect, useState } from "react";
import { estimate, placeQuery } from "@/data/cities";
import { hhQuery } from "@/data/hh-queries";
import type { Profession } from "@/data/professions";
import type { VacancyStats } from "@/lib/hh";
import { placeWhereI18n } from "@/lib/i18n-data";
import { CURRENCIES, CURRENCY_IN_NAME, formatMoney } from "@/lib/money";
import { useCity } from "./city";
import { MIN_SAMPLE } from "./city-market";
import { useI18n } from "./i18n";

export function CityStats({ p }: { p: Profession }) {
  const { place } = useCity();
  const { lang, intl, t } = useI18n();
  const [state, setState] = useState<{ key: string; data: VacancyStats | null }>({ key: "", data: null });
  const key = `${p.slug}:${place.key}`;
  const qs = placeQuery(place);
  const stats = state.key === key ? state.data : null;
  const loading = state.key !== key;
  const q = hhQuery(p.slug);

  const fmt = (n: number) => new Intl.NumberFormat(intl).format(Math.round(n));
  const formatDate = (iso: string) => new Date(iso).toLocaleDateString(intl, { day: "numeric", month: "long" });

  useEffect(() => {
    let alive = true;
    fetch(`/api/vacancies?slug=${p.slug}&${qs}`)
      .then((r) => r.json())
      .then((d: VacancyStats) => alive && setState({ key, data: d }))
      .catch(() => alive && setState({ key, data: null }));
    return () => {
      alive = false;
    };
  }, [p.slug, qs, key]);

  const est = p.salary.map((s) => estimate(place, s));
  const site = place.country.site;
  const where = placeWhereI18n(place, lang);
  const live = stats?.ok ? stats : null;
  const liveMedian = live && live.medianSalary !== null && live.withSalary >= MIN_SAMPLE ? live.medianSalary : null;
  const bars = [
    { label: t.cityStats.beginnerEst, value: est[0] },
    { label: t.cityStats.experiencedEst, value: est[1] },
    { label: t.cityStats.expertEst, value: est[2] },
    ...(liveMedian ? [{ label: t.cityStats.liveMedianLabel(site), value: liveMedian, live: true }] : []),
  ];
  const max = Math.max(...bars.map((b) => b.value));
  const isSpecificCity = place.areaId === place.city.hhId && place.format === "onsite" && place.areaId !== place.country.id;

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-line bg-card p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg font-semibold">{t.cityStats.salaryTitle(where)}</h2>
          <span className="text-xs text-muted">{t.cityStats.perMonth(CURRENCIES[place.currency].sign)}</span>
        </div>
        <div className="mt-4 space-y-3">
          {bars.map((b) => (
            <div key={b.label}>
              <div className="flex justify-between gap-3 text-sm">
                <span className={"live" in b ? "font-medium text-accent" : "text-muted"}>{b.label}</span>
                <span className="shrink-0 font-semibold">{formatMoney(b.value, place.currency, { short: false, lang })}</span>
              </div>
              <div className="mt-1 h-2.5 rounded-full bg-accent-soft">
                <div
                  className={`h-full rounded-full ${"live" in b ? "bg-emerald-500" : "bg-accent"}`}
                  style={{ width: `${(b.value / max) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 space-y-1 text-xs text-muted">
          <p>
            {isSpecificCity ? t.cityStats.estNoteCity : t.cityStats.estNoteCountry}
            {place.currency !== "KZT" ? t.cityStats.estNoteConverted : ""}
            {t.cityStats.estNoteSuffix}
          </p>
          {live && liveMedian && (
            <p>
              {t.cityStats.liveNote(
                live.withSalary,
                live.sampled,
                site,
                live.convertedCount > 0 ? t.cityStats.liveConvertedPart(live.convertedCount, CURRENCY_IN_NAME[lang][place.currency]) : "",
                live.netCount,
                live.grossCount,
                live.withSalary - live.netCount - live.grossCount > 0
                  ? t.cityStats.liveUnmarkedPart(live.withSalary - live.netCount - live.grossCount)
                  : "",
                live.skippedSalary > 0 ? t.cityStats.liveSkippedPart(live.skippedSalary) : "",
              )}
            </p>
          )}
          {live && !liveMedian && <p>{t.cityStats.liveFewNote(site, live.withSalary, live.sampled, MIN_SAMPLE)}</p>}
        </div>
      </section>

      <section className="rounded-2xl border border-line bg-card p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg font-semibold">
            {place.format === "remote" ? t.cityStats.vacanciesRemoteTitle : t.cityStats.vacanciesWhereTitle(where)}
          </h2>
          {stats?.searchUrl && (
            <a href={stats.searchUrl} target="_blank" rel="noreferrer" className="text-sm text-accent hover:underline">
              {t.cityStats.searchOnSite(site)}
            </a>
          )}
        </div>

        {loading && <p className="mt-3 text-sm text-muted">{t.cityStats.searchingVacancies}</p>}

        {!loading && !live && (
          <div className="mt-3 space-y-2 text-sm">
            <p className="text-muted">
              {stats?.ok === false && stats.reason === "no_query"
                ? stats.message
                : stats?.ok === false && stats.reason === "no_token"
                  ? t.cityStats.noToken(site)
                  : t.cityStats.loadError(stats?.ok === false ? stats.message : "")}
            </p>
            <p>
              {t.cityStats.usualWorkplaces} <b>{p.workplaces.join(", ")}</b>
            </p>
          </div>
        )}

        {live && (
          <>
            <p className="mt-1 text-sm text-muted">
              {t.cityStats.openVacancies(site)} <b className="text-foreground">{fmt(live.found)}</b> {t.cityStats.asOf}{" "}
              {formatDate(live.fetchedAt)}
              {place.format === "remote" ? t.cityStats.remoteScope : t.cityStats.onsiteScope}
              {lang === "ru" && q.query !== null && <> · ищем в названии вакансии: {q.label}</>}
            </p>
            {live.topEmployers.length > 0 && (
              <div className="mt-4">
                <h3 className="text-sm font-medium">{t.cityStats.topEmployers(live.sampled)}</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {live.topEmployers.map((e) => (
                    <span key={e.name} className="rounded-full bg-accent-soft px-3 py-1 text-xs">
                      {e.name} · {e.count}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {live.vacancies.length > 0 && <h3 className="mt-4 text-sm font-medium">{t.cityStats.freshVacancies}</h3>}
            <ul className="mt-1 divide-y divide-line">
              {live.vacancies.map((v) => (
                <li key={v.id} className="py-3">
                  <a href={v.url} target="_blank" rel="noreferrer" className="font-medium hover:text-accent">
                    {v.name}
                  </a>
                  <div className="mt-0.5 flex flex-wrap gap-x-3 text-sm text-muted">
                    <span>{v.employer}</span>
                    {v.salary && <span className="text-foreground">{v.salary}</span>}
                    {v.experience && <span>{v.experience}</span>}
                    {v.publishedAt && <span>{formatDate(v.publishedAt)}</span>}
                  </div>
                </li>
              ))}
            </ul>
            {live.vacancies.length === 0 && <p className="mt-3 text-sm text-muted">{t.cityStats.noVacanciesNow}</p>}
          </>
        )}
      </section>
    </div>
  );
}
