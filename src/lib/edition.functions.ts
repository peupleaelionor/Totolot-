import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const answers: Record<string, number> = {
  bordeaux: 0,
  paris: 1,
  lyon: 2,
  marseille: 3,
  strasbourg: 0,
  "miroir-deau": 0,
  "porte-cailhau": 1,
  "grosse-cloche": 1,
  "notre-dame": 2,
  "pont-neuf": 1,
  "place-vendome": 0,
  fourviere: 1,
  bellecour: 1,
  "vieux-port": 0,
  "le-panier": 1,
  cathedrale: 2,
  kammerzell: 1,
};

export const answerEdition = createServerFn({ method: "POST" })
  .validator((input: unknown) =>
    z
      .object({
        id: z.string().refine((id) => id in answers),
        choice: z.number().int().min(0).max(3),
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    const correct = answers[data.id] === data.choice;
    return { correct };
  });
