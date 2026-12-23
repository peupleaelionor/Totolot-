import type { Locale } from "@/lib/i18n/dictionaries";
import { qquizzBank } from "./qquizz-bank";

export type Category = "sommets" | "vitesse" | "dates" | "monde" | "sciences" | "sport" | "cuisine" | "musique";

export type QuizQuestion = {
  id: string;
  category: Category;
  prompt: string;
  choices: string[];
  answer: number;
  why: string;
  difficulty?: "facile" | "moyen" | "difficile";
};

type Labeled = { fr: string; en: string; value: number; key: string };

const copy = {
  fr: {
    sommets: "Lequel est le plus haut ?",
    vitesse: "Lequel est le plus rapide ?",
    dates: "Lequel est le plus ancien ?",
    fleuves: "Lequel est le plus long ?",
    capital: (country: string) => `Quelle est la capitale de ${country} ?`,
    country: (capital: string) => `${capital} est la capitale de quel pays ?`,
    symbol: (name: string) => `Quel est le symbole de ${name} ?`,
    element: (symbol: string) => `${symbol}, c’est quel élément ?`,
    players: (sport: string) => `Combien de joueurs sur le terrain, au ${sport} ?`,
    dish: (name: string) => `D’où vient ${name} ?`,
    strings: (name: string) => `Combien de cordes a un ${name} ?`,
    meters: (name: string, value: number) => `${name}, ${value.toLocaleString("fr-FR")} m.`,
    speed: (name: string, value: number) => `${name}, environ ${value} km/h.`,
    year: (name: string, value: number) => `${name}, ${value < 0 ? Math.abs(value) + " av. J.-C." : value}.`,
    km: (name: string, value: number) => `${name}, ${value.toLocaleString("fr-FR")} km.`,
  },
  en: {
    sommets: "Which one is the highest?",
    vitesse: "Which one is the fastest?",
    dates: "Which one is the oldest?",
    fleuves: "Which one is the longest?",
    capital: (country: string) => `What is the capital of ${country}?`,
    country: (capital: string) => `${capital} is the capital of which country?`,
    symbol: (name: string) => `What is the symbol for ${name}?`,
    element: (symbol: string) => `${symbol} is which element?`,
    players: (sport: string) => `How many players are on the pitch in ${sport}?`,
    dish: (name: string) => `Where does ${name} come from?`,
    strings: (name: string) => `How many strings does a ${name} have?`,
    meters: (name: string, value: number) => `${name}, ${value.toLocaleString("en-GB")} m.`,
    speed: (name: string, value: number) => `${name}, about ${value} km/h.`,
    year: (name: string, value: number) => `${name}, ${value < 0 ? Math.abs(value) + " BCE" : value}.`,
    km: (name: string, value: number) => `${name}, ${value.toLocaleString("en-GB")} km.`,
  },
} as const;

const peaks: Labeled[] = ([
  ["everest", "Everest", "Everest", 8849],
  ["k2", "K2", "K2", 8611],
  ["kangchenjunga", "Kangchenjunga", "Kangchenjunga", 8586],
  ["lhotse", "Lhotse", "Lhotse", 8516],
  ["makalu", "Makalu", "Makalu", 8485],
  ["cho-oyu", "Cho Oyu", "Cho Oyu", 8188],
  ["dhaulagiri", "Dhaulagiri", "Dhaulagiri", 8167],
  ["manaslu", "Manaslu", "Manaslu", 8163],
  ["nanga", "Nanga Parbat", "Nanga Parbat", 8126],
  ["annapurna", "Annapurna", "Annapurna", 8091],
  ["mont-blanc", "Mont Blanc", "Mont Blanc", 4806],
  ["elbrouz", "Elbrouz", "Elbrus", 5642],
] as [string, string, string, number][]).map(([key, fr, en, value]) => ({ key, fr, en, value }));

const speeds: Labeled[] = ([
  ["guepard", "Guépard", "Cheetah", 120],
  ["antilope", "Antilope d’Amérique", "Pronghorn", 88],
  ["springbok", "Springbok", "Springbok", 88],
  ["lion", "Lion", "Lion", 80],
  ["gazelle", "Gazelle de Thomson", "Thomson’s gazelle", 80],
  ["gnou", "Gnou", "Wildebeest", 80],
  ["cheval", "Cheval de course", "Racehorse", 70],
  ["levrier", "Lévrier", "Greyhound", 65],
  ["lievre", "Lièvre", "Hare", 60],
  ["autruche", "Autruche", "Ostrich", 55],
  ["humain", "Humain", "Human", 45],
  ["elephant", "Éléphant", "Elephant", 40],
] as [string, string, string, number][]).map(([key, fr, en, value]) => ({ key, fr, en, value }));

const dates: Labeled[] = ([
  ["gizeh", "Pyramides de Gizeh", "Pyramids of Giza", -2560],
  ["stonehenge", "Stonehenge", "Stonehenge", -2500],
  ["parthenon", "Parthénon", "Parthenon", -438],
  ["muraille", "Grande Muraille", "Great Wall", -220],
  ["colisee", "Colisée", "Colosseum", 80],
  ["notre-dame", "Notre-Dame de Paris", "Notre-Dame", 1163],
  ["machu", "Machu Picchu", "Machu Picchu", 1450],
  ["taj", "Taj Mahal", "Taj Mahal", 1632],
  ["eiffel", "Tour Eiffel", "Eiffel Tower", 1889],
  ["empire", "Empire State Building", "Empire State Building", 1931],
  ["sydney", "Opéra de Sydney", "Sydney Opera House", 1973],
  ["louvre-pyramide", "Pyramide du Louvre", "Louvre Pyramid", 1989],
] as [string, string, string, number][]).map(([key, fr, en, value]) => ({ key, fr, en, value }));

const rivers: Labeled[] = ([
  ["nil", "Nil", "Nile", 6650],
  ["amazone", "Amazone", "Amazon", 6400],
  ["yangzi", "Yangzi", "Yangtze", 6300],
  ["mississippi", "Mississippi", "Mississippi", 6275],
  ["ienissei", "Ienisseï", "Yenisei", 5539],
  ["huang", "Fleuve Jaune", "Yellow River", 5464],
  ["ob", "Ob", "Ob", 5410],
  ["parana", "Paraná", "Paraná", 4880],
  ["congo", "Congo", "Congo", 4700],
  ["amour", "Amour", "Amur", 4444],
  ["lena", "Léna", "Lena", 4400],
  ["mekong", "Mékong", "Mekong", 4350],
] as [string, string, string, number][]).map(([key, fr, en, value]) => ({ key, fr, en, value }));

const countries: { key: string; fr: string; en: string; capitalFr: string; capitalEn: string }[] = [
  ["france", "la France", "France", "Paris", "Paris"],
  ["japon", "le Japon", "Japan", "Tokyo", "Tokyo"],
  ["italie", "l’Italie", "Italy", "Rome", "Rome"],
  ["espagne", "l’Espagne", "Spain", "Madrid", "Madrid"],
  ["portugal", "le Portugal", "Portugal", "Lisbonne", "Lisbon"],
  ["grece", "la Grèce", "Greece", "Athènes", "Athens"],
  ["egypte", "l’Égypte", "Egypt", "Le Caire", "Cairo"],
  ["maroc", "le Maroc", "Morocco", "Rabat", "Rabat"],
  ["senegal", "le Sénégal", "Senegal", "Dakar", "Dakar"],
  ["canada", "le Canada", "Canada", "Ottawa", "Ottawa"],
  ["australie", "l’Australie", "Australia", "Canberra", "Canberra"],
  ["bresil", "le Brésil", "Brazil", "Brasília", "Brasília"],
  ["argentine", "l’Argentine", "Argentina", "Buenos Aires", "Buenos Aires"],
  ["mexique", "le Mexique", "Mexico", "Mexico", "Mexico City"],
  ["inde", "l’Inde", "India", "New Delhi", "New Delhi"],
  ["chine", "la Chine", "China", "Pékin", "Beijing"],
  ["coree", "la Corée du Sud", "South Korea", "Séoul", "Seoul"],
  ["norvege", "la Norvège", "Norway", "Oslo", "Oslo"],
  ["suede", "la Suède", "Sweden", "Stockholm", "Stockholm"],
  ["finlande", "la Finlande", "Finland", "Helsinki", "Helsinki"],
  ["pologne", "la Pologne", "Poland", "Varsovie", "Warsaw"],
  ["hongrie", "la Hongrie", "Hungary", "Budapest", "Budapest"],
  ["autriche", "l’Autriche", "Austria", "Vienne", "Vienna"],
  ["suisse", "la Suisse", "Switzerland", "Berne", "Bern"],
  ["belgique", "la Belgique", "Belgium", "Bruxelles", "Brussels"],
  ["pays-bas", "les Pays-Bas", "the Netherlands", "Amsterdam", "Amsterdam"],
  ["irlande", "l’Irlande", "Ireland", "Dublin", "Dublin"],
  ["islande", "l’Islande", "Iceland", "Reykjavik", "Reykjavik"],
  ["turquie", "la Turquie", "Turkey", "Ankara", "Ankara"],
  ["kenya", "le Kenya", "Kenya", "Nairobi", "Nairobi"],
].map(([key, fr, en, capitalFr, capitalEn]) => ({ key, fr, en, capitalFr, capitalEn }));

const elements: { key: string; fr: string; en: string; symbol: string }[] = [
  ["h", "l’hydrogène", "hydrogen", "H"],
  ["o", "l’oxygène", "oxygen", "O"],
  ["c", "le carbone", "carbon", "C"],
  ["n", "l’azote", "nitrogen", "N"],
  ["fe", "le fer", "iron", "Fe"],
  ["au", "l’or", "gold", "Au"],
  ["ag", "l’argent", "silver", "Ag"],
  ["cu", "le cuivre", "copper", "Cu"],
  ["na", "le sodium", "sodium", "Na"],
  ["ca", "le calcium", "calcium", "Ca"],
  ["k", "le potassium", "potassium", "K"],
  ["he", "l’hélium", "helium", "He"],
].map(([key, fr, en, symbol]) => ({ key, fr, en, symbol }));

const sports: { key: string; fr: string; en: string; players: number }[] = ([
  ["foot", "football", "football", 11],
  ["rugby", "rugby à XV", "rugby union", 15],
  ["basket", "basket", "basketball", 5],
  ["volley", "volley", "volleyball", 6],
  ["hand", "handball", "handball", 7],
  ["baseball", "baseball", "baseball", 9],
  ["waterpolo", "water-polo", "water polo", 7],
  ["hockey", "hockey sur glace", "ice hockey", 6],
] as [string, string, string, number][]).map(([key, fr, en, players]) => ({ key, fr, en, players }));

const dishes: { key: string; fr: string; en: string; fromFr: string; fromEn: string }[] = [
  ["sushi", "le sushi", "sushi", "Japon", "Japan"],
  ["pizza", "la pizza", "pizza", "Italie", "Italy"],
  ["paella", "la paella", "paella", "Espagne", "Spain"],
  ["tacos", "le taco", "the taco", "Mexique", "Mexico"],
  ["couscous", "le couscous", "couscous", "Maghreb", "the Maghreb"],
  ["pho", "le phở", "pho", "Vietnam", "Vietnam"],
  ["curry", "le curry", "curry", "Inde", "India"],
  ["croissant", "le croissant", "the croissant", "France", "France"],
  ["falafel", "le falafel", "falafel", "Levant", "the Levant"],
  ["burger", "le hamburger", "the hamburger", "États-Unis", "the United States"],
].map(([key, fr, en, fromFr, fromEn]) => ({ key, fr, en, fromFr, fromEn }));

const instruments: { key: string; fr: string; en: string; strings: number }[] = ([
  ["violon", "violon", "violin", 4],
  ["alto", "alto", "viola", 4],
  ["violoncelle", "violoncelle", "cello", 4],
  ["contrebasse", "contrebasse", "double bass", 4],
  ["guitare", "guitare", "guitar", 6],
  ["ukulele", "ukulélé", "ukulele", 4],
  ["mandoline", "mandoline", "mandolin", 8],
  ["harpe", "harpe de concert", "concert harp", 47],
] as [string, string, string, number][]).map(([key, fr, en, strings]) => ({ key, fr, en, strings }));

function topThree(items: Labeled[], locale: Locale, category: Category, kind: "sommets" | "vitesse" | "dates" | "fleuves"): QuizQuestion[] {
  const text = copy[locale];
  const questions: QuizQuestion[] = [];
  for (let i = 0; i < items.length; i += 1) {
    for (let j = i + 1; j < items.length; j += 1) {
      for (let k = j + 1; k < items.length; k += 1) {
        const trio = [items[i], items[j], items[k]];
        if (new Set(trio.map((item) => item.value)).size < 3) continue;
        const ranked = [...trio].sort((a, b) => (kind === "dates" ? a.value - b.value : b.value - a.value));
        const best = ranked[0];
        const names = trio.map((item) => (locale === "fr" ? item.fr : item.en));
        const bestName = locale === "fr" ? best.fr : best.en;
        const why =
          kind === "sommets"
            ? text.meters(bestName, best.value)
            : kind === "vitesse"
              ? text.speed(bestName, best.value)
              : kind === "dates"
                ? text.year(bestName, best.value)
                : text.km(bestName, best.value);
        const ordered = [best, ...trio.filter((item) => item.key !== best.key)];
        questions.push({
          id: `${kind}-${trio.map((item) => item.key).sort().join("-")}`,
          category,
          prompt: text[kind],
          choices: ordered.map((item) => (locale === "fr" ? item.fr : item.en)) as [string, string, string],
          answer: 0,
          why,
        });
        void names;
      }
    }
  }
  return questions;
}

function others<T>(list: T[], current: T, take: number) {
  return list.filter((item) => item !== current).slice(0, take);
}

export function buildCatalog(locale: Locale): QuizQuestion[] {
  const text = copy[locale];
  const questions: QuizQuestion[] = [
    ...topThree(peaks, locale, "sommets", "sommets"),
    ...topThree(speeds.filter((item) => item.value !== 88 || item.key === "antilope"), locale, "vitesse", "vitesse"),
    ...topThree(dates, locale, "dates", "dates"),
    ...topThree(rivers, locale, "monde", "fleuves"),
  ];

  for (const country of countries) {
    const wrongs = others(countries, country, 2);
    questions.push({
      id: `cap-${country.key}`,
      category: "monde",
      prompt: text.capital(locale === "fr" ? country.fr : country.en),
      choices: [locale === "fr" ? country.capitalFr : country.capitalEn, ...wrongs.map((item) => (locale === "fr" ? item.capitalFr : item.capitalEn))] as [
        string,
        string,
        string,
      ],
      answer: 0,
      why: locale === "fr" ? country.capitalFr : country.capitalEn,
    });
    const wrongCountries = others(countries, country, 2);
    questions.push({
      id: `pays-${country.key}`,
      category: "monde",
      prompt: text.country(locale === "fr" ? country.capitalFr : country.capitalEn),
      choices: [locale === "fr" ? country.fr : country.en, ...wrongCountries.map((item) => (locale === "fr" ? item.fr : item.en))] as [
        string,
        string,
        string,
      ],
      answer: 0,
      why: locale === "fr" ? country.fr : country.en,
    });
  }

  for (const element of elements) {
    const wrongSymbols = others(elements, element, 2);
    questions.push({
      id: `sym-${element.key}`,
      category: "sciences",
      prompt: text.symbol(locale === "fr" ? element.fr : element.en),
      choices: [element.symbol, ...wrongSymbols.map((item) => item.symbol)] as [string, string, string],
      answer: 0,
      why: element.symbol,
    });
    const wrongNames = others(elements, element, 2);
    questions.push({
      id: `el-${element.key}`,
      category: "sciences",
      prompt: text.element(element.symbol),
      choices: [
        locale === "fr" ? element.fr : element.en,
        ...wrongNames.map((item) => (locale === "fr" ? item.fr : item.en)),
      ] as [string, string, string],
      answer: 0,
      why: locale === "fr" ? element.fr : element.en,
    });
  }

  for (const sport of sports) {
    const decoys = [sport.players + 2, sport.players - 2].map(String);
    questions.push({
      id: `sport-${sport.key}`,
      category: "sport",
      prompt: text.players(locale === "fr" ? sport.fr : sport.en),
      choices: [String(sport.players), decoys[0], decoys[1]],
      answer: 0,
      why: String(sport.players),
    });
  }

  const origins = [...new Set(dishes.map((dish) => (locale === "fr" ? dish.fromFr : dish.fromEn)))];
  for (const dish of dishes) {
    const right = locale === "fr" ? dish.fromFr : dish.fromEn;
    const wrongs = origins.filter((origin) => origin !== right).slice(0, 2);
    questions.push({
      id: `plat-${dish.key}`,
      category: "cuisine",
      prompt: text.dish(locale === "fr" ? dish.fr : dish.en),
      choices: [right, wrongs[0], wrongs[1]],
      answer: 0,
      why: right,
    });
  }

  for (const instrument of instruments) {
    const decoys = [instrument.strings + 2, Math.max(1, instrument.strings - 2)].map(String);
    questions.push({
      id: `instru-${instrument.key}`,
      category: "musique",
      prompt: text.strings(locale === "fr" ? instrument.fr : instrument.en),
      choices: [String(instrument.strings), decoys[0], decoys[1]],
      answer: 0,
      why: String(instrument.strings),
    });
  }

  return questions;
}

const cache = new Map<Locale, QuizQuestion[]>();

export function catalog(locale: Locale) {
  const hit = cache.get(locale);
  if (hit) return hit;
  const built = locale === "fr" ? buildCatalog(locale).concat(qquizzBank) : buildCatalog(locale);
  cache.set(locale, built);
  return built;
}

export const CATEGORIES: Category[] = ["sommets", "vitesse", "dates", "monde", "sciences", "sport", "cuisine", "musique"];
