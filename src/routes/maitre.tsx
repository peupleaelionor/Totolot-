import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { EditionShell } from "@/components/edition/shell";
import { threeVariants, type RiddleDraft } from "@/lib/edition/riddle-robot";

export const Route = createFileRoute("/maitre")({
  head: () => ({
    meta: [{ title: "Totolot — Maître des énigmes" }, { name: "description", content: "Trois variantes. Un humain valide." }],
  }),
  component: MasterPage,
});

const BANK = "totolot-riddles";

function MasterPage() {
  const [lieu, setLieu] = useState("");
  const [ville, setVille] = useState("");
  const [reponse, setReponse] = useState("");
  const [detail, setDetail] = useState("");
  const [type, setType] = useState<RiddleDraft["type_validation"]>("observation");
  const [drafts, setDrafts] = useState<RiddleDraft[]>([]);
  const [kept, setKept] = useState("");

  function propose(event: FormEvent) {
    event.preventDefault();
    setKept("");
    setDrafts(threeVariants({ lieu, ville, reponse, detail, type }));
  }

  function keep(draft: RiddleDraft) {
    const previous = JSON.parse(localStorage.getItem(BANK) || "[]") as RiddleDraft[];
    localStorage.setItem(BANK, JSON.stringify([draft, ...previous].slice(0, 40)));
    setKept(draft.titre_enigme);
  }

  return (
    <EditionShell>
      <div className="page-heading">
        <p className="eyebrow">Atelier</p>
        <h1>Maître des énigmes</h1>
        <p>Trois façons de poser le même détail. Rien n’est inventé au-delà de votre note. Les mauvaises réponses sont à relire.</p>
      </div>
      <form className="riddle-form" onSubmit={propose}>
        <label>
          Lieu
          <input value={lieu} onChange={(event) => setLieu(event.target.value)} required />
        </label>
        <label>
          Ville
          <input value={ville} onChange={(event) => setVille(event.target.value)} required />
        </label>
        <label>
          La bonne réponse
          <input value={reponse} onChange={(event) => setReponse(event.target.value)} required />
        </label>
        <label>
          Le détail vu sur place
          <textarea value={detail} onChange={(event) => setDetail(event.target.value)} required rows={3} />
        </label>
        <label>
          Validation
          <select value={type} onChange={(event) => setType(event.target.value as RiddleDraft["type_validation"])}>
            <option value="observation">Observation</option>
            <option value="geoloc">Lieu</option>
            <option value="photo">Photo</option>
          </select>
        </label>
        <button className="gold-button" type="submit">
          Proposer trois variantes
        </button>
      </form>
      {kept ? <p className="quiz-hint">Validée : {kept}. Elle reste sur cet appareil.</p> : null}
      <div className="riddle-drafts">
        {drafts.map((draft) => (
          <article key={draft.titre_enigme} className="question-card">
            <p className="eyebrow">
              {draft.difficulte} · {draft.rarete_suggeree}
            </p>
            <h2>{draft.titre_enigme}</h2>
            <p>{draft.question}</p>
            <pre>{JSON.stringify(draft, null, 2)}</pre>
            <button type="button" className="text-link" onClick={() => keep(draft)}>
              Je valide celle-ci
            </button>
          </article>
        ))}
      </div>
    </EditionShell>
  );
}
