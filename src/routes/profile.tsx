import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { EditionShell } from "@/components/edition/shell";
import { editionTreasures } from "@/lib/edition/catalog";
import { editionStreak, readEdition } from "@/lib/edition/progress";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [{ title: "Totolot — Profil" }, { name: "description", content: "Votre série et la suite de l’aventure." }],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  const [progress, setProgress] = useState({ ids: [] as string[], dates: [] as string[] });
  useEffect(() => {
    const sync = () => setProgress(readEdition());
    sync();
    window.addEventListener("totolot-edition", sync);
    return () => window.removeEventListener("totolot-edition", sync);
  }, []);

  return (
    <EditionShell>
      <p className="edition-eyebrow">Carnet</p>
      <h1 className="edition-title">Explorateur</h1>
      <div className="edition-stats">
        <p>
          <strong>{progress.ids.length}</strong>
          <span>sur {editionTreasures.length}</span>
        </p>
        <p>
          <strong>{editionStreak(progress.dates)}</strong>
          <span>jours</span>
        </p>
      </div>
      <div className="edition-links">
        <Link to="/atelier">Manche, battles et lots</Link>
        <Link to="/app">Carte des points</Link>
        <Link to="/partenaires">Commerçants</Link>
      </div>
    </EditionShell>
  );
}
