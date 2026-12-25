import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { TreasureCard } from "@/components/edition/explore";
import { EditionShell } from "@/components/edition/shell";
import { editionTreasures } from "@/lib/edition/catalog";
import { readEdition } from "@/lib/edition/progress";

export const Route = createFileRoute("/treasures")({
  head: () => ({
    meta: [{ title: "Totolot — Coffres" }, { name: "description", content: "Les coffres ouverts sur cet appareil." }],
  }),
  component: TreasuresPage,
});

function TreasuresPage() {
  const [ids, setIds] = useState<string[]>([]);
  useEffect(() => {
    const sync = () => setIds(readEdition().ids);
    sync();
    window.addEventListener("totolot-edition", sync);
    return () => window.removeEventListener("totolot-edition", sync);
  }, []);
  const found = editionTreasures.filter((treasure) => ids.includes(treasure.id));

  return (
    <EditionShell>
      <div className="page-heading">
        <p className="eyebrow">Collection</p>
        <h1>Vos coffres</h1>
        <p>Ils restent sur cet appareil.</p>
      </div>
      {found.length === 0 ? (
        <div className="empty-collection">
          <h2>Aucun coffre ouvert</h2>
          <p>La première énigme est à Bordeaux.</p>
          <Link to="/treasure/$id" params={{ id: "bordeaux" }} className="gold-button">
            Partir
          </Link>
        </div>
      ) : (
        <div className="treasure-grid collection-grid">
          {found.map((treasure) => (
            <TreasureCard key={treasure.id} treasure={treasure} />
          ))}
        </div>
      )}
    </EditionShell>
  );
}
