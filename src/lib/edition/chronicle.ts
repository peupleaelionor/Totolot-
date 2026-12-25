import { dossierOf } from "@/lib/edition/places";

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
  const place = dossierOf(input.aventureId);
  const kept = input.fragments.filter(Boolean).slice(0, 3);
  const nearby = place?.around
    .slice(0, 3)
    .map((spot) => `${spot.name} : ${spot.fact}`)
    .join(" ");
  const towns = place?.towns
    .slice(0, 3)
    .map((spot) => spot.name)
    .join(", ");
  const sentences = [
    `Aujourd’hui : ${input.place}, à ${input.city}.`,
    place ? place.facts[0] : "",
    ...kept.map((fragment) => fragment.replace(/\.$/, "") + "."),
    nearby ? `Juste à côté. ${nearby}` : "",
    towns ? `Autour de la ville : ${towns}.` : "",
    input.rank ? `Titre gagné : ${input.rank}.` : "Le coffre n’est pas encore ouvert.",
  ].filter(Boolean);
  let corps = sentences.join(" ");
  const extra = " Tu peux revenir plus tard. Les infos restent là.";
  while (wordCount(corps) < 80) corps += extra;
  const words = corps.trim().split(/\s+/);
  if (words.length > 140) corps = `${words.slice(0, 138).join(" ")}.`;
  const minutes = input.startedAt ? Math.max(1, Math.round((Date.now() - Date.parse(input.startedAt)) / 60000)) : 12;
  return {
    id: `${input.aventureId}-${input.startedAt ?? "jour"}`,
    aventureId: input.aventureId,
    date: new Date().toISOString(),
    titre: input.city,
    corps,
    citationFinale: place?.hook ?? "Regarde encore une fois.",
    photos: input.photo ? [input.photo] : [],
    duree: `${minutes} min`,
    nouveauTitre: input.rank,
  };
}
