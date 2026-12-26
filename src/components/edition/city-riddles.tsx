import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { answerEdition } from "@/lib/edition.functions";
import { CHEST_AT, correctInCity, readSolved, riddlesFor } from "@/lib/edition/riddles";
import { choiceMatches } from "@/lib/edition/seal";

const key = "totolot-extra-riddles";

export function CityRiddles({ cityId }: { cityId: string }) {
  const list = riddlesFor(cityId);
  const [cursor, setCursor] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [note, setNote] = useState("");
  const [pending, setPending] = useState(false);
  const [solved, setSolved] = useState<string[]>([]);

  useEffect(() => {
    const known = readSolved();
    const items = riddlesFor(cityId);
    setSolved(known);
    const firstOpen = items.findIndex((riddle) => !known.includes(riddle.id));
    setCursor(firstOpen === -1 ? 0 : firstOpen);
  }, [cityId]);

  const riddle = list[cursor];
  if (!riddle) return null;
  const done = solved.includes(riddle.id);
  const score = list.filter((item) => solved.includes(item.id)).length;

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
        setNote("Ce n’est pas ça.");
        return;
      }
      const next = [...new Set([...readSolved(), riddle.id])];
      localStorage.setItem(key, JSON.stringify(next));
      setSolved(next);
      setNote(riddle.fact);
      window.dispatchEvent(new Event("totolot-edition"));
    } catch {
      setNote("La validation est indisponible. Réessayez.");
    } finally {
      setPending(false);
    }
  }

  function goNext() {
    const known = new Set(readSolved());
    const upcoming = list.findIndex((item, index) => index > cursor && !known.has(item.id));
    setCursor(upcoming === -1 ? (cursor + 1) % list.length : upcoming);
    setChoice(null);
    setNote("");
  }

  return (
    <section className="question-card">
      <p className="eyebrow">
        {score}/{CHEST_AT} pour le coffre · {score}/{list.length} justes
      </p>
      <h2>{riddle.question}</h2>
      <p className="riddle-place">{riddle.place}</p>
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
      {done ? <p>{riddle.fact}</p> : null}
      <button type="button" className="gold-button unlock-button" disabled={choice === null || pending || done} onClick={() => void validate()}>
        {done ? "Déjà juste" : pending ? "Vérification…" : "Valider"}
      </button>
      <button type="button" className="text-link" onClick={goNext}>
        {done ? "Question suivante" : "Passer"}
      </button>
      {note ? <p className="answer-feedback">{note}</p> : null}
      <p className="quiz-hint">{score < CHEST_AT ? `Le coffre reste fermé. Encore ${CHEST_AT - score}.` : "Le coffre peut s’ouvrir."}</p>
    </section>
  );
}
