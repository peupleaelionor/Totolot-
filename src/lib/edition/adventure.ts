import type { EditionTreasure } from "@/lib/edition/catalog";

export type ObserveStep = {
  kind: "observe";
  prompt: string;
  options: [string, string, string, string];
  hint: string;
  fragment: string;
};

export type PlaceStep = {
  kind: "place";
  prompt: string;
  latitude: number;
  longitude: number;
  radiusM: number;
  fragment: string;
};

export type TraceStep = {
  kind: "trace";
  prompt: string;
  fragment: string;
};

export type ChestStep = {
  kind: "chest";
  rank: string;
  finale: string;
};

export type AdventureStep = ObserveStep | PlaceStep | TraceStep | ChestStep;

const bordeauxPlace: PlaceStep = {
  kind: "place",
  prompt: "Le coffre est aux Quinconces, sous la statue qui brise ses chaînes. Approchez-vous.",
  latitude: 44.84555,
  longitude: -0.57335,
  radiusM: 450,
  fragment: "Les fontaines entourent la colonne. D’ici, la Liberté n’est plus une idée : elle est au-dessus de vous.",
};

const around = new Set([
  "lormont",
  "cenon",
  "bassens",
  "ambares",
  "ambes",
  "blaye",
  "bourg",
  "cubzac",
  "creon",
  "castillon",
  "saint-emilion",
]);

export function stepsFor(treasure: EditionTreasure): AdventureStep[] {
  const observe: ObserveStep = {
    kind: "observe",
    prompt: treasure.question,
    options: treasure.options,
    hint: treasure.hint,
    fragment: treasure.story,
  };
  if (around.has(treasure.id)) {
    return [{ kind: "chest", rank: `Marcheur de ${treasure.city}`, finale: treasure.story }];
  }
  if (treasure.id !== "bordeaux") {
    return [observe, { kind: "chest", rank: `Lecteur de ${treasure.city}`, finale: treasure.story }];
  }
  return [
    observe,
    bordeauxPlace,
    {
      kind: "trace",
      prompt: "Gardez une trace du monument. Une photo, pour votre journal seulement.",
      fragment: "La photo reste dans votre journal. Elle n’est pas publiée.",
    },
    {
      kind: "chest",
      rank: "Observateur des Quinconces",
      finale: "Vous avez suivi les chaînes brisées jusqu’au bronze. Bordeaux vous laisse ce titre.",
    },
  ];
}

export function distanceMeters(from: { latitude: number; longitude: number }, to: { latitude: number; longitude: number }) {
  const earth = 6371000;
  const a1 = (from.latitude * Math.PI) / 180;
  const a2 = (to.latitude * Math.PI) / 180;
  const da = ((to.latitude - from.latitude) * Math.PI) / 180;
  const dl = ((to.longitude - from.longitude) * Math.PI) / 180;
  const h = Math.sin(da / 2) ** 2 + Math.cos(a1) * Math.cos(a2) * Math.sin(dl / 2) ** 2;
  return 2 * earth * Math.asin(Math.min(1, Math.sqrt(h)));
}
