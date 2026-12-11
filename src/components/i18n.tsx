"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { LANGS, type Lang, parseLang } from "@/lib/lang";
import { UI, type UiDict } from "@/lib/ui-dict";

const LANG_KEY = "atlas-lang";

type I18nCtx = {
  lang: Lang;
  intl: string;
  t: UiDict;
  setLang: (next: Lang) => void;
};

const Ctx = createContext<I18nCtx>({
  lang: "ru",
  intl: "ru-RU",
  t: UI.ru,
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ru");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved) {
        const parsed = parseLang(saved);
        /* eslint-disable react-hooks/set-state-in-effect -- восстановление языка после гидрации */
        setLangState(parsed);
        /* eslint-enable react-hooks/set-state-in-effect */
        document.documentElement.lang = parsed;
      }
    } catch {}
  }, []);

  function setLang(next: Lang) {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {}
  }

  const intl = LANGS.find((l) => l.id === lang)?.intl ?? "ru-RU";

  return <Ctx.Provider value={{ lang, intl, t: UI[lang], setLang }}>{children}</Ctx.Provider>;
}

export const useI18n = () => useContext(Ctx);
