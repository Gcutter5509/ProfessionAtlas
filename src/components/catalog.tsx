"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { estimate } from "@/data/cities";
import { type Profession, PROFESSIONS, SPHERES } from "@/data/professions";
import { formatStudyI18n, placeNameI18n, placeWhereI18n, sphereLabel, traitLabel } from "@/lib/i18n-data";
import { formatMoney } from "@/lib/money";
import { localizeProfession } from "@/lib/professions-i18n";
import { plainText } from "@/lib/typograf";
import { AdBanner } from "./ad-slot";
import { gradient, SPHERE_THEME, SphereArt, textColor } from "./art";
import { useCity } from "./city";
import { CityMarket, liveSalary, useCityOverview } from "./city-market";
import { useI18n } from "./i18n";
import { Markdown } from "./markdown";
import { Mascot } from "./mascot";
import { useAiStream } from "./use-ai-stream";

type Sort = "name" | "salary" | "study" | "demand";

export function Catalog() {
  const { place } = useCity();
  const { lang, intl, t } = useI18n();
  const [q, setQ] = useState("");
  const [sphere, setSphere] = useState<string | null>(null);
  const [sort, setSort] = useState<Sort>("name");
  const [compare, setCompare] = useState<string[]>([]);
  const [showCompare, setShowCompare] = useState(false);
  const overview = useCityOverview(place);
  const market = overview.data?.ok ? overview.data : null;
  const bySlug = useMemo(() => new Map(market?.professions.map((m) => [m.slug, m])), [market]);

  /** Зарплата для карточки в валюте страны: медиана по вакансиям hh, если данных достаточно, иначе оценка по базе */
  const salaryOf = (p: Profession) => {
    const live = liveSalary(bySlug.get(p.slug));
    return live ? { value: live, live: true } : { value: estimate(place, p.salary[1]), live: false };
  };

  function toggleCompare(slug: string) {
    setCompare((c) => (c.includes(slug) ? c.filter((x) => x !== slug) : c.length >= 3 ? [...c.slice(1), slug] : [...c, slug]));
  }

  const localizedProfessions = useMemo(() => PROFESSIONS.map((p) => localizeProfession(p, lang)), [lang]);

  const available = useMemo(
    () => localizedProfessions.filter((p) => bySlug.get(p.slug)?.found !== 0),
    [localizedProfessions, bySlug],
  );

  const list = useMemo(() => {
    const needle = plainText(q.trim().toLowerCase());
    const filtered = available.filter(
      (p) =>
        (!sphere || p.sphere === sphere) &&
        (!needle || plainText(`${p.name} ${p.short} ${sphereLabel(p.sphere, lang)}`.toLowerCase()).includes(needle)),
    );
    return filtered.sort((a, b) =>
      sort === "salary"
        ? salaryOf(b).value - salaryOf(a).value
        : sort === "demand"
          ? (bySlug.get(b.slug)?.found ?? -1) - (bySlug.get(a.slug)?.found ?? -1)
          : sort === "study"
            ? a.study.years - b.study.years
            : a.name.localeCompare(b.name, intl),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps -- salaryOf зависит только от bySlug и place
  }, [available, q, sphere, sort, bySlug, place.key, place.kztRate, lang, intl]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row">
        <SearchBox value={q} onChange={setQ} items={available} bySlug={bySlug} />
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as Sort)}
          className="rounded-xl border border-line bg-card px-3 py-2.5"
        >
          <option value="name">{t.catalog.sortName}</option>
          <option value="demand">{t.catalog.sortDemand}</option>
          <option value="salary">{t.catalog.sortSalary}</option>
          <option value="study">{t.catalog.sortStudy}</option>
        </select>
      </div>

      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
        <Chip active={!sphere} onClick={() => setSphere(null)}>
          {t.catalog.allSpheres}
        </Chip>
        {SPHERES.map((s) => (
          <Chip key={s} active={sphere === s} onClick={() => setSphere(s)} color={gradient(SPHERE_THEME[s])}>
            {sphereLabel(s, lang)}
          </Chip>
        ))}
      </div>

      <CityMarket place={place} overview={overview} />

      <AdBanner id="catalog-middle" />

      <Roulette items={available} />

      <p className="text-sm text-muted">
        {t.catalog.foundCount} <b className="text-foreground">{list.length}</b> · {placeWhereI18n(place, lang)}
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <ProfessionCard
            key={p.slug}
            p={p}
            salary={salaryOf(p)}
            currency={place.currency}
            site={place.country.site}
            vacancies={overview.loading ? undefined : (bySlug.get(p.slug)?.found ?? null)}
            selected={compare.includes(p.slug)}
            onCompare={() => toggleCompare(p.slug)}
          />
        ))}
      </div>

      {compare.length > 0 && (
        <div className="fade-up sticky bottom-3 z-10 flex flex-wrap items-center gap-2 rounded-2xl border border-accent bg-card/95 p-3 shadow-xl backdrop-blur">
          <span className="text-sm text-muted">{t.catalog.compareBar}</span>
          {compare.map((slug) => {
            const p = localizedProfessions.find((x) => x.slug === slug)!;
            return (
              <button
                key={slug}
                onClick={() => toggleCompare(slug)}
                className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-sm hover:border-red-400"
                title={t.catalog.compareRemoveTitle}
              >
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: gradient(SPHERE_THEME[p.sphere]) }} />
                {p.name}
                <span className="text-muted">×</span>
              </button>
            );
          })}
          <button
            onClick={() => setShowCompare(true)}
            disabled={compare.length < 2}
            className="ml-auto rounded-xl bg-accent px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
          >
            {compare.length < 2 ? t.catalog.comparePickOneMore : t.catalog.compareBtn}
          </button>
        </div>
      )}

      {showCompare && compare.length >= 2 && (
        <CompareDialog slugs={compare} onClose={() => setShowCompare(false)} />
      )}

      <AskAnyProfession initial={list.length === 0 ? q : ""} />
    </div>
  );
}

function SearchBox({
  value,
  onChange,
  items,
  bySlug,
}: {
  value: string;
  onChange: (next: string) => void;
  items: Profession[];
  bySlug: Map<string, { found: number }>;
}) {
  const router = useRouter();
  const { lang, intl, t } = useI18n();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onPointerDown(e: PointerEvent) {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  const suggestions = useMemo(() => {
    const needle = plainText(value.trim().toLowerCase());
    if (!needle) {
      return [...items]
        .sort((a, b) => (bySlug.get(b.slug)?.found ?? -1) - (bySlug.get(a.slug)?.found ?? -1) || a.name.localeCompare(b.name, intl))
        .slice(0, 6);
    }
    const scored: { p: Profession; rank: number }[] = [];
    for (const p of items) {
      const name = plainText(p.name.toLowerCase());
      const rest = plainText(`${p.short} ${sphereLabel(p.sphere, lang)}`.toLowerCase());
      if (name.startsWith(needle)) scored.push({ p, rank: 0 });
      else if (name.includes(needle)) scored.push({ p, rank: 1 });
      else if (rest.includes(needle)) scored.push({ p, rank: 2 });
    }
    scored.sort((a, b) => a.rank - b.rank || a.p.name.localeCompare(b.p.name, intl));
    return scored.slice(0, 8).map((x) => x.p);
  }, [value, items, bySlug, lang, intl]);

  const showList = open && suggestions.length > 0;
  const activeIdx = active >= suggestions.length ? -1 : active;

  function go(p: Profession) {
    setOpen(false);
    setActive(-1);
    onChange(p.name);
    router.push(`/professions/${p.slug}`);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!showList) {
      if (e.key === "ArrowDown" && suggestions.length > 0) {
        e.preventDefault();
        setOpen(true);
        setActive(0);
      }
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (i + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (i <= 0 ? suggestions.length - 1 : i - 1));
    } else if (e.key === "Enter") {
      if (activeIdx >= 0) {
        e.preventDefault();
        go(suggestions[activeIdx]);
      } else {
        setOpen(false);
      }
    } else if (e.key === "Escape") {
      setOpen(false);
      setActive(-1);
    }
  }

  return (
    <div ref={boxRef} className="relative flex-1">
      <input
        role="combobox"
        aria-expanded={showList}
        aria-autocomplete="list"
        aria-controls="profession-search-listbox"
        aria-activedescendant={activeIdx >= 0 ? `profession-option-${suggestions[activeIdx].slug}` : undefined}
        value={value}
        onFocus={() => setOpen(true)}
        onChange={(e) => {
          onChange(e.target.value);
          setOpen(true);
          setActive(-1);
        }}
        onKeyDown={onKeyDown}
        placeholder={t.catalog.searchPlaceholder}
        className="w-full rounded-xl border border-line bg-card py-2.5 pl-4 pr-9 outline-none focus:border-accent"
      />
      {value && (
        <button
          type="button"
          aria-label={t.catalog.clearSearch}
          onClick={() => {
            onChange("");
            setActive(-1);
          }}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md px-1.5 py-0.5 text-sm text-muted hover:text-foreground"
        >
          ×
        </button>
      )}
      {showList && (
        <ul
          id="profession-search-listbox"
          role="listbox"
          className="absolute left-0 right-0 top-full z-30 mt-1.5 max-h-80 overflow-auto rounded-xl border border-line bg-card p-1 shadow-xl"
        >
          {suggestions.map((p, i) => {
            const isActive = i === activeIdx;
            return (
              <li key={p.slug} id={`profession-option-${p.slug}`} role="option" aria-selected={isActive}>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => go(p)}
                  className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm transition ${
                    isActive ? "bg-accent-soft text-foreground" : "hover:bg-accent-soft/60"
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ background: gradient(SPHERE_THEME[p.sphere]) }}
                  />
                  <span className="min-w-0 flex-1 truncate font-medium">{p.name}</span>
                  <span className="hidden shrink-0 text-xs text-muted sm:inline">{sphereLabel(p.sphere, lang)}</span>
                  <span className="shrink-0 text-xs text-muted">→</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function Chip({
  active,
  onClick,
  color,
  children,
}: {
  active: boolean;
  onClick: () => void;
  color?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      style={active && color ? { background: color, borderColor: "transparent" } : undefined}
      className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 text-sm transition sm:py-1 ${
        active ? "border-accent bg-accent text-white" : "border-line bg-card hover:border-accent"
      }`}
    >
      {color && !active && <span className="h-2.5 w-2.5 rounded-full" style={{ background: color }} />}
      {children}
    </button>
  );
}

function ProfessionCard({
  p,
  salary,
  vacancies,
  currency,
  site,
  selected,
  onCompare,
}: {
  p: Profession;
  salary: { value: number; live: boolean };
  currency: string;
  site: string;
  vacancies?: number | null;
  selected: boolean;
  onCompare: () => void;
}) {
  const { lang, intl, t } = useI18n();
  const theme = SPHERE_THEME[p.sphere];
  return (
    <div
      className={`reveal group relative flex flex-col overflow-hidden rounded-2xl border bg-card transition hover:-translate-y-1 hover:shadow-xl ${
        selected ? "border-accent ring-2 ring-accent/40" : "border-line"
      }`}
    >
      <Link href={`/professions/${p.slug}`} className="flex flex-1 flex-col">
        <SphereArt sphere={p.sphere} seed={p.slug} className="h-28 transition-transform duration-500 group-hover:scale-105" />
        <div className="flex flex-1 flex-col p-4 sm:p-5">
          <span className="text-xs font-medium" style={{ color: textColor(theme) }}>
            {sphereLabel(p.sphere, lang)}
          </span>
          <h3 className="mt-1 font-semibold leading-snug group-hover:text-accent">{p.name}</h3>
          <p className="mt-2 flex-1 text-sm text-muted">{p.short}</p>
          <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
            <div className="rounded-lg bg-accent-soft px-3 py-2">
              <div className="text-xs text-muted" title={salary.live ? t.catalog.salaryLiveTitle(site) : t.catalog.salaryEstTitle}>
                {t.catalog.salary}
              </div>
              <div className="font-semibold">~{formatMoney(salary.value, currency, { lang })}</div>
            </div>
            <div className="rounded-lg bg-accent-soft px-3 py-2">
              <div className="text-xs text-muted">{t.catalog.study}</div>
              <div className="font-semibold">{formatStudyI18n(p.study.years, lang)}</div>
            </div>
          </div>
          {vacancies !== null && (
            <div className="mt-2 text-xs text-muted">
              {vacancies === undefined ? (
                <span className="inline-block h-3 w-28 animate-pulse rounded bg-accent-soft align-middle" />
              ) : vacancies === 0 ? (
                t.catalog.noVacancies
              ) : (
                <>
                  {t.catalog.vacanciesCount} <b className="text-foreground">{vacancies.toLocaleString(intl)}</b>
                </>
              )}
            </div>
          )}
          <div className="mt-3 flex flex-wrap gap-1">
            {p.traits.map((tr) => (
              <span key={tr} className="rounded-full border border-line px-2 py-0.5 text-xs text-muted">
                {traitLabel(tr, lang).name}
              </span>
            ))}
          </div>
        </div>
      </Link>
      <button
        onClick={onCompare}
        aria-pressed={selected}
        className={`absolute right-2 top-2 rounded-full px-3 py-1 text-xs font-medium shadow transition ${
          selected ? "bg-accent text-white" : "bg-white/90 text-slate-800 hover:bg-white"
        }`}
      >
        {selected ? t.catalog.compareAdded : t.catalog.compareAdd}
      </button>
    </div>
  );
}

/** «Случайная профессия»: барабан крутится и останавливается на одной из профессий */
function Roulette({ items }: { items: Profession[] }) {
  const { lang, t } = useI18n();
  const [slug, setSlug] = useState<string | null>(null);
  const [spinning, setSpinning] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  function spin() {
    if (spinning || items.length === 0) return;
    setSpinning(true);
    const target = items[Math.floor(Math.random() * items.length)].slug;
    const steps = 18;
    let i = 0;
    const tick = () => {
      i++;
      setSlug(i >= steps ? target : items[Math.floor(Math.random() * items.length)].slug);
      if (i < steps) timer.current = setTimeout(tick, 40 + i * i * 1.2);
      else setSpinning(false);
    };
    tick();
  }

  const p = slug ? (items.find((x) => x.slug === slug) ?? null) : null;

  return (
    <section className="flex flex-col gap-4 overflow-hidden rounded-2xl border border-line bg-card sm:flex-row sm:items-stretch">
      {p ? (
        <SphereArt sphere={p.sphere} seed={p.slug} className="h-28 shrink-0 sm:h-auto sm:w-56" />
      ) : (
        <div className="hero-gradient flex h-32 shrink-0 items-end justify-center overflow-hidden sm:h-auto sm:min-h-36 sm:w-56">
          <Mascot variant="blindfold" className="-mb-2 h-full max-h-40 w-auto" />
        </div>
      )}
      <div className="flex flex-1 flex-col justify-center gap-3 px-4 pb-4 sm:flex-row sm:items-center sm:py-4 sm:pl-0">
        <div className="min-w-0 flex-1">
          {p ? (
            <>
              <div className="text-xs text-muted">{sphereLabel(p.sphere, lang)}</div>
              <div className={`text-lg font-semibold ${spinning ? "opacity-70" : "pop"}`}>{p.name}</div>
              {!spinning && <p className="mt-1 text-sm text-muted">{p.short}</p>}
            </>
          ) : (
            <>
              <div className="text-lg font-semibold">{t.catalog.rouletteTitle}</div>
              <p className="mt-1 text-sm text-muted">{t.catalog.rouletteSub}</p>
            </>
          )}
        </div>
        <div className="flex shrink-0 gap-2">
          {p && !spinning && (
            <Link href={`/professions/${p.slug}`} className="rounded-xl border border-line px-4 py-2 text-sm font-medium hover:border-accent">
              {t.catalog.rouletteMore}
            </Link>
          )}
          <button
            onClick={spin}
            disabled={spinning}
            className="rounded-xl bg-accent px-4 py-2 text-sm font-medium text-white disabled:opacity-70"
          >
            {spinning ? t.catalog.rouletteSpinning : p ? t.catalog.rouletteAgain : t.catalog.rouletteStart}
          </button>
        </div>
      </div>
    </section>
  );
}

function CompareDialog({ slugs, onClose }: { slugs: string[]; onClose: () => void }) {
  const { place } = useCity();
  const { lang, t } = useI18n();
  const items = slugs.map((s) => localizeProfession(PROFESSIONS.find((p) => p.slug === s)!, lang));
  const maxSalary = Math.max(...items.map((p) => p.salary[2]));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const levelLabels = [t.catalog.compareBeginner, t.catalog.compareExperienced, t.catalog.compareExpert];

  const rows: { label: string; render: (p: Profession) => React.ReactNode }[] = [
    {
      label: `${t.catalog.compareSalary}, ${placeNameI18n(place, lang)}`,
      render: (p) => (
        <div className="space-y-1.5">
          {levelLabels.map((l, i) => (
            <div key={l}>
              <div className="flex justify-between gap-2 text-xs">
                <span className="text-muted">{l}</span>
                <b>{formatMoney(estimate(place, p.salary[i]), place.currency, { lang })}</b>
              </div>
              <div className="mt-0.5 h-1.5 rounded-full bg-accent-soft">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${(p.salary[i] / maxSalary) * 100}%`, background: gradient(SPHERE_THEME[p.sphere], 90) }}
                />
              </div>
            </div>
          ))}
        </div>
      ),
    },
    {
      label: t.catalog.compareStudy,
      render: (p) => (
        <>
          <b>{formatStudyI18n(p.study.years, lang)}</b>
          <div className="mt-1 text-xs text-muted">{p.study.path}</div>
        </>
      ),
    },
    { label: t.catalog.compareEnt, render: (p) => p.ent },
    { label: t.catalog.compareTraits, render: (p) => p.traits.map((tr) => traitLabel(tr, lang).name).join(", ") },
    { label: t.catalog.compareSkills, render: (p) => p.skills.slice(0, 4).join(", ") },
    { label: t.catalog.compareBenefit, render: (p) => p.benefit },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal
        aria-label={t.catalog.compareTitle}
        onClick={(e) => e.stopPropagation()}
        className="fade-up max-h-[90vh] w-full max-w-5xl overflow-auto rounded-t-3xl bg-card shadow-2xl sm:rounded-3xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-card px-4 py-3 sm:px-6">
          <h2 className="text-lg font-semibold">{t.catalog.compareTitle}</h2>
          <button onClick={onClose} className="rounded-lg px-3 py-1 text-sm text-muted hover:text-foreground">
            {t.catalog.close}
          </button>
        </div>
        <div className="overflow-x-auto p-4 sm:p-6">
          <div className="grid min-w-[36rem] gap-x-4" style={{ gridTemplateColumns: `8rem repeat(${items.length}, minmax(0, 1fr))` }}>
            <div />
            {items.map((p) => (
              <Link key={p.slug} href={`/professions/${p.slug}`} className="group overflow-hidden rounded-xl border border-line">
                <SphereArt sphere={p.sphere} seed={p.slug} className="h-20" />
                <div className="p-3 font-semibold group-hover:text-accent">{p.name}</div>
              </Link>
            ))}
            {rows.map((r) => (
              <div key={r.label} className="contents">
                <div className="border-t border-line py-3 text-sm text-muted">{r.label}</div>
                {items.map((p) => (
                  <div key={p.slug} className="border-t border-line py-3 text-sm">
                    {r.render(p)}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AskAnyProfession({ initial }: { initial: string }) {
  const { place } = useCity();
  const { lang, t } = useI18n();
  const [name, setName] = useState("");
  const ai = useAiStream();
  const value = name || initial;

  return (
    <section className="rounded-2xl border border-dashed border-accent bg-card p-5">
      <h2 className="font-semibold">{t.catalog.askTitle}</h2>
      <p className="mt-1 text-sm text-muted">{t.catalog.askSub}</p>
      <form
        className="mt-3 flex flex-col gap-2 sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          if (value.trim()) {
            ai.run({ kind: "free", name: value, country: place.country.id, city: place.city.hhId, format: place.format, lang });
          }
        }}
      >
        <input
          value={value}
          onChange={(e) => setName(e.target.value)}
          maxLength={80}
          placeholder={t.catalog.askPlaceholder}
          className="flex-1 rounded-xl border border-line bg-background px-4 py-2 outline-none focus:border-accent"
        />
        <button
          disabled={ai.loading}
          className="rounded-xl bg-accent px-4 py-2.5 font-medium text-white disabled:opacity-60 sm:py-2"
        >
          {ai.loading ? t.catalog.askLoading : t.catalog.askSubmit}
        </button>
      </form>
      {ai.error && <p className="mt-3 text-sm text-red-500">{ai.error}</p>}
      {ai.text && (
        <div className="mt-4">
          <Markdown text={ai.text} />
        </div>
      )}
    </section>
  );
}
