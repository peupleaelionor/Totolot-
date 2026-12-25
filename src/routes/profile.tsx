import { createFileRoute, Link } from "@tanstack/react-router";
import { Flame } from "lucide-react";
import { useEffect, useState } from "react";
import { EditionShell } from "@/components/edition/shell";
import { editionTreasures } from "@/lib/edition/catalog";
import { playerRank, readEdition, editionStreak, type EditionProgress } from "@/lib/edition/progress";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [{ title: "Totolot — Profil" }, { name: "description", content: "Votre série." }],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  const [progress, setProgress] = useState<EditionProgress>({ ids: [], dates: [], adventures: {} });
  useEffect(() => {
    const sync = () => setProgress(readEdition());
    sync();
    window.addEventListener("totolot-edition", sync);
    return () => window.removeEventListener("totolot-edition", sync);
  }, []);

  return (
    <EditionShell>
      <div className="page-heading">
        <p className="eyebrow">Carnet</p>
        <h1>{playerRank(progress)}</h1>
      </div>
      <div className="profile-top">
        <div className="profile-streak">
          <Flame size={18} />
          <strong>{editionStreak(progress.dates)}</strong>
          <span>JOURS</span>
        </div>
        <div className="profile-streak">
          <strong>
            {progress.ids.length}/{editionTreasures.length}
          </strong>
          <span>COFFRES</span>
        </div>
      </div>
      <Link to="/atelier" className="text-link">
        La manche et les lots
      </Link>
      <Link to="/passeport" className="text-link">
        Passeport
      </Link>
      <Link to="/duel" className="text-link">
        Duel d’observation
      </Link>
      <Link to="/maitre" className="text-link">
        Atelier des énigmes
      </Link>
    </EditionShell>
  );
}
