"use client";

import { useEffect, useRef, useState } from "react";
import { LANGS } from "@/lib/lang";
import { useI18n } from "./i18n";
import { ACCENTS, useTheme } from "./theme";

export function HeaderControls() {
  const { lang, setLang, t } = useI18n();
  const { theme, accent, toggleTheme, setAccent } = useTheme();
  const [accentOpen, setAccentOpen] = useState(false);
  const popRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!accentOpen) return;
    function onPointerDown(e: PointerEvent) {
      if (popRef.current && !popRef.current.contains(e.target as Node)) setAccentOpen(false);
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setAccentOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [accentOpen]);

  const currentSwatch = ACCENTS.find((a) => a.id === accent)?.swatch ?? ACCENTS[0].swatch;

  return (
    <div className="flex items-center gap-1.5">
      <div
        role="radiogroup"
        aria-label={t.controls.languageLabel}
        className="flex h-8 items-center rounded-lg border border-line bg-card p-0.5 text-xs"
      >
        {LANGS.map((l) => (
          <button
            key={l.id}
            type="button"
            role="radio"
            aria-checked={lang === l.id}
            title={l.label}
            onClick={() => setLang(l.id)}
            className={`rounded-md px-1.5 py-1 font-semibold transition-colors ${
              lang === l.id ? "bg-accent text-white" : "text-muted hover:text-foreground"
            }`}
          >
            {l.short}
          </button>
        ))}
      </div>

      <div ref={popRef} className="relative">
        <button
          type="button"
          onClick={() => setAccentOpen((v) => !v)}
          aria-expanded={accentOpen}
          aria-label={t.controls.accentLabel}
          title={t.controls.accentLabel}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-card transition hover:border-accent"
        >
          <span
            className="h-4 w-4 rounded-full ring-2 ring-line"
            style={{ backgroundColor: currentSwatch }}
          />
        </button>
        {accentOpen && (
          <div className="fade-up absolute right-0 top-full z-40 mt-1.5 w-40 rounded-xl border border-line bg-card p-1.5 shadow-xl">
            <div className="px-2 py-1 text-[11px] font-medium text-muted">{t.controls.accentLabel}</div>
            {ACCENTS.map((a) => {
              const active = a.id === accent;
              return (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => {
                    setAccent(a.id);
                    setAccentOpen(false);
                  }}
                  className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs transition ${
                    active ? "bg-accent-soft font-semibold text-foreground" : "text-muted hover:bg-accent-soft/60 hover:text-foreground"
                  }`}
                >
                  <span className="h-3.5 w-3.5 shrink-0 rounded-full" style={{ backgroundColor: a.swatch }} />
                  <span className="flex-1">{t.controls.accents[a.id]}</span>
                  {active && <span className="text-accent">✓</span>}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={toggleTheme}
        aria-label={theme === "dark" ? t.controls.themeToggleLight : t.controls.themeToggleDark}
        title={theme === "dark" ? t.controls.themeToggleLight : t.controls.themeToggleDark}
        className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-card text-muted transition hover:border-accent hover:text-foreground"
      >
        {theme === "dark" ? (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
          </svg>
        )}
      </button>
    </div>
  );
}
