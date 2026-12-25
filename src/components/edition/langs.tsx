import { useEffect, useState } from "react";
import { type WorldLang } from "@/lib/edition/world";

const langs: WorldLang[] = ["fr", "en", "es", "pt"];

export function useWorldLang() {
  const [lang, setLang] = useState<WorldLang>("fr");
  useEffect(() => {
    const saved = localStorage.getItem("totolot-world-lang");
    if (saved === "fr" || saved === "en" || saved === "es" || saved === "pt") setLang(saved);
  }, []);
  function choose(next: WorldLang) {
    setLang(next);
    localStorage.setItem("totolot-world-lang", next);
  }
  return { lang, choose, langs };
}

export function LangSwitch({ lang, choose, langs: list }: ReturnType<typeof useWorldLang>) {
  return (
    <div className="lang-switch" role="group" aria-label="Langue">
      {list.map((item) => (
        <button key={item} type="button" className={item === lang ? "is-on" : ""} onClick={() => choose(item)}>
          {item.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
