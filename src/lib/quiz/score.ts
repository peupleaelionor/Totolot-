export type Difficulty = "facile" | "moyen" | "difficile";

const LEAGUES = [
  { id: "bronze", fr: "Bronze", en: "Bronze", min: 0 },
  { id: "argent", fr: "Argent", en: "Silver", min: 500 },
  { id: "or", fr: "Or", en: "Gold", min: 1500 },
  { id: "platine", fr: "Platine", en: "Platinum", min: 3000 },
  { id: "diamant", fr: "Diamant", en: "Diamond", min: 5000 },
  { id: "legende", fr: "Légende", en: "Legend", min: 10000 },
] as const;

export function answerPoints(difficulty: Difficulty | undefined, secondsLeft: number, streak: number) {
  const base = difficulty === "facile" ? 5 : difficulty === "difficile" ? 10 : 7;
  const time = secondsLeft >= 6 ? 5 : secondsLeft >= 4 ? 3 : secondsLeft >= 2 ? 1 : 0;
  const combo = streak >= 7 ? 5 : streak >= 5 ? 2 : streak >= 3 ? 1 : 0;
  return base + time + combo;
}

export function leagueName(points: number, locale: "fr" | "en") {
  let current: (typeof LEAGUES)[number] = LEAGUES[0];
  for (const league of LEAGUES) {
    if (points >= league.min) current = league;
  }
  return locale === "fr" ? current.fr : current.en;
}
