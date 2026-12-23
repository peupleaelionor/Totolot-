import { useEffect, useState } from "react";
import { cta } from "@/components/site/shell";
import type { Locale } from "@/lib/i18n/dictionaries";
import { quizCopy } from "@/lib/quiz/copy";
import { drawQuestions, dailyQuestions } from "@/lib/quiz/engine";
import { PublishBox } from "@/components/site/publish";
import type { Category, QuizQuestion } from "@/lib/quiz/generate";
import { readProfile, writeProfile } from "@/lib/quiz/profile";
import { answerPoints, leagueName } from "@/lib/quiz/score";

const ROUND = 7;
const SECONDS = 8;

type Mode = "solo" | "battle";

export function Match({
  locale,
  mode,
  category,
  daily = false,
  onExit,
}: {
  locale: Locale;
  mode: Mode;
  category?: Category;
  daily?: boolean;
  onExit: () => void;
}) {
  const text = quizCopy[locale];
  const [deck, setDeck] = useState<QuizQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [points, setPoints] = useState(0);
  const [combo, setCombo] = useState(0);
  const [lastPoints, setLastPoints] = useState(0);
  const [rivalScore, setRivalScore] = useState(0);
  const [left, setLeft] = useState(SECONDS);
  const [rivalHit, setRivalHit] = useState<boolean | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDeck(daily ? dailyQuestions(locale, ROUND) : drawQuestions(locale, ROUND, category));
  }, [locale, category, daily]);

  useEffect(() => {
    if (!done) return;
    const unlocked = mode === "solo" && score >= 5;
    const won = mode === "battle" && score > rivalScore;
    if (!unlocked && !won) return;
    import("canvas-confetti")
      .then((mod) => {
        mod.default({ particleCount: 90, spread: 68, origin: { y: 0.72 }, colors: ["#FDC71C", "#7B0E14", "#ffffff"] });
      })
      .catch(() => undefined);
  }, [done, mode, score, rivalScore]);

  useEffect(() => {
    if (done || deck.length === 0) return;
    setRivalHit(null);
    const rivalWill = Math.random() < 0.62;
    const rivalAt = 1500 + Math.floor(Math.random() * 4500);
    const rivalTimer = window.setTimeout(() => {
      setRivalHit(rivalWill);
      if (rivalWill) setRivalScore((value) => value + 1);
    }, rivalAt);
    return () => window.clearTimeout(rivalTimer);
  }, [deck, index, done]);

  useEffect(() => {
    if (done || deck.length === 0 || picked !== null) return;
    setLeft(SECONDS);
    const tick = window.setInterval(() => {
      setLeft((value) => (value <= 1 ? 0 : value - 1));
    }, 1000);
    const expire = window.setTimeout(() => {
      setPicked((current) => (current === null ? -1 : current));
    }, SECONDS * 1000);
    return () => {
      window.clearInterval(tick);
      window.clearTimeout(expire);
    };
  }, [deck, index, done, picked]);

  const question = deck[index];

  function choose(choice: number) {
    if (picked !== null || !question) return;
    setPicked(choice);
    if (choice === question.answer) {
      const gained = answerPoints(question.difficulty, left, combo + 1);
      setCombo((value) => value + 1);
      setLastPoints(gained);
      setPoints((value) => value + gained);
      setScore((value) => value + 1);
      return;
    }
    setCombo(0);
    setLastPoints(0);
  }

  function finish(finalScore: number, finalRival: number, finalPoints: number) {
    const profile = readProfile();
    const key = category ?? "monde";
    const won = mode === "battle" && finalScore > finalRival;
    writeProfile({
      ...profile,
      xp: profile.xp + finalPoints,
      battles: mode === "battle" ? profile.battles + 1 : profile.battles,
      battleWins: mode === "battle" ? profile.battleWins + (won ? 1 : 0) : profile.battleWins,
      crowns:
        mode === "battle"
          ? { ...profile.crowns, [key]: (profile.crowns[key] ?? 0) + (won ? 1 : 0) }
          : profile.crowns,
    });
    if (mode === "solo" && finalScore >= 5) {
      localStorage.setItem("totolot-score", JSON.stringify({ score: finalScore, total: ROUND, at: Date.now() }));
    }
    setDone(true);
  }

  function next() {
    if (!question) return;
    if (picked !== question.answer) setCombo(0);
    const upcoming = index + 1;
    const rivalNow = rivalScore;
    if (upcoming >= deck.length) {
      finish(score, rivalNow, points);
      return;
    }
    setPicked(null);
    setIndex(upcoming);
  }

  if (!question && !done) {
    return <p className="mt-8 text-lg">{text.pool}…</p>;
  }

  if (done) {
    const wonBattle = score > rivalScore;
    const unlocked = mode === "solo" && score >= 5;
    const theme = daily ? "jour" : (category ?? "mix");
    return (
      <div className="pop-in mt-8 rounded-xl bg-night p-6 text-white">
        <p className="text-sm">{text.result}</p>
        <p className="font-display text-6xl tabular-nums">
          {score}/{ROUND}
        </p>
        <p className="mt-2 tabular-nums">
          {points} · {leagueName(readProfile().xp, locale)}
        </p>
        {mode === "battle" ? (
          <p className="mt-2">
            {text.rival} {rivalScore}
          </p>
        ) : null}
        <p className={"mt-4 rounded-xl px-4 py-3 text-base font-semibold " + (unlocked || wonBattle ? "bg-gold text-night" : "bg-red text-white")}>
          {mode === "battle" ? (wonBattle ? text.win : text.loss) : unlocked ? text.unlocked : text.locked}
        </p>
        <PublishBox
          locale={locale}
          kind={daily ? "jour" : mode === "battle" ? "battle" : "manche"}
          score={score}
          total={ROUND}
          theme={theme}
        />
        <div className="mt-6">
          <button type="button" className={cta("blue")} onClick={onExit}>
            {text.again}
          </button>
        </div>
      </div>
    );
  }

  const showWhy = picked !== null;
  const correct = picked === question.answer;

  return (
    <div className="mt-8">
      <div className="flex items-center justify-between text-sm tabular-nums">
        <span>
          {text.question} {index + 1}/{ROUND}
        </span>
        <span>{left}s</span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-white outline outline-1 outline-night">
        <div className="h-full bg-red" style={{ width: `${(left / SECONDS) * 100}%` }} />
      </div>
      {mode === "battle" ? (
        <p className="mt-3 text-sm">
          {text.you} {score} · {text.rival} {rivalScore}
          {rivalHit === true ? " · ✓" : ""}
        </p>
      ) : null}
      <h2 className="mt-6 font-display text-3xl">{question.prompt}</h2>
      <div className="mt-5 grid gap-3">
        {question.choices.map((choice, choiceIndex) => {
          const isCorrect = choiceIndex === question.answer;
          const selected = choiceIndex === picked;
          const show = picked !== null && (isCorrect || selected);
          return (
            <button
              key={choice}
              type="button"
              disabled={picked !== null}
              onClick={() => choose(choiceIndex)}
              className={
                show && isCorrect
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
      {showWhy ? (
        <div className="mt-5">
          <p className="font-semibold">
            {picked === -1 ? text.timeout : correct ? text.yes : text.no}
            {lastPoints > 0 ? <span className="ml-2 tabular-nums text-red">+{lastPoints}</span> : null}
          </p>
          {question.why ? <p className="mt-1">{question.why}</p> : null}
          <button type="button" className={cta("red") + " mt-5"} onClick={next}>
            {text.next}
          </button>
        </div>
      ) : null}
    </div>
  );
}
