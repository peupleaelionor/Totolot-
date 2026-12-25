import type { EditionTreasure } from "@/lib/edition/catalog";

const chests: Record<EditionTreasure["rarity"], string> = {
  Rare: "/chests/rare.jpg",
  Épique: "/chests/epic.jpg",
  Légendaire: "/chests/legendary.jpg",
};

export function chestSrc(rarity: EditionTreasure["rarity"]) {
  return chests[rarity];
}

export const openChestSrc = "/chests/open.jpg";
export const chestFilmSrc = "/chests/ouverture.mp4";

export const pinColor: Record<EditionTreasure["rarity"], string> = {
  Rare: "#C9A227",
  Épique: "#f3ead7",
  Légendaire: "#8a1f24",
};

export const letters: Record<string, { sign: string; body: string }> = {
  bordeaux: {
    sign: "L’esprit de Bordeaux",
    body: "Vous avez levé les yeux jusqu’aux chaînes brisées. La ville ne donne pas de médaille. Elle laisse ce silence, une fois la place traversée. Revenez quand la lumière aura changé.",
  },
  paris: {
    sign: "L’esprit de Paris",
    body: "L’île tient parce que le fleuve accepte de la contourner. Vous avez nommé ce fleuve. La ville s’en souvient mieux que vous.",
  },
  lyon: {
    sign: "L’esprit de Lyon",
    body: "Une traboule n’est pas un raccourci. C’est une confiance : on pousse une porte, et la rue suivante existe. Vous l’avez nommée.",
  },
  marseille: {
    sign: "L’esprit de Marseille",
    body: "La Bonne Mère ne regarde pas les quais pour les surveiller. Elle les attend. Vous avez su qui veillait.",
  },
  strasbourg: {
    sign: "L’esprit de Strasbourg",
    body: "Le bois des colombages n’est pas un décor. C’est la maison qui montre ses os. Vous les avez reconnus.",
  },
};
