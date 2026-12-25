import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { EditionMap } from "@/components/edition/edition-map";
import { EditionShell } from "@/components/edition/shell";
import { editionTreasures } from "@/lib/edition/catalog";
import { readEdition } from "@/lib/edition/progress";

export const Route = createFileRoute("/map")({
  head: () => ({
    meta: [{ title: "Totolot — Carte" }, { name: "description", content: "Cinq énigmes, cinq villes." }],
  }),
  component: MapPage,
});

function MapPage() {
  const navigate = useNavigate();
  const [found, setFound] = useState<string[]>([]);
  useEffect(() => {
    setFound(readEdition().ids);
  }, []);
  return (
    <EditionShell>
      <div className="page-heading">
        <p className="eyebrow">France</p>
        <h1>Suivez la boussole</h1>
        <p>Un point, une énigme. Touchez une ville.</p>
      </div>
      <div className="full-map">
        <div className="map-container">
          <EditionMap treasures={editionTreasures} found={found} onSelect={(id) => navigate({ to: "/treasure/$id", params: { id } })} />
        </div>
      </div>
      <div className="map-treasure-list">
        {editionTreasures.map((treasure) => (
          <button key={treasure.id} type="button" className="treasure-card" onClick={() => navigate({ to: "/treasure/$id", params: { id: treasure.id } })}>
            <div className="card-copy">
              <p className="city-name city-line">{treasure.city}</p>
              <h3 className="title-line">{treasure.title}</h3>
            </div>
          </button>
        ))}
      </div>
    </EditionShell>
  );
}
