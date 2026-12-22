import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { cta, SiteShell } from "@/components/site/shell";
import { questions, type Choice } from "@/lib/simulation";

export const Route = createFileRoute("/jouer")({
  head: () => ({
    meta: [
      { title: "10 questions — Totolot" },
      {
        name: "description",
        content: "Simulation d’un événement Totolot à Bordeaux : 10 questions simples, puis le lot.",
      },
    ],
  }),
  component: PlayPage,
});

function PlayPage() {
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<Choice | null>(null);
  const [score, setScore] = useState(0);

  const done = started && index >= questions.length;
  const question = questions[index];
  const locked = picked !== null;

  function choose(choice: Choice) {
    if (locked || !question) return;
    setPicked(choice);
    if (choice === question.answer) setScore((s) => s + 1);
  }

  function next() {
    setPicked(null);
    setIndex((i) => i + 1);
  }

  function replay() {
    setStarted(true);
    setIndex(0);
    setPicked(null);
    setScore(0);
  }

  return (
    <SiteShell>
      <div className="mx-auto w-full max-w-xl px-5 py-10 md:py-16">
        <p className="text-sm font-medium text-wine">Simulation · Bordeaux</p>
        <h1 className="mt-2 font-display text-4xl">Marché des Capucins</h1>
        <p className="mt-2 text-muted">10 questions. Une bonne réponse, un pas de plus vers le lot.</p>

        {!started ? (
          <button type="button" className={cta("wine") + " mt-8"} onClick={() => setStarted(true)}>
            C’est parti
          </button>
        ) : null}

        {started && !done && question ? (
          <div key={index} className="pop-in mt-8">
            <p className="text-sm tabular-nums text-muted">
              Question {index + 1} / {questions.length}
            </p>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-sand">
              <div
                className="h-full bg-wine transition-[width] duration-200 ease-out"
                style={{ width: `${(index / questions.length) * 100}%` }}
              />
            </div>
            <h2 className="mt-6 font-display text-3xl">{question.prompt}</h2>
            <div className="mt-5 grid gap-3" role="group" aria-label="Réponses">
              {question.choices.map((choice, i) => {
                const id = i as Choice;
                const correct = id === question.answer;
                const show = locked && (correct || id === picked);
                return (
                  <button
                    key={choice}
                    type="button"
                    disabled={locked}
                    onClick={() => choose(id)}
                    className={
                      "min-h-12 rounded-xl border px-4 text-left text-base transition-colors duration-150 " +
                      (show && correct
                        ? "border-navy bg-navy text-cream"
                        : show
                          ? "border-line bg-sand text-muted"
                          : "border-line bg-cream hover:border-ink")
                    }
                  >
                    {choice}
                  </button>
                );
              })}
            </div>
            {locked ? (
              <div className="pop-in mt-5">
                <p className="text-pretty text-muted" role="status">
                  {picked === question.answer ? "Oui. " : "Pas celle-là. "}
                  {question.why}
                </p>
                <button type="button" className={cta("wine") + " mt-4"} onClick={next}>
                  {index + 1 === questions.length ? "Voir le lot" : "Question suivante"}
                </button>
              </div>
            ) : null}
          </div>
        ) : null}

        {done ? (
          <div className="pop-in mt-8 rounded-xl bg-wine p-6 text-cream">
            <p className="text-sm text-gold-soft">Ton score</p>
            <p className="mt-2 font-display text-6xl tabular-nums">
              {score}
              <span className="text-3xl">/{questions.length}</span>
            </p>
            <p className="mt-3 text-pretty">
              {score >= 8
                ? "Le lot est à toi. Au comptoir : un croissant, un café, ou le bon du marché."
                : score >= 5
                  ? "Bien joué. Le commerçant te glisse un indice et un petit lot."
                  : "On recommence. La chasse est faite pour s’amuser, pas pour stresser."}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button type="button" className={cta("light")} onClick={replay}>
                Rejouer
              </button>
              <Link to="/evenements" className={cta("light")}>
                D’autres événements
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </SiteShell>
  );
}
