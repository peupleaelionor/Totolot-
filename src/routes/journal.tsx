import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { EditionShell } from "@/components/edition/shell";
import { editionTreasures } from "@/lib/edition/catalog";
import { letters } from "@/lib/edition/art";
import { readEdition, type EditionProgress } from "@/lib/edition/progress";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [{ title: "Totolot — Journal" }, { name: "description", content: "Fragments, date, photo. Rien n’est publié." }],
  }),
  component: JournalPage,
});

function JournalPage() {
  const [progress, setProgress] = useState<EditionProgress>({ ids: [], dates: [], adventures: {} });
  useEffect(() => {
    const sync = () => setProgress(readEdition());
    sync();
    window.addEventListener("totolot-edition", sync);
    return () => window.removeEventListener("totolot-edition", sync);
  }, []);
  const pages = editionTreasures.filter(
    (treasure) => progress.ids.includes(treasure.id) || (progress.adventures[treasure.id]?.fragments.length ?? 0) > 0,
  );

  return (
    <EditionShell>
      <div className="page-heading">
        <p className="eyebrow">Journal</p>
        <h1>Ce que les lieux racontent</h1>
        <p>Chaque bonne étape laisse un fragment. La photo reste ici.</p>
      </div>
      {pages.length === 0 ? (
        <p className="demo-notice">Le journal s’écrit à la première bonne réponse.</p>
      ) : (
        <div className="journal-list">
          {pages.map((treasure, index) => {
            const save = progress.adventures[treasure.id];
            return (
              <Link key={treasure.id} to="/treasure/$id" params={{ id: treasure.id }}>
                <span className="journal-number">{String(index + 1).padStart(2, "0")}</span>
                <span>
                  <h2>{save?.rank ?? treasure.city}</h2>
                  {(save?.fragments ?? [{ text: treasure.story, at: "" }]).map((fragment) => (
                    <p key={fragment.at + fragment.text}>{fragment.text}</p>
                  ))}
                  {save?.photo ? <img className="journal-photo" src={save.photo} alt={`Trace de ${treasure.city}`} /> : null}
                  {progress.ids.includes(treasure.id) && letters[treasure.id] ? (
                    <>
                      <p>{letters[treasure.id].body}</p>
                      <p className="eyebrow">{letters[treasure.id].sign}</p>
                    </>
                  ) : null}
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </EditionShell>
  );
}
