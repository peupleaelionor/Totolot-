import type { Category } from "./generate";

export type Profile = {
  crowns: Partial<Record<Category, number>>;
  battles: number;
  battleWins: number;
  xp: number;
};

const KEY = "totolot-profile";

export function readProfile(): Profile {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "") as Profile;
    if (!raw || typeof raw !== "object") throw new Error("empty");
    return {
      crowns: raw.crowns ?? {},
      battles: raw.battles ?? 0,
      battleWins: raw.battleWins ?? 0,
      xp: raw.xp ?? 0,
    };
  } catch {
    return { crowns: {}, battles: 0, battleWins: 0, xp: 0 };
  }
}

export function writeProfile(profile: Profile) {
  localStorage.setItem(KEY, JSON.stringify(profile));
}

export function crownCount(profile: Profile) {
  return Object.values(profile.crowns).reduce((sum, value) => sum + (value ?? 0), 0);
}

export function championCategories(profile: Profile) {
  return Object.entries(profile.crowns).filter((entry) => (entry[1] ?? 0) >= 3).length;
}
