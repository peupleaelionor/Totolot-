import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { FirstDay } from "@/components/edition/first-day";
import { EditionShell } from "@/components/edition/shell";
import { chestSrc } from "@/lib/edition/art";
import { editionTreasures, type EditionTreasure } from "@/lib/edition/catalog";
import { stepsFor } from "@/lib/edition/adventure";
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
  const steps = stepsFor(treasure).length;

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
        <p className="region-name">{treasure.region}</p>
        <div className="card-bottom">
          <span>{steps} étapes</span>
          <span>{found ? "Dans la collection" : started ? "Récit commencé" : "À découvrir"}</span>
        </div>
      </div>
    </Link>
  );
}

export function Explore() {
  const [found, setFound] = useState(0);
  useEffect(() => {
    const sync = () => setFound(readEdition().ids.length);
    sync();
    window.addEventListener("totolot-edition", sync);
    return () => window.removeEventListener("totolot-edition", sync);
  }, []);

  return (
    <EditionShell>
      <FirstDay />
      <section className="intro-row">
        <div>
          <p className="eyebrow">Pour les âmes curieuses</p>
          <h1>
            Le monde est votre
            <br />
            <em>terrain d’aventure.</em>
          </h1>
          <p>Des lieux qui inspirent. Des énigmes qui captivent. Des trésors qui n’attendent que vous.</p>
        </div>
      </section>
      <section className="hero-feature">
        <div className="hero-copy">
          <span className="edition-pill">
            <span />
            L’édition France
          </span>
          <h2>
            Chaque lieu cache
            <br />
            une <em>histoire.</em>
          </h2>
          <p>Ouvrez les yeux. Suivez votre instinct. Votre prochain trésor est plus proche que vous ne le pensez.</p>
          <Link className="gold-button" to="/treasure/$id" params={{ id: "bordeaux" }}>
            Partir à l’aventure <ArrowRight size={16} />
          </Link>
          <span className="hero-hint">
            <ShieldCheck size={13} /> Une aventure, à votre rythme
          </span>
        </div>
        <div className="hero-chest">
          <img src={chestSrc("Légendaire")} width={600} height={400} alt="Coffre fermé" />
        </div>
      </section>
      <section className="expedition-progress" aria-label="Progression">
        <div>
          <p className="eyebrow">Votre expédition</p>
          <strong>
            {found} / {editionTreasures.length} trésors
          </strong>
        </div>
        <div className="expedition-steps">
          <span>01 · Explorer</span>
          <span>02 · Résoudre</span>
          <span>03 · Collectionner</span>
        </div>
        <progress value={found} max={editionTreasures.length} />
      </section>
      <section className="explore-section">
        <div className="section-title">
          <div>
            <p className="eyebrow">Votre prochaine découverte</p>
            <h2>
              Les trésors de France <span>{editionTreasures.length}</span>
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
      <p className="demo-notice">Édition découverte. Cinq énigmes, sans coffre sur place.</p>
    </EditionShell>
  );
}
