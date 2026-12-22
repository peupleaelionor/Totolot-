import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { cta, SiteShell } from "@/components/site/shell";
import { useI18n } from "@/lib/i18n/locale";

export const Route = createFileRoute("/jouer")({
  head: () => ({
    meta: [
      { title: "Totolot — 10 questions" },
      {
        name: "description",
        content: "Dix questions. Le lot se débloque.",
      },
    ],
  }),
  component: PlayPage,
});

function PlayPage() {
  const { t, formatDay } = useI18n();
  const [started, setStarted] = useState(false);
  const [deck, setDeck] = useState(t.questions);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const questions = deck;
  const done = started && index >= questions.length;
  const question = questions[index];

  function mix(source: typeof t.questions) {
    return source.map((item) => {
      const order = item.choices.map((_, choice) => choice);
      for (let cursor = order.length - 1; cursor > 0; cursor -= 1) {
        const swap = Math.floor(Math.random() * (cursor + 1));
        const hold = order[cursor];
        order[cursor] = order[swap];
        order[swap] = hold;
      }
      return {
        prompt: item.prompt,
        why: item.why,
        choices: order.map((choice) => item.choices[choice]),
        answer: order.indexOf(item.answer),
      };
    });
  }

  function begin() {
    setDeck(mix(t.questions));
    setStarted(true);
    setIndex(0);
    setPicked(null);
    setScore(0);
  }

  function choose(choice: number) {
    if (picked !== null || !question) return;
    setPicked(choice);
    if (choice === question.answer) setScore((value) => value + 1);
  }

  function next() {
    const upcoming = index + 1;
    if (upcoming >= questions.length) {
      const payload = { score, total: questions.length, at: Date.now() };
      localStorage.setItem("totolot-score", JSON.stringify(payload));
    }
    setPicked(null);
    setIndex(upcoming);
  }

  function replay() {
    begin();
  }

  const tone = score >= 8 ? t.play.high : score >= 5 ? t.play.mid : t.play.low;

  return (
    <SiteShell>
      <div className="mx-auto w-full max-w-xl px-5 py-12 md:py-16">
        <p className="text-sm font-semibold text-blue">{t.play.kicker}</p>
        <h1 className="mt-2 font-display text-5xl">{t.play.title}</h1>
        <p className="mt-3 text-lg">{t.play.lead}</p>

        {!started ? (
          <button type="button" className={cta("red") + " mt-8"} onClick={begin}>
            {t.play.start}
          </button>
        ) : null}

        {started && !done && question ? (
          <div key={index} className="pop-in mt-8">
            <p className="text-sm tabular-nums">
              {t.play.question} {index + 1} / {questions.length}
            </p>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-white outline outline-1 outline-night">
              <div className="h-full bg-blue" style={{ width: `${(index / questions.length) * 100}%` }} />
            </div>
            <h2 className="mt-6 font-display text-3xl">{question.prompt}</h2>
            <div className="mt-5 grid gap-3" role="group">
              {question.choices.map((choice, choiceIndex) => {
                const correct = choiceIndex === question.answer;
                const selected = choiceIndex === picked;
                const show = picked !== null && (correct || selected);
                return (
                  <button
                    key={choice}
                    type="button"
                    disabled={picked !== null}
                    onClick={() => choose(choiceIndex)}
                    className={
                      show && correct
                        ? "min-h-11 rounded-xl bg-gold px-4 py-3 text-left text-base font-semibold text-night"
                        : show && selected
                          ? "min-h-11 rounded-xl border-2 border-red bg-white px-4 py-3 text-left text-base text-night"
                          : "min-h-11 rounded-xl border border-night bg-white px-4 py-3 text-left text-base text-night"
                    }
                  >
                    {choice}
                  </button>
                );
              })}
            </div>
            {picked !== null ? (
              <div className="mt-5">
                <p className="font-semibold">{picked === question.answer ? t.play.yes : t.play.no}</p>
                <p className="mt-1">{question.why}</p>
                <button type="button" className={cta("red") + " mt-5"} onClick={next}>
                  {index + 1 === questions.length ? t.play.see : t.play.next}
                </button>
              </div>
            ) : null}
          </div>
        ) : null}

        {done ? (
          <div className="pop-in mt-8 rounded-xl bg-night p-6 text-white">
            <p className="text-sm">{t.play.score}</p>
            <p className="font-display text-6xl tabular-nums">
              {score}/{questions.length}
            </p>
            <p className="mt-2 text-sm">{formatDay(new Date())}</p>
            <p className={"mt-4 rounded-xl px-4 py-3 text-base font-semibold " + (score >= 8 ? "bg-gold text-night" : "bg-red text-white")}>
              {tone}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button type="button" className={cta("red")} onClick={replay}>
                {t.play.again}
              </button>
              <Link to="/joueurs" className={cta("light")}>
                {t.wallet.title}
              </Link>
              <Link to="/evenements" className={cta("light")}>
                {t.play.more}
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </SiteShell>
  );
}
