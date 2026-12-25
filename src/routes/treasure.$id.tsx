import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Lightbulb, MapPin } from "lucide-react";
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
    <p className="empty-state">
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
      <div className="detail-page">
        <Link to="/" className="back-link">
          <ArrowLeft size={16} /> Retour
        </Link>
        {done ? (
          <section className="success-panel">
            <img className="success-chest" src="/chest-closed.jpg" alt="" width={360} height={280} />
            <h1>Trésor découvert.</h1>
            <p className="success-city">
              {treasure.city} · {treasure.title}
            </p>
            <div className="discovery-story">
              <p className="eyebrow">{treasure.place}</p>
              <p>{treasure.story}</p>
            </div>
            <Link to="/treasures" className="gold-button">
              Voir la collection <ArrowRight size={16} />
            </Link>
          </section>
        ) : (
          <div className="detail-layout">
            <div className="detail-art">
              <img src="/chest-closed.jpg" alt="" width={500} height={320} />
              <span className="detail-location">
                <MapPin size={14} /> {treasure.city} · {treasure.region}
              </span>
            </div>
            <div className="detail-content">
              <p className="eyebrow">L’énigme</p>
              <h1>{treasure.title}</h1>
              <div className="question-card">
                <h2>{treasure.question}</h2>
                <p className="riddle-place">
                  <MapPin size={12} /> {treasure.place}
                </p>
              </div>
              <div className="answer-list">
                {treasure.options.map((option, index) => (
                  <button
                    key={option}
                    type="button"
                    className={`answer-option ${choice === index ? "selected" : ""}`}
                    onClick={() => {
                      setChoice(index);
                      setFeedback("");
                    }}
                  >
                    <span>{"ABCD"[index]}</span>
                    {option}
                    <span className="answer-circle">{choice === index ? <Check size={12} /> : null}</span>
                  </button>
                ))}
              </div>
              {feedback ? <p className="answer-feedback">{feedback}</p> : null}
              <button type="button" className="gold-button unlock-button" disabled={choice === null || pending} onClick={unlock}>
                {pending ? "Vérification…" : "Ouvrir le coffre"} <ArrowRight size={16} />
              </button>
              <div className="riddle-hint">
                <button type="button" className="text-link" onClick={() => setHint((value) => !value)}>
                  <Lightbulb size={14} /> {hint ? "Masquer l’indice" : "Un indice"}
                </button>
                {hint ? <p>{treasure.hint}</p> : null}
              </div>
            </div>
          </div>
        )}
      </div>
    </EditionShell>
  );
}
