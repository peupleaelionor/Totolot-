import type { JournalEntry } from "@/lib/edition/chronicle";

const KEY = "totolot-edition";

export type FragmentNote = { text: string; at: string };

export type AdventureSave = {
  step: number;
  fragments: FragmentNote[];
  photo?: string;
  rank?: string;
  journal?: JournalEntry;
};

export type EditionProgress = {
  ids: string[];
  dates: string[];
  adventures: Record<string, AdventureSave>;
};

const empty: EditionProgress = { ids: [], dates: [], adventures: {} };

export function readEdition(): EditionProgress {
  if (typeof window === "undefined") return empty;
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "") as Partial<EditionProgress>;
    return {
      ids: Array.isArray(raw.ids) ? raw.ids.filter((id) => typeof id === "string") : [],
      dates: Array.isArray(raw.dates) ? raw.dates.filter((date) => typeof date === "string") : [],
      adventures: raw.adventures && typeof raw.adventures === "object" ? raw.adventures : {},
    };
  } catch {
    return empty;
  }
}

function write(next: EditionProgress) {
  localStorage.setItem(KEY, JSON.stringify(next));
  window.dispatchEvent(new Event("totolot-edition"));
  return next;
}

export function rememberEdition(id: string) {
  const current = readEdition();
  const today = new Date().toISOString().slice(0, 10);
  return write({
    ...current,
    ids: current.ids.includes(id) ? current.ids : [...current.ids, id],
    dates: current.dates.includes(today) ? current.dates : [...current.dates, today],
  });
}

export function readAdventure(id: string): AdventureSave {
  return readEdition().adventures[id] ?? { step: 0, fragments: [] };
}

export function keepFragment(id: string, text: string, extra?: Partial<AdventureSave>) {
  const current = readEdition();
  const previous = current.adventures[id] ?? { step: 0, fragments: [] };
  const nextSave: AdventureSave = {
    ...previous,
    ...extra,
    step: previous.step + 1,
    fragments: [...previous.fragments, { text, at: new Date().toISOString() }],
  };
  if (nextSave.photo && nextSave.photo.length > 140000) delete nextSave.photo;
  return write({ ...current, adventures: { ...current.adventures, [id]: nextSave } }).adventures[id];
}

export function keepJournal(id: string, journal: JournalEntry) {
  const current = readEdition();
  const previous = current.adventures[id] ?? { step: 0, fragments: [] };
  write({ ...current, adventures: { ...current.adventures, [id]: { ...previous, journal } } });
}

export function openChest(id: string, rank: string, finale: string) {
  keepFragment(id, finale, { rank });
  rememberEdition(id);
}

export function editionStreak(dates: string[]) {
  const unique = new Set(dates);
  const cursor = new Date();
  const day = (date: Date) => date.toISOString().slice(0, 10);
  if (!unique.has(day(cursor))) cursor.setUTCDate(cursor.getUTCDate() - 1);
  let count = 0;
  while (unique.has(day(cursor))) {
    count += 1;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  return count;
}

export function keepTrace(id: string, text: string) {
  const current = readEdition();
  const previous = current.adventures[id] ?? { step: 0, fragments: [] };
  if (previous.fragments.some((fragment) => fragment.text === text)) return previous;
  const next = {
    ...previous,
    fragments: [...previous.fragments, { text, at: new Date().toISOString() }],
  };
  write({ ...current, adventures: { ...current.adventures, [id]: next } });
  return next;
}

export function playerRank(progress: EditionProgress) {
  return progress.adventures.bordeaux?.rank ?? Object.values(progress.adventures).find((item) => item.rank)?.rank ?? "Âme curieuse";
}
