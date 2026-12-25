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
    sign: "Bordeaux",
    body: "Tu as nommé la statue du haut. C’est la Liberté, et elle casse ses chaînes. La suite est autour de la place : le fleuve, les Chartrons, la rive droite.",
  },
  paris: {
    sign: "Paris",
    body: "Le fleuve qui fait le tour de l’île, c’est la Seine. Notre-Dame est sur cette île. L’île d’à côté s’appelle Saint-Louis.",
  },
  lyon: {
    sign: "Lyon",
    body: "Le passage qui traverse les immeubles s’appelle une traboule. Il y en a dans le Vieux-Lyon et sur la Croix-Rousse. Deux fleuves se rejoignent plus au sud.",
  },
  marseille: {
    sign: "Marseille",
    body: "La Bonne Mère veille sur le port. La statue dorée est en haut de la colline. En bas : le Vieux-Port, le Panier, la mer.",
  },
  strasbourg: {
    sign: "Strasbourg",
    body: "Les colombages, c’est le bois visible des maisons. Ici, les tanneurs faisaient sécher les peaux. Les Ponts Couverts n’ont plus de toit, mais le nom est resté.",
  },
};
