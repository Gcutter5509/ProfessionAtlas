"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { type City, DEFAULT_CITY, findCity, getPlace, parseFormat, type Place, type WorkFormat } from "@/data/cities";

const CITY_KEY = "atlas-city";
const FORMAT_KEY = "atlas-work-format";

type CityCtx = {
  city: City;
  format: WorkFormat;
  /** Где ищем работу — город/Казахстан или удалёнка по всему миру */
  place: Place;
  setCity: (id: string) => void;
  setFormat: (f: WorkFormat) => void;
};

const Ctx = createContext<CityCtx>({
  city: DEFAULT_CITY,
  format: "onsite",
  place: getPlace(DEFAULT_CITY.hhId, "onsite"),
  setCity: () => {},
  setFormat: () => {},
});

export function CityProvider({ children }: { children: React.ReactNode }) {
  const [city, setCityState] = useState<City>(DEFAULT_CITY);
  const [format, setFormatState] = useState<WorkFormat>("onsite");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CITY_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- восстановление выбора после гидрации
      if (saved) setCityState(findCity(saved));
      const savedFormat = localStorage.getItem(FORMAT_KEY);
      if (savedFormat) setFormatState(parseFormat(savedFormat));
    } catch {}
  }, []);

  function setCity(id: string) {
    setCityState(findCity(id));
    try {
      localStorage.setItem(CITY_KEY, id);
    } catch {}
  }

  function setFormat(f: WorkFormat) {
    setFormatState(f);
    try {
      localStorage.setItem(FORMAT_KEY, f);
    } catch {}
  }

  const place = getPlace(city.hhId, format);
  return <Ctx.Provider value={{ city, format, place, setCity, setFormat }}>{children}</Ctx.Provider>;
}

export const useCity = () => useContext(Ctx);

/** Параметры места для запросов к API: ?city=…&format=… */
export const placeQuery = (place: Place) => `city=${place.city.hhId}&format=${place.format}`;
