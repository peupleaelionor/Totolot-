import { editionTreasures } from "@/lib/edition/catalog";
import { readEdition, type EditionProgress } from "@/lib/edition/progress";

export const stepNames = ["Question", "Lieu", "Photo", "Coffre"] as const;

export function pathOrder() {
  return editionTreasures.map((treasure) => treasure.id);
}

export function resumeTarget(progress: EditionProgress = readEdition()) {
  const order = pathOrder();
  const open = progress.adventures;
  const started = order.find((id) => {
    const save = open[id];
    return Boolean(save && save.step > 0 && !save.rank && !progress.ids.includes(id));
  });
  if (started) return { id: started, mode: "continue" as const };
  const next = order.find((id) => !progress.ids.includes(id));
  if (next) return { id: next, mode: "next" as const };
  return null;
}
