import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageIntro, SiteShell, cta } from "@/components/site/shell";
import { useI18n } from "@/lib/i18n/locale";
import { quizCopy } from "@/lib/quiz/copy";
import { CATEGORIES } from "@/lib/quiz/generate";
import { championCategories, crownCount, readProfile, type Profile } from "@/lib/quiz/profile";
import { leagueName } from "@/lib/quiz/score";

export const Route = createFileRoute("/couronnes")({
  head: () => ({
    meta: [
      { title: "Totolot — Couronnes" },
      { name: "description", content: "Les couronnes Totolot se gagnent en battle." },
    ],
  }),
  component: CrownsPage,
});

function CrownsPage() {
  const { locale } = useI18n();
  const text = quizCopy[locale];
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    setProfile(readProfile());
  }, []);

  const crowns = profile ? crownCount(profile) : 0;
  const champion = profile ? championCategories(profile) >= 3 : false;

  return (
    <SiteShell>
      <PageIntro title={text.crowns} lead={text.device} />
      <div className="mx-auto w-full max-w-6xl px-5 pb-16 md:px-8">
        <p className={"inline-flex rounded-full px-4 py-2 text-base font-semibold " + (champion ? "bg-gold text-night" : "bg-night text-white")}>
          {champion ? text.champion : text.championNeed}
        </p>
        <p className="mt-4 text-lg tabular-nums">
          {crowns} · {profile?.battleWins ?? 0}/{profile?.battles ?? 0}
        </p>
        <p className="mt-2 text-base font-semibold">
          {leagueName(profile?.xp ?? 0, locale)} · {profile?.xp ?? 0}
        </p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => {
            const count = profile?.crowns[category] ?? 0;
            return (
              <li key={category} className={count >= 3 ? "rounded-xl bg-gold p-4 text-night" : "rounded-xl border border-night p-4"}>
                <p className="text-sm font-semibold">{text.categories[category]}</p>
                <p className="mt-2 font-display text-4xl tabular-nums">{count}</p>
              </li>
            );
          })}
        </ul>
        <Link to="/jouer" search={{ jour: false, duel: true }} className={cta("red") + " mt-8"}>
          {text.battle}
        </Link>
      </div>
    </SiteShell>
  );
}
