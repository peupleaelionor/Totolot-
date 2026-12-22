const KEY = "totolot-hunt";

export type HuntProgress = {
  streak: number;
  lastDay: string;
  badges: string[];
  lots: { code: string; placeId: string; prize: string }[];
};

function today() {
  return new Date().toISOString().slice(0, 10);
}

function yesterday() {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() - 1);
  return date.toISOString().slice(0, 10);
}

export function readHunt(): HuntProgress {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "") as HuntProgress;
    return {
      streak: raw.streak ?? 0,
      lastDay: raw.lastDay ?? "",
      badges: raw.badges ?? [],
      lots: raw.lots ?? [],
    };
  } catch {
    return { streak: 0, lastDay: "", badges: [], lots: [] };
  }
}

export function noteWin(cityId: string, lot: { code: string; placeId: string; prize: string }) {
  const current = readHunt();
  const day = today();
  const streak = current.lastDay === day ? current.streak : current.lastDay === yesterday() ? current.streak + 1 : 1;
  const badge = `explorateur-${cityId}`;
  const badges = current.badges.includes(badge) ? current.badges : [...current.badges, badge];
  const lots = current.lots.some((item) => item.code === lot.code) ? current.lots : [lot, ...current.lots].slice(0, 30);
  const next = { streak, lastDay: day, badges, lots };
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}
