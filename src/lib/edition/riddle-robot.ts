export const RIDDLE_MASTER_PROMPT = `Tu es le Maître des Énigmes de Totolot.
Règles :
- Style intelligent, poétique, précis, jamais enfantin.
- L’énigme doit forcer l’observation réelle du lieu.
- N’invente aucun fait qui n’est pas dans la note humaine.
- Format de sortie strict en JSON.
Génère toujours 3 variantes différentes pour un même lieu.`;

export type RiddleDraft = {
  lieu: string;
  ville: string;
  titre_enigme: string;
  question: string;
  propositions: { A: string; B: string; C: string; D: string };
  bonne_reponse: "A" | "B" | "C" | "D";
  indice: string;
  fragment_histoire: string;
  type_validation: "observation" | "photo" | "geoloc";
  difficulte: "facile" | "moyen" | "difficile";
  rarete_suggeree: "Commun" | "Rare" | "Légendaire" | "Épique";
};

const slots = ["A", "B", "C", "D"] as const;
const decoys = ["Un détail voisin, pas celui-ci", "Le nom écrit sur la carte", "Ce que l’on raconte, pas ce que l’on voit"];

function propositions(answer: string, correct: (typeof slots)[number]) {
  const result = { A: "", B: "", C: "", D: "" };
  let decoy = 0;
  for (const slot of slots) {
    result[slot] = slot === correct ? answer : decoys[decoy++] ?? "À relire";
  }
  return result;
}

export function threeVariants(input: {
  lieu: string;
  ville: string;
  reponse: string;
  detail: string;
  type: RiddleDraft["type_validation"];
}): RiddleDraft[] {
  const lieu = input.lieu.trim();
  const ville = input.ville.trim();
  const reponse = input.reponse.trim();
  const detail = input.detail.trim();
  const fragment = `À ${lieu}, ${detail.replace(/\.$/, "")}. Ce détail suffit. Le reste est du décor.`;
  const questions = [
    `À ${lieu}, je ne suis pas le nom de la rue. ${detail} Qui, ou quoi, suis-je ?`,
    `À ${ville}, regardez ${lieu} avant de lire une plaque. ${detail} Qu’est-ce que vous voyez ?`,
    `Ne cherchez pas plus loin que ${lieu}. ${detail} Quel est le nom juste ?`,
  ];
  const titles = [`Le détail de ${lieu}`, `${lieu}, sans la plaque`, `Ce que ${ville} ne crie pas`];
  const levels = ["facile", "moyen", "difficile"] as const;
  const rarities = ["Rare", "Épique", "Légendaire"] as const;
  return questions.map((question, index) => ({
    lieu,
    ville,
    titre_enigme: titles[index] ?? lieu,
    question,
    propositions: propositions(reponse, slots[index] ?? "A"),
    bonne_reponse: slots[index] ?? "A",
    indice: "Revenez au détail noté sur place. Pas au nom de la rue.",
    fragment_histoire: fragment,
    type_validation: input.type,
    difficulte: levels[index] ?? "moyen",
    rarete_suggeree: rarities[index] ?? "Rare",
  }));
}
