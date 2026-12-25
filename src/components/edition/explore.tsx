import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowUpRight, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { EditionShell } from "@/components/edition/shell";
import { editionTreasures, type EditionTreasure } from "@/lib/edition/catalog";
import { readEdition } from "@/lib/edition/progress";

export function TreasureCard({ treasure }: { treasure: EditionTreasure }) {
  const [found, setFound] = useState(false);
  useEffect(() => {
    const sync = () => setFound(readEdition().ids.includes(treasure.id));
    sync();
    window.addEventListener("totolot-edition", sync);
    return () => window.removeEventListener("totolot-edition", sync);
  }, [treasure.id]);

  return (
    <Link to="/treasure/$id" params={{ id: treasure.id }} className="edition-card">
      <p className="edition-rarity">{treasure.rarity}</p>
      <p className="edition-city">
        <MapPin size={14} /> {treasure.city} <ArrowUpRight size={14} />
      </p>
      <h3>{treasure.title}</h3>
      <p>{treasure.region}</p>
      <p className="edition-status">{found ? "Dans votre collection" : "À découvrir"}</p>
    </Link>
  );
}

export function Explore({ q, filter }: { q: string; filter: string }) {
  const navigate = useNavigate();
  const [found, setFound] = useState(0);
  useEffect(() => {
    const sync = () => setFound(readEdition().ids.length);
    sync();
    window.addEventListener("totolot-edition", sync);
    return () => window.removeEventListener("totolot-edition", sync);
  }, []);
  const list = editionTreasures.filter(
    (treasure) =>
      `${treasure.city} ${treasure.region}`.toLowerCase().includes(q.toLowerCase()) &&
      (filter !== "legendary" || treasure.rarity === "Légendaire"),
  );

  return (
    <EditionShell>
      <section className="edition-hero">
        <p className="edition-eyebrow">Pour les âmes curieuses</p>
        <h1>
          Le monde est votre <em>terrain d’aventure.</em>
        </h1>
        <p>Des lieux qui inspirent. Des énigmes qui captivent. Des coffres qui n’attendent que vous.</p>
        <Link to="/treasure/$id" params={{ id: "bordeaux" }} className="edition-gold">
          Partir à l’aventure
        </Link>
      </section>
      <section className="edition-progress" aria-label="Progression">
        <p>Votre expédition</p>
        <strong>
          {found} / {editionTreasures.length} trésors
        </strong>
        <progress value={found} max={editionTreasures.length} />
      </section>
      <section>
        <div className="edition-row">
          <h2>
            Les trésors de France <span>{editionTreasures.length}</span>
          </h2>
          <Link to="/map">Voir la carte</Link>
        </div>
        <div className="edition-filters">
          <Link to="/" search={{ q, filter: "all" }} className={filter !== "legendary" ? "is-on" : ""}>
            Tous
          </Link>
          <Link to="/" search={{ q, filter: "legendary" }} className={filter === "legendary" ? "is-on" : ""}>
            Légendaires
          </Link>
          <input
            aria-label="Rechercher une ville"
            placeholder="Rechercher une ville"
            value={q}
            onChange={(event) => navigate({ to: "/", search: { q: event.target.value, filter }, replace: true })}
          />
        </div>
        <div className="edition-grid">
          {list.map((treasure) => (
            <TreasureCard key={treasure.id} treasure={treasure} />
          ))}
        </div>
        {list.length === 0 ? <p className="edition-empty">Aucun trésor pour cette recherche.</p> : null}
      </section>
    </EditionShell>
  );
}
