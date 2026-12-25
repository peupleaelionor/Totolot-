import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { EditionShell } from "@/components/edition/shell";
import { editionTreasures } from "@/lib/edition/catalog";
import { readEdition } from "@/lib/edition/progress";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [{ title: "Totolot — Journal" }, { name: "description", content: "Le récit des lieux déjà découverts." }],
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
      <p className="edition-eyebrow">Journal</p>
      <h1 className="edition-title">Ce que les lieux racontent</h1>
      {pages.length === 0 ? (
        <p className="edition-empty">Le journal s’écrit après la première bonne réponse.</p>
      ) : (
        <ul className="edition-journal">
          {pages.map((treasure) => (
            <li key={treasure.id}>
              <p>{treasure.city}</p>
              <h2>{treasure.title}</h2>
              <p>{treasure.story}</p>
              <Link to="/treasure/$id" params={{ id: treasure.id }}>
                Revoir
              </Link>
            </li>
          ))}
        </ul>
      )}
    </EditionShell>
  );
}
