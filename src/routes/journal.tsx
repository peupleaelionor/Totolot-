import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { EditionShell } from "@/components/edition/shell";
import { editionTreasures } from "@/lib/edition/catalog";
import { readEdition } from "@/lib/edition/progress";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [{ title: "Totolot — Journal" }, { name: "description", content: "Le récit des lieux déjà ouverts." }],
  }),
  component: JournalPage,
});

function JournalPage() {
  const [ids, setIds] = useState<string[]>([]);
  useEffect(() => {
    const sync = () => setIds(readEdition().ids);
    sync();
    window.addEventListener("totolot-edition", sync);
    return () => window.removeEventListener("totolot-edition", sync);
  }, []);
  const pages = editionTreasures.filter((treasure) => ids.includes(treasure.id));

  return (
    <EditionShell>
      <div className="page-heading">
        <p className="eyebrow">Journal</p>
        <h1>Ce que les lieux racontent</h1>
      </div>
      {pages.length === 0 ? (
        <p className="demo-notice">Le journal s’écrit après la première bonne réponse.</p>
      ) : (
        <div className="journal-list">
          {pages.map((treasure, index) => (
            <Link key={treasure.id} to="/treasure/$id" params={{ id: treasure.id }}>
              <span className="journal-number">{String(index + 1).padStart(2, "0")}</span>
              <span>
                <h2>{treasure.city}</h2>
                <p>{treasure.story}</p>
              </span>
            </Link>
          ))}
        </div>
      )}
    </EditionShell>
  );
}
