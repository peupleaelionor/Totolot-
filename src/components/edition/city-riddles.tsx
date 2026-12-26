import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { answerEdition } from "@/lib/edition.functions";
import { riddlesFor } from "@/lib/edition/riddles";
import { choiceMatches } from "@/lib/edition/seal";

const key = "totolot-extra-riddles";

function readSolved() {
  if (typeof window === "undefined") return [];
  try {
    const raw = JSON.parse(localStorage.getItem(key) || "[]") as unknown;
    return Array.isArray(raw) ? raw.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

export function CityRiddles({ cityId }: { cityId: string }) {
  const list = riddlesFor(cityId);
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [note, setNote] = useState("");
  const [pending, setPending] = useState(false);
  const [solved, setSolved] = useState<string[]>([]);
  const riddle = list[index];

  useEffect(() => {
    setSolved(readSolved());
  }, []);

  if (!riddle) return null;
  const done = solved.includes(riddle.id);

  async function validate() {
    if (choice === null || pending || done) return;
    setPending(true);
    setNote("");
    try {
      let correct = false;
      try {
        if (navigator.onLine) correct = (await answerEdition({ data: { id: riddle.id, choice } })).correct;
        else correct = await choiceMatches(riddle.id, choice);
      } catch {
        correct = await choiceMatches(riddle.id, choice);
      }
      if (!correct) {
        setNote("Ce n’est pas la bonne réponse.");
        return;
      }
      const next = [...new Set([...readSolved(), riddle.id])];
      localStorage.setItem(key, JSON.stringify(next));
      setSolved(next);
      setNote(riddle.fact);
    } catch {
      setNote("La validation est indisponible. Réessayez.");
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="fact-deck">
      <button type="button" className="text-link" onClick={() => setOpen((value) => !value)}>
        {open ? "Fermer" : `${list.length} autres questions · ${solved.filter((id) => list.some((item) => item.id === id)).length} justes`}
      </button>
      {open ? (
        <div className="question-card">
          <p className="eyebrow">
            {riddle.place} · {index + 1}/{list.length}
          </p>
          <h2>{riddle.question}</h2>
          <div className="answer-list">
            {riddle.options.map((option, optionIndex) => (
              <button
                key={option}
                type="button"
                className={`answer-option ${choice === optionIndex ? "selected" : ""}`}
                onClick={() => {
                  setChoice(optionIndex);
                  setNote("");
                }}
              >
                <span>{"ABCD"[optionIndex]}</span>
                {option}
                <span className="answer-circle">{choice === optionIndex ? <Check size={12} /> : null}</span>
              </button>
            ))}
          </div>
          {done ? <p>{riddle.fact}</p> : <p className="quiz-hint">{riddle.hint}</p>}
          <button type="button" className="gold-button" disabled={choice === null || pending || done} onClick={() => void validate()}>
            {done ? "Déjà juste" : pending ? "Vérification…" : "Valider"}
          </button>
          <button
            type="button"
            className="text-link"
            onClick={() => {
              setIndex((value) => (value + 1) % list.length);
              setChoice(null);
              setNote("");
            }}
          >
            Question suivante
          </button>
          {note ? <p className="answer-feedback">{note}</p> : null}
        </div>
      ) : null}
    </section>
  );
}
