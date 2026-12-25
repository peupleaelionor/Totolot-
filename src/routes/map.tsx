import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { EditionMap } from "@/components/edition/edition-map";
import { EditionShell } from "@/components/edition/shell";
import { editionTreasures } from "@/lib/edition/catalog";

export const Route = createFileRoute("/map")({
  head: () => ({
    meta: [{ title: "Totolot — Carte" }, { name: "description", content: "Cinq chasses de démonstration en France." }],
  }),
  component: MapPage,
});

function MapPage() {
  const navigate = useNavigate();
  return (
    <EditionShell>
      <p className="edition-eyebrow">France</p>
      <h1 className="edition-title">Suivez la boussole</h1>
      <p className="edition-lead">Un point, une énigme. Touchez une ville.</p>
      <EditionMap treasures={editionTreasures} onSelect={(id) => navigate({ to: "/treasure/$id", params: { id } })} />
      <ul className="edition-list">
        {editionTreasures.map((treasure) => (
          <li key={treasure.id}>
            <button type="button" onClick={() => navigate({ to: "/treasure/$id", params: { id: treasure.id } })}>
              <strong>{treasure.city}</strong>
              <span>{treasure.title}</span>
            </button>
          </li>
        ))}
      </ul>
    </EditionShell>
  );
}
