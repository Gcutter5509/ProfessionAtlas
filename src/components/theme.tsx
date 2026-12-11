"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type ThemeMode = "light" | "dark";
export type AccentColor = "blue" | "emerald" | "violet" | "amber";

export const ACCENTS: { id: AccentColor; swatch: string }[] = [
  { id: "blue", swatch: "#2f5bea" },
  { id: "emerald", swatch: "#059669" },
  { id: "violet", swatch: "#7c3aed" },
  { id: "amber", swatch: "#d97706" },
];

const THEME_KEY = "atlas-theme";
const ACCENT_KEY = "atlas-accent";

function parseTheme(v: string | null | undefined): ThemeMode | null {
  return v === "light" || v === "dark" ? v : null;
}

function parseAccent(v: string | null | undefined): AccentColor {
  return v === "emerald" || v === "violet" || v === "amber" ? v : "blue";
}

type ThemeCtx = {
  theme: ThemeMode;
  accent: AccentColor;
  toggleTheme: () => void;
  setTheme: (t: ThemeMode) => void;
  setAccent: (a: AccentColor) => void;
};

const Ctx = createContext<ThemeCtx>({
  theme: "light",
  accent: "blue",
  toggleTheme: () => {},
  setTheme: () => {},
  setAccent: () => {},
});

/** Небольшой скрипт для <head>, чтобы применить тему и акцент до первой отрисовки без мигания */
export const THEME_INIT_SCRIPT = `(function(){try{var d=document.documentElement;var t=localStorage.getItem("${THEME_KEY}");if(t==="light"||t==="dark"){d.dataset.theme=t;}var a=localStorage.getItem("${ACCENT_KEY}");if(a==="emerald"||a==="violet"||a==="amber"||a==="blue"){d.dataset.accent=a;}var l=localStorage.getItem("atlas-lang");if(l==="ru"||l==="kk"||l==="en"){d.lang=l;}}catch(e){}})();`;

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("light");
  const [accent, setAccentState] = useState<AccentColor>("blue");

  useEffect(() => {
    try {
      const savedTheme = parseTheme(localStorage.getItem(THEME_KEY));
      const resolved: ThemeMode =
        savedTheme ?? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      const savedAccent = parseAccent(localStorage.getItem(ACCENT_KEY));
      /* eslint-disable react-hooks/set-state-in-effect -- восстановление темы после гидрации */
      setThemeState(resolved);
      setAccentState(savedAccent);
      /* eslint-enable react-hooks/set-state-in-effect */
      document.documentElement.dataset.theme = resolved;
      document.documentElement.dataset.accent = savedAccent;
    } catch {}
  }, []);

  function setTheme(next: ThemeMode) {
    setThemeState(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {}
  }

  function toggleTheme() {
    setTheme(theme === "dark" ? "light" : "dark");
  }

  function setAccent(next: AccentColor) {
    setAccentState(next);
    document.documentElement.dataset.accent = next;
    try {
      localStorage.setItem(ACCENT_KEY, next);
    } catch {}
  }

  return (
    <Ctx.Provider value={{ theme, accent, toggleTheme, setTheme, setAccent }}>
      {children}
    </Ctx.Provider>
  );
}

export const useTheme = () => useContext(Ctx);
