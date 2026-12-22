import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { dictionaries, type Dictionary, type Locale } from "./dictionaries";

type I18n = {
  locale: Locale;
  t: Dictionary;
  setLocale: (locale: Locale) => void;
  formatEuro: (euros: number) => string;
  formatDay: (date: Date) => string;
};

const fallback: I18n = {
  locale: "fr",
  t: dictionaries.fr,
  setLocale: () => {},
  formatEuro: (euros) =>
    new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(euros),
  formatDay: (date) => new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(date),
};

const Ctx = createContext<I18n | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("fr");

  useEffect(() => {
    const saved = localStorage.getItem("totolot-locale");
    if (saved === "en" || saved === "fr") setLocaleState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  function setLocale(next: Locale) {
    setLocaleState(next);
    localStorage.setItem("totolot-locale", next);
  }

  const tag = locale === "fr" ? "fr-FR" : "en-GB";
  const value: I18n = {
    locale,
    t: dictionaries[locale],
    setLocale,
    formatEuro: (euros) =>
      new Intl.NumberFormat(tag, { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(euros),
    formatDay: (date) => new Intl.DateTimeFormat(tag, { day: "numeric", month: "long", year: "numeric" }).format(date),
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useI18n() {
  return useContext(Ctx) ?? fallback;
}
