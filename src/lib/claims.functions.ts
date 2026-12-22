import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getSql } from "@/lib/db";
import { CITIES, PLACES } from "@/lib/app/world";

const token = z.string().regex(/^[a-zA-Z0-9-]{8,80}$/);
const handle = z
  .string()
  .trim()
  .min(2)
  .max(16)
  .regex(/^[\p{L}\p{N} _-]+$/u);

const placeIds = new Set(PLACES.map((place) => place.id));
const cityIds = new Set(CITIES.map((city) => city.id));

function makeCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let index = 0; index < 6; index += 1) {
    code += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return code;
}

export const claimPrize = createServerFn({ method: "POST" })
  .validator((input: unknown) =>
    z
      .object({
        voter: token,
        placeId: z.string().refine((id) => placeIds.has(id)),
        handle,
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    const place = PLACES.find((item) => item.id === data.placeId);
    const city = CITIES.find((item) => item.id === place?.city);
    if (!place || !city?.active) return { ok: false as const, reason: "closed" as const };
    const sql = await getSql();
    const existing = await sql<{ code: string; prize: string; status: string }>`
      select code, prize, status from claims where voter = ${data.voter} and place_id = ${data.placeId}
    `;
    if (existing[0]) {
      return { ok: true as const, code: existing[0].code, prize: existing[0].prize, status: existing[0].status, fresh: false };
    }
    let code = makeCode();
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const clash = await sql<{ code: string }>`select code from claims where code = ${code}`;
      if (clash.length === 0) break;
      code = makeCode();
    }
    await sql`
      insert into claims (code, voter, place_id, city, prize)
      values (${code}, ${data.voter}, ${data.placeId}, ${city.id}, ${place.prize.fr})
    `;
    await sql`
      insert into city_scores (voter, city, handle, points)
      values (${data.voter}, ${city.id}, ${data.handle}, 10)
      on conflict (voter, city) do update
      set points = city_scores.points + 10, handle = ${data.handle}
    `;
    return { ok: true as const, code, prize: place.prize.fr, status: "ready", fresh: true };
  });

export const readClaim = createServerFn({ method: "POST" })
  .validator((input: unknown) => z.object({ code: z.string().trim().min(4).max(12) }).parse(input))
  .handler(async ({ data }) => {
    const sql = await getSql();
    const rows = await sql<{ code: string; place_id: string; city: string; prize: string; status: string }>`
      select code, place_id, city, prize, status from claims where code = ${data.code.toUpperCase()}
    `;
    const row = rows[0];
    if (!row) return { ok: false as const };
    return { ok: true as const, code: row.code, placeId: row.place_id, city: row.city, prize: row.prize, status: row.status };
  });

export const redeemClaim = createServerFn({ method: "POST" })
  .validator((input: unknown) => z.object({ code: z.string().trim().min(4).max(12) }).parse(input))
  .handler(async ({ data }) => {
    const sql = await getSql();
    const rows = await sql<{ code: string; status: string; prize: string }>`
      update claims set status = 'used'
      where code = ${data.code.toUpperCase()} and status = 'ready'
      returning code, status, prize
    `;
    if (!rows[0]) {
      const current = await sql<{ status: string; prize: string }>`
        select status, prize from claims where code = ${data.code.toUpperCase()}
      `;
      if (!current[0]) return { ok: false as const, reason: "missing" as const };
      return { ok: false as const, reason: "used" as const, prize: current[0].prize };
    }
    return { ok: true as const, prize: rows[0].prize };
  });

export const cityBoard = createServerFn({ method: "POST" })
  .validator((input: unknown) => z.object({ city: z.string().refine((id) => cityIds.has(id)), voter: token }).parse(input))
  .handler(async ({ data }) => {
    try {
      const sql = await getSql();
      const board = await sql<{ handle: string; points: number }>`
        select handle, points from city_scores where city = ${data.city} order by points desc, handle asc limit 8
      `;
      const mine = await sql<{ points: number }>`
        select points from city_scores where city = ${data.city} and voter = ${data.voter}
      `;
      return {
        board: board.map((row) => ({ handle: row.handle, points: Number(row.points) || 0 })),
        points: Number(mine[0]?.points) || 0,
      };
    } catch {
      return { board: [] as { handle: string; points: number }[], points: 0 };
    }
  });
