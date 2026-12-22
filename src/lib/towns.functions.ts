import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getSql } from "@/lib/db";
import { PLACES } from "@/lib/quiz/towns";

const slugs = new Set(PLACES.map((town) => town.slug));

export const listTownAsks = createServerFn({ method: "GET" }).handler(async () => {
  try {
    const sql = await getSql();
    const rows = await sql<{ slug: string; asks: number }>`select slug, asks from town_asks`;
    return rows.map((row) => ({ slug: row.slug, asks: Number(row.asks) || 0 }));
  } catch {
    return [];
  }
});

const askSchema = z.object({
  slug: z.string().refine((slug) => slugs.has(slug)),
  token: z.string().regex(/^[a-zA-Z0-9-]{8,80}$/),
});

export const askTown = createServerFn({ method: "POST" })
  .validator((input: unknown) => askSchema.parse(input))
  .handler(async ({ data }) => {
    const sql = await getSql();
    const inserted = await sql<{ slug: string }>`
      insert into town_votes (slug, token)
      values (${data.slug}, ${data.token})
      on conflict do nothing
      returning slug
    `;
    if (inserted.length > 0) {
      await sql`
        insert into town_asks (slug, asks)
        values (${data.slug}, 1)
        on conflict (slug) do update set asks = town_asks.asks + 1
      `;
    }
    const rows = await sql<{ asks: number }>`select asks from town_asks where slug = ${data.slug}`;
    return { asks: Number(rows[0]?.asks) || 0 };
  });
