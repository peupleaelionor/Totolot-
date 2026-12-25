import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { LangSwitch, useWorldLang } from "@/components/edition/langs";
import { EditionShell } from "@/components/edition/shell";
import { readEdition } from "@/lib/edition/progress";
import { continentNames, worldCopy, worldPlaces, type WorldPlace } from "@/lib/edition/world";

export const Route = createFileRoute("/passeport")({
  head: () => ({
    meta: [{ title: "Totolot — Passeport" }, { name: "description", content: "France d’abord. Le reste est préparé." }],
  }),
  component: PassportPage,
});

function PassportPage() {
  const language = useWorldLang();
  const text = worldCopy[language.lang];
  const names = continentNames[language.lang];
  const [opened, setOpened] = useState<string[]>([]);
  useEffect(() => {
    const sync = () => setOpened(readEdition().ids);
    sync();
    window.addEventListener("totolot-edition", sync);
    return () => window.removeEventListener("totolot-edition", sync);
  }, []);

  const continents: WorldPlace["continent"][] = ["europe", "afrique", "ameriques"];

  return (
    <EditionShell>
      <div className="page-heading">
        <p className="eyebrow">{text.passport}</p>
        <h1>{text.passport}</h1>
        <p>{text.lead}</p>
      </div>
      <LangSwitch {...language} />
      {continents.map((continent) => {
        const places = worldPlaces.filter((place) => place.continent === continent);
        const countries = [...new Set(places.map((place) => place.country))];
        return (
          <section key={continent} className="passport-block">
            <h2>{names[continent]}</h2>
            {countries.map((country) => {
              const cities = places.filter((place) => place.country === country);
              const stamped = cities.some((place) => place.treasureId && opened.includes(place.treasureId));
              return (
                <div key={country} className="passport-country">
                  <p className="city-name">
                    {country}
                    {stamped ? <span className="stamp">{text.stamp}</span> : null}
                  </p>
                  <ul>
                    {cities.map((place) => (
                      <li key={place.id}>
                        {place.treasureId ? (
                          <Link to="/treasure/$id" params={{ id: place.treasureId }}>
                            <strong>{place.city}</strong>
                            <span>{opened.includes(place.treasureId) ? text.stamp : text.play}</span>
                          </Link>
                        ) : (
                          <p>
                            <strong>{place.city}</strong>
                            <span>{place.kind === "memory" ? text.memory : text.ready}</span>
                          </p>
                        )}
                        <small>{place.line}</small>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </section>
        );
      })}
    </EditionShell>
  );
}
