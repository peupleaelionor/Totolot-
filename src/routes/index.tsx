import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Mark, cta, SiteShell } from "@/components/site/shell";
import { useI18n } from "@/lib/i18n/locale";
import { appCopy } from "@/lib/app/copy";
import { quizCopy } from "@/lib/quiz/copy";
import { voterToken } from "@/lib/quiz/voter";
import { dayStatus, listPosts, type PostCard } from "@/lib/posts.functions";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Totolot — Ta ville est un trésor" },
      { name: "description", content: "La manche du jour. Une battle. Un lot. La France, puis le monde." },
    ],
  }),
  component: Home,
});

function Home() {
  const { t, locale } = useI18n();
  const text = quizCopy[locale];
  const hunt = appCopy[locale];
  const [posts, setPosts] = useState<PostCard[]>([]);
  const [status, setStatus] = useState<{ posts: number; gain: boolean } | null>(null);

  useEffect(() => {
    listPosts().then(setPosts);
    dayStatus({ data: { token: voterToken() } }).then(setStatus);
  }, []);

  return (
    <SiteShell>
      <section className="bg-night px-4 py-8 text-white">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-gold">{text.daily}</p>
            <h1 className="mt-2 font-display text-5xl leading-[0.9] text-white">
              {t.home.titleA}
              <span className="block">{t.home.titleB}</span>
            </h1>
          </div>
          <Mark className="size-16 shrink-0" />
        </div>
        <p className="mt-4 max-w-xs text-white">{text.dailyLead}</p>
        <Link to="/app" className={cta("light") + " mt-3 w-full"}>
          {hunt.map}
        </Link>
        <Link to="/jouer" search={{ jour: true, duel: false }} className={cta("blue") + " mt-3 w-full"}>
          {text.daily}
        </Link>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <div className="rounded-xl border border-white/20 p-3">
            <p className="text-sm">{text.gain}</p>
            <p className="mt-1 font-display text-3xl text-gold">{status?.gain ? "1/1" : "0/1"}</p>
            <p className="text-sm">{status?.gain ? text.gainTaken : text.gainOpen}</p>
          </div>
          <div className="rounded-xl border border-white/20 p-3">
            <p className="text-sm">{text.pubs}</p>
            <p className="mt-1 font-display text-3xl text-white">{status?.posts ?? 0}/3</p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 px-4 py-5">
        <Link to="/jouer" search={{ jour: false, duel: false }} className="rounded-xl border border-night p-4">
          <p className="font-display text-2xl">{text.solo}</p>
          <p className="mt-2 text-sm text-muted">{text.soloLead}</p>
        </Link>
        <Link to="/jouer" search={{ jour: false, duel: true }} className="rounded-xl bg-red p-4 text-white">
          <p className="font-display text-2xl text-white">{text.battle}</p>
          <p className="mt-2 text-sm text-white">{text.battleLead}</p>
        </Link>
      </section>

      <section className="px-4 pb-6">
        <div className="grid grid-cols-2 gap-3">
          <Link to="/mur" className="rounded-xl bg-cream p-4">
            <p className="text-sm font-semibold text-red">{text.players}</p>
            <p className="mt-2 font-display text-2xl">{text.wall}</p>
          </Link>
          <Link to="/villes" search={{ axe: "france" }} className="rounded-xl bg-cream p-4">
            <p className="text-sm font-semibold text-red">{text.places}</p>
            <p className="mt-2 font-display text-2xl">
              {text.france}
              <span className="block text-lg">{text.world}</span>
            </p>
          </Link>
        </div>
        <p className="mt-3 text-sm text-muted">{text.worldLead}</p>
      </section>

      <section className="px-4 pb-8">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-3xl">{text.wall}</h2>
          <Link to="/mur" className="text-sm font-semibold underline">
            {text.pubs}
          </Link>
        </div>
        <ul className="mt-3 grid gap-2">
          {posts.slice(0, 3).map((post) => (
            <li key={post.id} className="flex items-center justify-between rounded-xl border border-night px-3 py-3">
              <span className="font-semibold">{post.handle}</span>
              <span className="tabular-nums">
                {post.score}/{post.total}
                {post.gain ? " · " + text.gainTaken : ""}
              </span>
            </li>
          ))}
          {posts.length === 0 ? <li className="text-sm text-muted">{text.feedEmpty}</li> : null}
        </ul>
      </section>
    </SiteShell>
  );
}
