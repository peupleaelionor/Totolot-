import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Lightbulb, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { distanceMeters, stepsFor, type AdventureStep } from "@/lib/edition/adventure";
import { chestFilmSrc, chestSrc, letters, openChestSrc } from "@/lib/edition/art";
import type { EditionTreasure } from "@/lib/edition/catalog";
import { writeChronicle } from "@/lib/edition/chronicle";
import { choiceMatches } from "@/lib/edition/seal";
import { answerEdition } from "@/lib/edition.functions";
import { keepFragment, keepJournal, openChest, readAdventure, readEdition, type AdventureSave } from "@/lib/edition/progress";

export function AdventurePlay({ treasure }: { treasure: EditionTreasure }) {
  const steps = stepsFor(treasure);
  const [save, setSave] = useState<AdventureSave>({ step: 0, fragments: [] });
  const [opened, setOpened] = useState(false);
  const [choice, setChoice] = useState<number | null>(null);
  const [hint, setHint] = useState(false);
  const [note, setNote] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    setSave(readAdventure(treasure.id));
    setOpened(readEdition().ids.includes(treasure.id));
    setChoice(null);
    setHint(false);
    setNote("");
  }, [treasure.id]);

  const step = steps[save.step];
  const lastFragment = save.fragments[save.fragments.length - 1]?.text;

  function stored(next: AdventureSave) {
    setSave(next);
  }

  async function answer(current: Extract<AdventureStep, { kind: "observe" }>) {
    if (choice === null || pending) return;
    setPending(true);
    setNote("");
    try {
      let correct = false;
      try {
        if (navigator.onLine) correct = (await answerEdition({ data: { id: treasure.id, choice } })).correct;
        else correct = await choiceMatches(treasure.id, choice);
      } catch {
        correct = await choiceMatches(treasure.id, choice);
      }
      if (!correct) {
        setNote("Ce n’est pas la bonne réponse.");
        return;
      }
      stored(keepFragment(treasure.id, current.fragment));
      setChoice(null);
    } catch {
      setNote("La validation est indisponible. Réessayez.");
    } finally {
      setPending(false);
    }
  }

  function approach(current: Extract<AdventureStep, { kind: "place" }>) {
    if (!navigator.geolocation) {
      setNote("Cet appareil ne donne pas sa position. Le récit reste dans le journal.");
      return;
    }
    setPending(true);
    setNote("");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const meters = distanceMeters(
          { latitude: position.coords.latitude, longitude: position.coords.longitude },
          current,
        );
        if (meters <= current.radiusM) stored(keepFragment(treasure.id, current.fragment));
        else setNote(`Encore ${meters < 1000 ? Math.round(meters) + " m" : (meters / 1000).toFixed(1) + " km"}. Le coffre ne s’ouvre pas à distance.`);
        setPending(false);
      },
      () => {
        setNote("Sans la position, cette étape attend. Le fragment déjà gagné reste à vous.");
        setPending(false);
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 15000 },
    );
  }

  async function trace(file: File, fragment: string) {
    setPending(true);
    try {
      const photo = await shrink(file);
      stored(keepFragment(treasure.id, fragment, { photo }));
    } catch {
      stored(keepFragment(treasure.id, fragment));
    } finally {
      setPending(false);
    }
  }

  if (opened || save.rank || !step) {
    return (
      <section className="success-panel">
        <video className="chest-film" src={chestFilmSrc} poster={openChestSrc} autoPlay muted playsInline />
        <p className="eyebrow">Coffre ouvert</p>
        <h1>{save.rank ?? treasure.title}</h1>
        <p className="success-city">{treasure.city}</p>
        <div className="discovery-story">
          <p className="eyebrow">{save.journal?.titre ?? treasure.place}</p>
          <p>{save.journal?.corps ?? lastFragment ?? treasure.story}</p>
          {save.journal ? <p className="eyebrow">{save.journal.citationFinale}</p> : null}
        </div>
        {letters[treasure.id] ? (
          <div className="discovery-story">
            <p>{letters[treasure.id].body}</p>
            <p className="eyebrow">{letters[treasure.id].sign}</p>
          </div>
        ) : null}
        <Link to="/journal" className="gold-button">
          Lire le journal <ArrowRight size={16} />
        </Link>
      </section>
    );
  }

  return (
    <div className="detail-content">
      <p className="eyebrow">
        Étape {save.step + 1} / {steps.length}
      </p>
      <h1>{treasure.title}</h1>
      {step.kind === "observe" ? (
        <>
          <div className="question-card">
            <h2>{step.prompt}</h2>
            <p className="riddle-place">
              <MapPin size={12} /> {treasure.place}
            </p>
          </div>
          <div className="answer-list">
            {step.options.map((option, index) => (
              <button
                key={option}
                type="button"
                className={`answer-option ${choice === index ? "selected" : ""}`}
                onClick={() => {
                  setChoice(index);
                  setNote("");
                }}
              >
                <span>{"ABCD"[index]}</span>
                {option}
                <span className="answer-circle">{choice === index ? <Check size={12} /> : null}</span>
              </button>
            ))}
          </div>
          <button type="button" className="gold-button unlock-button" disabled={choice === null || pending} onClick={() => answer(step)}>
            {pending ? "Vérification…" : "Garder le fragment"} <ArrowRight size={16} />
          </button>
          <div className="riddle-hint">
            <button type="button" className="text-link" onClick={() => setHint((value) => !value)}>
              <Lightbulb size={14} /> {hint ? "Masquer l’indice" : "Un indice"}
            </button>
            {hint ? <p>{step.hint}</p> : null}
          </div>
        </>
      ) : null}
      {step.kind === "place" ? (
        <>
          <div className="question-card">
            <h2>{step.prompt}</h2>
          </div>
          <button type="button" className="gold-button unlock-button" disabled={pending} onClick={() => approach(step)}>
            {pending ? "Lecture du lieu…" : "Je suis au monument"} <ArrowRight size={16} />
          </button>
        </>
      ) : null}
      {step.kind === "trace" ? (
        <>
          <div className="question-card">
            <h2>{step.prompt}</h2>
          </div>
          <label className="gold-button unlock-button">
            {pending ? "Enregistrement…" : "Prendre la photo"}
            <input
              type="file"
              accept="image/*"
              capture="environment"
              hidden
              disabled={pending}
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) void trace(file, step.fragment);
              }}
            />
          </label>
        </>
      ) : null}
      {step.kind === "chest" ? (
        <>
          <img className="success-chest chest-bloom" src={chestSrc(treasure.rarity)} alt="" width={320} height={240} />
          <div className="question-card">
            <h2>Le coffre peut s’ouvrir.</h2>
          </div>
          <button
            type="button"
            className="gold-button unlock-button"
            onClick={() => {
              const started = readAdventure(treasure.id).fragments[0]?.at;
              openChest(treasure.id, step.rank, step.finale);
              const saved = readAdventure(treasure.id);
              keepJournal(
                treasure.id,
                writeChronicle({
                  aventureId: treasure.id,
                  city: treasure.city,
                  place: treasure.place,
                  fragments: saved.fragments.map((fragment) => fragment.text),
                  rank: step.rank,
                  photo: saved.photo,
                  startedAt: started,
                }),
              );
              setOpened(true);
              setSave(readAdventure(treasure.id));
            }}
          >
            Ouvrir le coffre <ArrowRight size={16} />
          </button>
        </>
      ) : null}
      {note ? (
        <p className="answer-feedback" role="status">
          {note}
        </p>
      ) : null}
      {save.fragments.length > 0 ? <p className="quiz-hint">Un fragment est déjà dans le journal. Vous pouvez partir et revenir.</p> : null}
    </div>
  );
}

export function AdventureFrame({ treasure, children }: { treasure: EditionTreasure; children: React.ReactNode }) {
  return (
    <div className="detail-page">
      <Link to="/" className="back-link">
        <ArrowLeft size={16} /> Retour
      </Link>
      {children}
      <p className="demo-notice">{treasure.city}</p>
    </div>
  );
}

async function shrink(file: File) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 640 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const context = canvas.getContext("2d");
  if (!context) return "";
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.62);
}
