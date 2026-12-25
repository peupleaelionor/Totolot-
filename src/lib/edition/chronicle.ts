export type JournalEntry = {
  id: string;
  aventureId: string;
  date: string;
  titre: string;
  corps: string;
  citationFinale: string;
  photos: string[];
  duree: string;
  nouveauTitre?: string;
};

const sense: Record<string, string> = {
  bordeaux: "L’air sentait la pierre mouillée, et le fleuve n’était pas loin.",
  paris: "Le vent venait des quais, plus clair que dans les rues.",
  lyon: "Les portes étaient fermées, et pourtant une cour restait possible.",
  marseille: "La lumière était blanche, même quand le ciel ne l’était pas.",
  strasbourg: "Le bois des façades était plus présent que la rue elle-même.",
};

function wordCount(text: string) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function writeChronicle(input: {
  aventureId: string;
  city: string;
  place: string;
  fragments: string[];
  rank?: string;
  photo?: string;
  startedAt?: string;
}): JournalEntry {
  const kept = input.fragments.filter(Boolean).slice(0, 4);
  const sentences = [
    `Je suis arrivé à ${input.place}, à ${input.city}, sans autre projet que de regarder.`,
    sense[input.aventureId] ?? "Je me suis arrêté avant de vouloir tout comprendre.",
    ...kept.map((fragment) => `J’ai retenu ceci : ${fragment.replace(/\.$/, "")}.`),
    input.rank
      ? `On m’a laissé un nom, ${input.rank}, que je n’ai pas demandé.`
      : "Le coffre n’est pas encore ouvert, et ce n’est pas grave.",
    "Je ne sais pas si je reviendrai demain. Je sais que le lieu a changé de taille.",
  ];
  let corps = sentences.join(" ");
  const extra = " Je suis resté encore un peu, sans rien ajouter, pour vérifier que je n’avais pas inventé le détail.";
  while (wordCount(corps) < 80) corps += extra;
  const words = corps.trim().split(/\s+/);
  if (words.length > 140) corps = `${words.slice(0, 140).join(" ")}.`;
  const minutes = input.startedAt ? Math.max(1, Math.round((Date.now() - Date.parse(input.startedAt)) / 60000)) : 12;
  return {
    id: `${input.aventureId}-${input.startedAt ?? "jour"}`,
    aventureId: input.aventureId,
    date: new Date().toISOString(),
    titre: `À ${input.place}`,
    corps,
    citationFinale: "Le lieu était plus précis que ce que j’en savais.",
    photos: input.photo ? [input.photo] : [],
    duree: `${minutes} min`,
    nouveauTitre: input.rank,
  };
}
