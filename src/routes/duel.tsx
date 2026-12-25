import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { LangSwitch, useWorldLang } from "@/components/edition/langs";
import { EditionShell } from "@/components/edition/shell";
import { editionTreasures } from "@/lib/edition/catalog";
import { joinDuel, openDuel, readDuel } from "@/lib/edition/duel.functions";
import { keepTrace } from "@/lib/edition/progress";
import { worldCopy } from "@/lib/edition/world";

export const Route = createFileRoute("/duel")({
  head: () => ({
    meta: [{ title: "Totolot — Duel" }, { name: "description", content: "Deux regards. Le plus juste l’emporte. Les deux gardent le fragment." }],
  }),
  component: DuelPage,
});

type Score = { treasureId: string; hostCorrect: boolean; guestCorrect: boolean | null; fragment: string; code: string };

function DuelPage() {
  const language = useWorldLang();
  const text = worldCopy[language.lang];
  const [treasureId, setTreasureId] = useState(editionTreasures[0]?.id ?? "bordeaux");
  const [choice, setChoice] = useState<number | null>(null);
  const [code, setCode] = useState("");
  const [joinCode, setJoinCode] = useState("");
  const [score, setScore] = useState<Score | null>(null);
  const [note, setNote] = useState("");
  const [pending, setPending] = useState(false);
  const treasure = editionTreasures.find((item) => item.id === treasureId) ?? editionTreasures[0];

  async function create() {
    if (choice === null || !treasure || pending) return;
    setPending(true);
    setNote("");
    try {
      const opened = await openDuel({ data: { treasureId: treasure.id, choice } });
      keepTrace(treasure.id, opened.fragment);
      setCode(opened.code);
      setScore({ code: opened.code, treasureId: opened.treasureId, hostCorrect: opened.correct, guestCorrect: null, fragment: opened.fragment });
    } catch {
      setNote("Le duel n’a pas pu s’ouvrir.");
    } finally {
      setPending(false);
    }
  }

  async function join() {
    if (choice === null || pending) return;
    setPending(true);
    setNote("");
    try {
      const result = await joinDuel({ data: { code: joinCode.trim().toUpperCase(), choice } });
      if (!result.ok) {
        setNote(result.reason === "closed" ? "Ce code a déjà deux regards." : "Code introuvable.");
        return;
      }
      keepTrace(result.treasureId, result.fragment);
      setScore({ ...result, code: joinCode.trim().toUpperCase() });
    } catch {
      setNote("Le duel n’a pas pu être rejoint.");
    } finally {
      setPending(false);
    }
  }

  async function refresh() {
    if (!code) return;
    const result = await readDuel({ data: { code } });
    if (!result.ok) return;
    setScore({ ...result, code });
  }

  const verdict =
    score && score.guestCorrect !== null
      ? score.hostCorrect && score.guestCorrect
        ? text.draw
        : score.hostCorrect || score.guestCorrect
          ? text.sharper
          : text.none
      : text.wait;

  return (
    <EditionShell>
      <div className="page-heading">
        <p className="eyebrow">{text.duel}</p>
        <h1>{text.duel}</h1>
        <p>{text.duelLead}</p>
      </div>
      <LangSwitch {...language} />
      <div className="lang-switch">
        {editionTreasures.map((item) => (
          <button key={item.id} type="button" className={item.id === treasure.id ? "is-on" : ""} onClick={() => setTreasureId(item.id)}>
            {item.city}
          </button>
        ))}
      </div>
      {treasure ? (
        <div className="question-card">
          <h2>{treasure.question}</h2>
          <div className="answer-list">
            {treasure.options.map((option, index) => (
              <button key={option} type="button" className={`answer-option ${choice === index ? "selected" : ""}`} onClick={() => setChoice(index)}>
                <span>{"ABCD"[index]}</span>
                {option}
              </button>
            ))}
          </div>
        </div>
      ) : null}
      <button type="button" className="gold-button" disabled={choice === null || pending} onClick={create}>
        {text.create}
      </button>
      <form
        className="riddle-form"
        onSubmit={(event) => {
          event.preventDefault();
          void join();
        }}
      >
        <label>
          {text.code}
          <input value={joinCode} onChange={(event) => setJoinCode(event.target.value.toUpperCase())} maxLength={6} placeholder="AB12CD" />
        </label>
        <button type="submit" className="text-link" disabled={choice === null || pending}>
          {text.join}
        </button>
      </form>
      {code ? (
        <div className="discovery-story">
          <p className="eyebrow">{text.code}</p>
          <h2>{code}</h2>
          <button type="button" className="text-link" onClick={() => void refresh()}>
            {text.wait}
          </button>
        </div>
      ) : null}
      {score ? (
        <div className="discovery-story">
          <p>{verdict}</p>
          <p className="eyebrow">{text.fragment}</p>
          <p>{score.fragment}</p>
          {score.guestCorrect !== null ? <p>{text.both}</p> : null}
        </div>
      ) : null}
      {note ? <p className="answer-feedback">{note}</p> : null}
    </EditionShell>
  );
}
