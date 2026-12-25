import { useState } from "react";
import { dossierOf, type Spot } from "@/lib/edition/places";

const tabs = ["À retenir", "À côté", "Autour"] as const;

export function FactDeck({ id }: { id: string }) {
  const place = dossierOf(id);
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState(0);
  const [index, setIndex] = useState(0);
  if (!place) return null;
  const lists: Array<string | Spot> = [place.facts, place.around, place.towns][tab] ?? [];
  const item = lists[index % lists.length];
  const line = typeof item === "string" ? item : item ? `${item.name}. ${item.fact}` : "";

  return (
    <section className="fact-deck">
      <button type="button" className="text-link" onClick={() => setOpen((value) => !value)}>
        {open ? "Fermer les infos" : "Une info sur la ville"}
      </button>
      {open && line ? (
        <div>
          <div className="lang-switch" role="tablist">
            {tabs.map((name, tabIndex) => (
              <button
                key={name}
                type="button"
                className={tab === tabIndex ? "is-on" : ""}
                onClick={() => {
                  setTab(tabIndex);
                  setIndex(0);
                }}
              >
                {name}
              </button>
            ))}
          </div>
          <p>{line}</p>
          <button type="button" className="text-link" onClick={() => setIndex((value) => value + 1)}>
            Suivante · {(index % lists.length) + 1}/{lists.length}
          </button>
        </div>
      ) : null}
    </section>
  );
}
