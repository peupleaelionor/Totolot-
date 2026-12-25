import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { EditionShell } from "@/components/edition/shell";
import { editionTreasures } from "@/lib/edition/catalog";
import { answerEdition } from "@/lib/edition.functions";
import { readEdition, rememberEdition } from "@/lib/edition/progress";

export const Route = createFileRoute("/treasure/$id")({
  loader: ({ params }) => {
    const treasure = editionTreasures.find((item) => item.id === params.id);
    if (!treasure) throw notFound();
    return treasure;
  },
  head: () => ({
    meta: [{ title: "Totolot — Énigme" }, { name: "description", content: "Une énigme, un coffre." }],
  }),
  component: TreasurePage,
  notFoundComponent: () => (
    <p className="edition-empty">
      Trésor introuvable. <Link to="/">Retour</Link>
    </p>
  ),
});

function TreasurePage() {
  const treasure = Route.useLoaderData();
  const [choice, setChoice] = useState<number | null>(null);
  const [hint, setHint] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [done, setDone] = useState(false);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    setDone(readEdition().ids.includes(treasure.id));
  }, [treasure.id]);

  async function unlock() {
    if (choice === null || pending) return;
    setPending(true);
    setFeedback("");
    try {
      const result = await answerEdition({ data: { id: treasure.id, choice } });
      if (result.correct) {
        rememberEdition(treasure.id);
        setDone(true);
      } else {
        setFeedback("Ce n’est pas la bonne réponse.");
      }
    } catch {
      setFeedback("La validation est indisponible. Réessayez.");
    } finally {
      setPending(false);
    }
  }

  return (
    <EditionShell>
      <Link to="/" className="edition-back">
        Retour à l’exploration
      </Link>
      {done ? (
        <section className="edition-success">
          <p className="edition-eyebrow">Découvert</p>
          <h1>{treasure.city}</h1>
          <p>{treasure.story}</p>
          <p className="edition-souvenir">Souvenir de visite. Ce QR n’est pas un lot.</p>
          <Link to="/treasures" className="edition-gold">
            Voir la collection
          </Link>
        </section>
      ) : (
        <section>
          <p className="edition-eyebrow">{treasure.place}</p>
          <h1 className="edition-title">{treasure.title}</h1>
          <p className="edition-lead">{treasure.question}</p>
          <div className="edition-answers">
            {treasure.options.map((option, index) => (
              <button
                key={option}
                type="button"
                className={choice === index ? "is-on" : ""}
                onClick={() => {
                  setChoice(index);
                  setFeedback("");
                }}
              >
                <span>{"ABCD"[index]}</span>
                {option}
              </button>
            ))}
          </div>
          {feedback ? <p className="edition-feedback">{feedback}</p> : null}
          <button type="button" className="edition-gold" disabled={choice === null || pending} onClick={unlock}>
            {pending ? "Vérification…" : "Ouvrir le coffre"}
          </button>
          <button type="button" className="edition-hint" onClick={() => setHint((value) => !value)}>
            {hint ? treasure.hint : "Un indice"}
          </button>
        </section>
      )}
    </EditionShell>
  );
}
