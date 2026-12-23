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
  return picked.map((question) => shuffleChoices(question, Math.random));
}

function mulberry32(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let next = Math.imul(state ^ (state >>> 15), 1 | state);
    next = (next + Math.imul(next ^ (next >>> 7), 61 | next)) ^ next;
    return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle<T>(items: T[], random: () => number) {
  const next = [...items];
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1));
    const hold = next[index];
    next[index] = next[swap];
    next[swap] = hold;
  }
  return next;
}

export function dailyKey() {
  return new Date().toISOString().slice(0, 10);
}

export function dailyQuestions(locale: Locale, count: number) {
  const random = mulberry32(
    [...dailyKey()].reduce((sum, char) => Math.imul(sum ^ char.charCodeAt(0), 16777619) >>> 0, 2166136261),
  );
  return seededShuffle(catalog(locale), random)
    .slice(0, count)
    .map((question) => shuffleChoices(question, random));
}

function shuffleChoices(question: QuizQuestion, random: () => number = Math.random): QuizQuestion {
  const order = seededShuffle(
    question.choices.map((_, index) => index),
    random,
  );
  return {
    ...question,
    choices: order.map((index) => question.choices[index]),
    answer: order.indexOf(question.answer),
  };
}
