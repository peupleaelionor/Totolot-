import { catalog, type Category, type QuizQuestion } from "./generate";
import type { Locale } from "@/lib/i18n/dictionaries";

const SEEN_KEY = "totolot-seen";

function readSeen() {
  try {
    const raw = JSON.parse(localStorage.getItem(SEEN_KEY) || "[]") as unknown;
    return new Set(Array.isArray(raw) ? raw.filter((item) => typeof item === "string") : []);
  } catch {
    return new Set<string>();
  }
}

function shuffle<T>(items: T[]) {
  const next = [...items];
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    const hold = next[index];
    next[index] = next[swap];
    next[swap] = hold;
  }
  return next;
}

export function questionCount(locale: Locale, category?: Category) {
  return catalog(locale).filter((question) => !category || question.category === category).length;
}

export function drawQuestions(locale: Locale, count: number, category?: Category) {
  const all = catalog(locale).filter((question) => !category || question.category === category);
  const seen = readSeen();
  let pool = all.filter((question) => !seen.has(question.id));
  if (pool.length < count) {
    for (const question of all) seen.delete(question.id);
    pool = all;
  }
  const picked = shuffle(pool).slice(0, count);
  for (const question of picked) seen.add(question.id);
  localStorage.setItem(SEEN_KEY, JSON.stringify([...seen].slice(-5000)));
  return picked.map(shuffleChoices);
}

function shuffleChoices(question: QuizQuestion): QuizQuestion {
  const order = shuffle([0, 1, 2]);
  return {
    ...question,
    choices: order.map((index) => question.choices[index]) as [string, string, string],
    answer: order.indexOf(question.answer) as 0 | 1 | 2,
  };
}
