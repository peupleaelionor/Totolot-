import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getSql } from "@/lib/db";
import { aroundAnswers } from "@/lib/edition/around-answers";
import { editionTreasures } from "@/lib/edition/catalog";

const answers: Record<string, number> = {
  bordeaux: 0,
  paris: 1,
  lyon: 2,
  marseille: 3,
  strasbourg: 0,
  ...aroundAnswers,
};

const treasureId = z.string().refine((id) => id in answers);
const choice = z.number().int().min(0).max(3);

function makeCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let index = 0; index < 6; index += 1) code += alphabet[Math.floor(Math.random() * alphabet.length)];
  return code;
}

function fragmentOf(id: string) {
  return editionTreasures.find((treasure) => treasure.id === id)?.story ?? "";
}

export const openDuel = createServerFn({ method: "POST" })
  .validator((input: unknown) => z.object({ treasureId, choice }).parse(input))
  .handler(async ({ data }) => {
    const sql = await getSql();
    const correct = answers[data.treasureId] === data.choice;
    let code = makeCode();
    for (let attempt = 0; attempt < 3; attempt += 1) {
      const existing = await sql<{ code: string }>`select code from duels where code = ${code}`;
      if (existing.length === 0) break;
      code = makeCode();
    }
    await sql`insert into duels (code, treasure_id, host_correct) values (${code}, ${data.treasureId}, ${correct})`;
    return { code, correct, fragment: fragmentOf(data.treasureId), treasureId: data.treasureId };
  });

export const joinDuel = createServerFn({ method: "POST" })
  .validator((input: unknown) =>
    z.object({ code: z.string().trim().toUpperCase().regex(/^[A-Z0-9]{6}$/), choice }).parse(input),
  )
  .handler(async ({ data }) => {
    const sql = await getSql();
    const rows = await sql<{ treasure_id: string; host_correct: boolean; guest_correct: boolean | null }>`
      select treasure_id, host_correct, guest_correct from duels where code = ${data.code}
    `;
    const duel = rows[0];
    if (!duel) return { ok: false as const, reason: "missing" as const };
    if (duel.guest_correct !== null) return { ok: false as const, reason: "closed" as const };
    const correct = answers[duel.treasure_id] === data.choice;
    await sql`update duels set guest_correct = ${correct} where code = ${data.code}`;
    return {
      ok: true as const,
      treasureId: duel.treasure_id,
      hostCorrect: Boolean(duel.host_correct),
      guestCorrect: correct,
      fragment: fragmentOf(duel.treasure_id),
    };
  });

export const readDuel = createServerFn({ method: "POST" })
  .validator((input: unknown) => z.object({ code: z.string().trim().toUpperCase().regex(/^[A-Z0-9]{6}$/) }).parse(input))
  .handler(async ({ data }) => {
    const sql = await getSql();
    const rows = await sql<{ treasure_id: string; host_correct: boolean; guest_correct: boolean | null }>`
      select treasure_id, host_correct, guest_correct from duels where code = ${data.code}
    `;
    const duel = rows[0];
    if (!duel) return { ok: false as const };
    return {
      ok: true as const,
      treasureId: duel.treasure_id,
      hostCorrect: Boolean(duel.host_correct),
      guestCorrect: duel.guest_correct === null ? null : Boolean(duel.guest_correct),
      fragment: fragmentOf(duel.treasure_id),
    };
  });
