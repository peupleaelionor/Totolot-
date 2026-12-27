import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { FirstDay } from "@/components/edition/first-day";
import { EditionShell } from "@/components/edition/shell";
import { chestSrc } from "@/lib/edition/art";
import { editionTreasures, type EditionTreasure } from "@/lib/edition/catalog";
import { resumeTarget } from "@/lib/edition/path";
import { dossierOf } from "@/lib/edition/places";
import { questionCount } from "@/lib/edition/riddles";
import { readAdventure, readEdition } from "@/lib/edition/progress";

export function TreasureCard({ treasure }: { treasure: EditionTreasure }) {
  const [found, setFound] = useState(false);
  const [started, setStarted] = useState(false);
  useEffect(() => {
    const sync = () => {
      setFound(readEdition().ids.includes(treasure.id));
      setStarted(readAdventure(treasure.id).step > 0);
    };
    sync();
    window.addEventListener("totolot-edition", sync);
    return () => window.removeEventListener("totolot-edition", sync);
  }, [treasure.id]);

  return (
    <Link to="/treasure/$id" params={{ id: treasure.id }} className="treasure-card">
      <div className="card-visual">
        <span className={`rarity ${treasure.rarity === "Légendaire" ? "legendary" : ""}`}>
          <Sparkles size={10} />
          {treasure.rarity}
        </span>
        <img src={chestSrc(treasure.rarity)} alt="" width={300} height={200} />
        {found ? <span className="collected-pill">Découvert</span> : null}
      </div>
      <div className="card-copy">
        <p className="city-name">
          <MapPin size={12} />
          {treasure.city}
          <ArrowUpRight size={14} />
        </p>
        <h3>{treasure.title}</h3>
        <p className="region-name">{dossierOf(treasure.id)?.hook}</p>
        <div className="card-bottom">
          <span>{questionCount(treasure.id)} questions</span>
          <span>{found ? "Dans la collection" : started ? "Récit commencé" : "À découvrir"}</span>
        </div>
      </div>
    </Link>
  );
}

export function Explore() {
  const [found, setFound] = useState(0);
  const [opened, setOpened] = useState<string[]>([]);
  const [current, setCurrent] = useState<string | null>(null);
  useEffect(() => {
    const sync = () => {
      const ids = readEdition().ids;
      setFound(ids.length);
      setOpened(ids);
      setCurrent(resumeTarget()?.id ?? null);
    };
    sync();
    window.addEventListener("totolot-edition", sync);
    return () => window.removeEventListener("totolot-edition", sync);
  }, []);

  return (
    <EditionShell>
      <FirstDay />
      <section className="intro-row">
        <div>
          <p className="eyebrow">Cinq villes pour commencer</p>
          <h1>
            Ta ville est
            <br />
            un terrain de jeu.
          </h1>
          <p>Une question. Une bonne réponse. Ensuite, tout ce qu’il y a autour.</p>
        </div>
      </section>
      <section className="hero-feature">
        <div className="hero-copy">
          <span className="edition-pill">
            <span />
            Explorer
          </span>
          <h2>
            Regarde d’abord.
            <br />
            Réponds ensuite.
          </h2>
          <p>Dix bonnes réponses dans une ville. Ensuite, seulement, le coffre.</p>
          <Link className="gold-button" to="/treasure/$id" params={{ id: "bordeaux" }}>
            Commencer à Bordeaux <ArrowRight size={16} />
          </Link>
          <span className="hero-hint">
            <ShieldCheck size={13} /> Ça se lit à 10 ans comme à 40.
          </span>
        </div>
        <div className="hero-chest">
          <img src={chestSrc("Légendaire")} width={600} height={400} alt="Coffre fermé" />
        </div>
      </section>
      <Link to="/evenements" className="mode-b">
        <p className="eyebrow">Événements & Lots</p>
        <strong>Aucune campagne en cours</strong>
        <p>Les campagnes avec lots physiques apparaîtront ici.</p>
      </Link>
      <section className="expedition-progress" aria-label="Progression">
        <div>
          <p className="eyebrow">Ta partie</p>
          <strong>
            {found} / {editionTreasures.length} coffres
          </strong>
        </div>
        <div className="expedition-steps">
          <span>01 · Voir</span>
          <span>02 · Répondre</span>
          <span>03 · Garder</span>
        </div>
        <progress value={found} max={editionTreasures.length} />
      </section>
      <ol className="path-strip" aria-label="Grandes villes">
        {editionTreasures
          .filter((treasure) => treasure.region !== "Autour de Bordeaux")
          .map((treasure, index) => {
            const done = opened.includes(treasure.id);
            const currentStop = current === treasure.id;
            return (
              <li key={treasure.id}>
                <Link to="/treasure/$id" params={{ id: treasure.id }} className={done ? "is-done" : currentStop ? "is-now" : ""}>
                  <span>{index + 1}</span>
                  {treasure.city}
                </Link>
              </li>
            );
          })}
      </ol>
      <ol className="path-strip" aria-label="Autour de Bordeaux">
        {editionTreasures
          .filter((treasure) => treasure.region === "Autour de Bordeaux")
          .map((treasure) => {
            const done = opened.includes(treasure.id);
            return (
              <li key={treasure.id}>
                <Link to="/treasure/$id" params={{ id: treasure.id }} className={done ? "is-done" : ""}>
                  {treasure.city}
                </Link>
              </li>
            );
          })}
      </ol>
      <section className="explore-section">
        <div className="section-title">
          <div>
            <p className="eyebrow">Autour, ça compte aussi</p>
            <h2>
              Bordeaux, puis la rive droite et les villages <span>{editionTreasures.length}</span>
            </h2>
          </div>
          <Link to="/map" className="text-link">
            Voir la carte <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="treasure-grid">
          {editionTreasures.map((treasure) => (
            <TreasureCard key={treasure.id} treasure={treasure} />
          ))}
        </div>
      </section>
      <p className="demo-notice">Pas de lot sur place pour l’instant. Les infos, elles, sont vraies.</p>
    </EditionShell>
  );
}
