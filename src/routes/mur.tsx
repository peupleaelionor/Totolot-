import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageIntro, SiteShell, cta } from "@/components/site/shell";
import { useI18n } from "@/lib/i18n/locale";
import { quizCopy } from "@/lib/quiz/copy";
import { voterToken } from "@/lib/quiz/voter";
import { dayStatus, listPosts, type PostCard } from "@/lib/posts.functions";

export const Route = createFileRoute("/mur")({
  head: () => ({
    meta: [
      { title: "Totolot — Mur" },
      { name: "description", content: "Les manches publiées. Trois par jour. Un seul gain." },
    ],
  }),
  component: WallPage,
});

function WallPage() {
  const { locale } = useI18n();
  const text = quizCopy[locale];
  const [posts, setPosts] = useState<PostCard[]>([]);
  const [status, setStatus] = useState<{ posts: number; gain: boolean } | null>(null);

  useEffect(() => {
    listPosts().then(setPosts);
    dayStatus({ data: { token: voterToken() } }).then(setStatus);
  }, []);

  return (
    <SiteShell>
      <PageIntro title={text.wall} lead={text.capHint} />
      <div className="px-4 pb-8">
        <p className="rounded-xl bg-night px-4 py-3 text-white">
          {text.pubs} {status?.posts ?? 0}/3 · {text.gain} {status?.gain ? text.gainTaken : text.gainOpen}
        </p>
        <ul className="mt-4 grid gap-3">
          {posts.map((post) => (
            <li key={post.id} className={post.gain ? "rounded-xl bg-gold p-4 text-night" : "rounded-xl border border-night p-4"}>
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-display text-2xl">{post.handle}</p>
                <p className="font-display text-3xl tabular-nums">
                  {post.score}/{post.total}
                </p>
              </div>
              <p className="mt-1 text-sm">
                {post.kind} · {post.theme}
                {post.gain ? " · " + text.gainTaken : ""}
              </p>
            </li>
          ))}
          {posts.length === 0 ? <li className="text-muted">{text.feedEmpty}</li> : null}
        </ul>
        <Link to="/jouer" search={{ jour: true, duel: false }} className={cta("red") + " mt-6"}>
          {text.daily}
        </Link>
      </div>
    </SiteShell>
  );
}
