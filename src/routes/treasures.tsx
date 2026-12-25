import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { TreasureCard } from "@/components/edition/explore";
import { EditionShell } from "@/components/edition/shell";
import { editionTreasures } from "@/lib/edition/catalog";
import { readEdition } from "@/lib/edition/progress";

export const Route = createFileRoute("/treasures")({
  head: () => ({
    meta: [{ title: "Totolot — Collection" }, { name: "description", content: "Les coffres déjà ouverts sur cet appareil." }],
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
      <p className="edition-eyebrow">Collection</p>
      <h1 className="edition-title">Vos coffres</h1>
      <p className="edition-lead">Ils restent sur cet appareil, le temps de la visite.</p>
      {found.length === 0 ? (
        <p className="edition-empty">Aucun coffre ouvert. La première énigme est à Bordeaux.</p>
      ) : (
        <div className="edition-grid">
          {found.map((treasure) => (
            <TreasureCard key={treasure.id} treasure={treasure} />
          ))}
        </div>
      )}
    </EditionShell>
  );
}
