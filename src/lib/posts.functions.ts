import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getSql } from "@/lib/db";

const token = z.string().regex(/^[a-zA-Z0-9-]{8,80}$/);
const handle = z
  .string()
  .trim()
  .min(2)
  .max(16)
  .regex(/^[\p{L}\p{N} _-]+$/u);

function dayStart() {
  const start = new Date();
  start.setUTCHours(0, 0, 0, 0);
  return start.toISOString();
}

export type PostCard = {
  id: number;
  handle: string;
  kind: string;
  score: number;
  total: number;
  theme: string;
  gain: boolean;
  createdAt: string;
};

export const listPosts = createServerFn({ method: "GET" }).handler(async () => {
  try {
    const sql = await getSql();
    const rows = await sql<{
      id: number;
      handle: string;
      kind: string;
      score: number;
      total: number;
      theme: string;
      gain: boolean;
      created_at: string;
    }>`select id, handle, kind, score, total, theme, gain, created_at from posts order by id desc limit 24`;
    return rows.map((row) => ({
      id: Number(row.id),
      handle: row.handle,
      kind: row.kind,
      score: Number(row.score),
      total: Number(row.total),
      theme: row.theme,
      gain: Boolean(row.gain),
      createdAt: String(row.created_at),
    }));
  } catch {
    return [] as PostCard[];
  }
});

export const dayStatus = createServerFn({ method: "POST" })
  .validator((input: unknown) => z.object({ token }).parse(input))
  .handler(async ({ data }) => {
    try {
      const sql = await getSql();
      const rows = await sql<{ posts: number; gains: number }>`
        select count(*)::int as posts, count(*) filter (where gain)::int as gains
        from posts
        where token = ${data.token} and created_at >= ${dayStart()}
      `;
      return { posts: Number(rows[0]?.posts) || 0, gain: (Number(rows[0]?.gains) || 0) > 0 };
    } catch {
      return { posts: 0, gain: false };
    }
  });

const publishSchema = z.object({
  token,
  handle,
  kind: z.enum(["jour", "manche", "battle"]),
  score: z.number().int().min(0).max(7),
  total: z.number().int().min(1).max(7),
  theme: z.string().trim().min(1).max(24),
});

export const publishPost = createServerFn({ method: "POST" })
  .validator((input: unknown) => publishSchema.parse(input))
  .handler(async ({ data }) => {
    const sql = await getSql();
    const existing = await sql<{ posts: number; gains: number }>`
      select count(*)::int as posts, count(*) filter (where gain)::int as gains
      from posts
      where token = ${data.token} and created_at >= ${dayStart()}
    `;
    const posts = Number(existing[0]?.posts) || 0;
    if (posts >= 3) return { ok: false as const, reason: "cap" as const, posts, gain: (Number(existing[0]?.gains) || 0) > 0 };
    const already = (Number(existing[0]?.gains) || 0) > 0;
    const gain = !already && data.score >= 5;
    const inserted = await sql<{ id: number }>`
      insert into posts (token, handle, kind, score, total, theme, gain)
      values (${data.token}, ${data.handle}, ${data.kind}, ${data.score}, ${data.total}, ${data.theme}, ${gain})
      returning id
    `;
    return { ok: true as const, id: Number(inserted[0]?.id) || 0, gain, posts: posts + 1 };
  });
