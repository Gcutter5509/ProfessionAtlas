"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  type Country,
  countryOfCity,
  DEFAULT_COUNTRY,
  FALLBACK_RATES,
  findCountry,
  getPlace,
  parseFormat,
  type Place,
  type Rates,
  type WorkFormat,
} from "@/data/cities";

const COUNTRY_KEY = "atlas-country";
const CITY_KEY = "atlas-city";
const FORMAT_KEY = "atlas-work-format";

type CityCtx = {
  country: Country;
  /** ID выбранного города (или ID страны — «Все города») */
  cityId: string;
  format: WorkFormat;
  /** Где ищем работу: город / вся страна или удалёнка по всему миру, с валютой страны */
  place: Place;
  setCountry: (id: string) => void;
  setCity: (id: string) => void;
  setFormat: (f: WorkFormat) => void;
};

const DEFAULT_PLACE = getPlace(DEFAULT_COUNTRY.id, DEFAULT_COUNTRY.defaultCity, "onsite");

const Ctx = createContext<CityCtx>({
  country: DEFAULT_COUNTRY,
  cityId: DEFAULT_COUNTRY.defaultCity,
  format: "onsite",
  place: DEFAULT_PLACE,
  setCountry: () => {},
  setCity: () => {},
  setFormat: () => {},
});

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}

export function CityProvider({ children }: { children: React.ReactNode }) {
  const [countryId, setCountryId] = useState(DEFAULT_COUNTRY.id);
  const [cityId, setCityId] = useState(DEFAULT_COUNTRY.defaultCity);
  const [format, setFormatState] = useState<WorkFormat>("onsite");
  const [rates, setRates] = useState<Rates>(FALLBACK_RATES);

  useEffect(() => {
    try {
      const savedCity = localStorage.getItem(CITY_KEY);
      // раньше страны не было: сохранённый город сам подскажет страну
      const savedCountry = localStorage.getItem(COUNTRY_KEY) ?? countryOfCity(savedCity)?.id ?? null;
      /* eslint-disable react-hooks/set-state-in-effect -- восстановление выбора после гидрации */
      if (savedCountry) setCountryId(findCountry(savedCountry).id);
      if (savedCity) setCityId(savedCity);
      const savedFormat = localStorage.getItem(FORMAT_KEY);
      if (savedFormat) setFormatState(parseFormat(savedFormat));
      /* eslint-enable react-hooks/set-state-in-effect */
    } catch {}
  }, []);

  // живые курсы hh — чтобы оценки из базы (в тенге) пересчитывались в валюту страны по свежему курсу
  useEffect(() => {
    let alive = true;
    fetch("/api/rates")
      .then((r) => r.json())
      .then((r: Rates) => alive && r && typeof r === "object" && setRates({ ...FALLBACK_RATES, ...r }))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const place = useMemo(() => getPlace(countryId, cityId, format, rates), [countryId, cityId, format, rates]);

  function setCountry(id: string) {
    const c = findCountry(id);
    setCountryId(c.id);
    // при смене страны — её город по умолчанию
    setCityId(c.defaultCity);
    save(COUNTRY_KEY, c.id);
    save(CITY_KEY, c.defaultCity);
  }

  function setCity(id: string) {
    setCityId(id);
    save(CITY_KEY, id);
  }

  function setFormat(f: WorkFormat) {
    setFormatState(f);
    save(FORMAT_KEY, f);
  }

  return (
    <Ctx.Provider value={{ country: place.country, cityId: place.city.hhId, format, place, setCountry, setCity, setFormat }}>
      {children}
    </Ctx.Provider>
  );
}

export const useCity = () => useContext(Ctx);
