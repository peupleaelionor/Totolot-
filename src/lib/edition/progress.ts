const KEY = "totolot-edition";

export type EditionProgress = { ids: string[]; dates: string[] };

export function readEdition(): EditionProgress {
  if (typeof window === "undefined") return { ids: [], dates: [] };
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "") as EditionProgress;
    return {
      ids: Array.isArray(raw.ids) ? raw.ids.filter((id) => typeof id === "string") : [],
      dates: Array.isArray(raw.dates) ? raw.dates.filter((date) => typeof date === "string") : [],
    };
  } catch {
    return { ids: [], dates: [] };
  }
}

export function rememberEdition(id: string) {
  const current = readEdition();
  const today = new Date().toISOString().slice(0, 10);
  const next = {
    ids: current.ids.includes(id) ? current.ids : [...current.ids, id],
    dates: current.dates.includes(today) ? current.dates : [...current.dates, today],
  };
  localStorage.setItem(KEY, JSON.stringify(next));
  window.dispatchEvent(new Event("totolot-edition"));
  return next;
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
