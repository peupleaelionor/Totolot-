import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { extraAnswers } from "@/lib/edition/answers.server";
import { aroundAnswers } from "@/lib/edition/around-answers";

const answers: Record<string, number> = {
  bordeaux: 0,
  paris: 1,
  lyon: 2,
  marseille: 3,
  strasbourg: 0,
  ...extraAnswers,
  ...aroundAnswers,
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
