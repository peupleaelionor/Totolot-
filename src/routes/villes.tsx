import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageIntro, SiteShell, cta } from "@/components/site/shell";
import { useI18n } from "@/lib/i18n/locale";
import { quizCopy } from "@/lib/quiz/copy";
import { STAGES, TOWNS, WORLD, nextStage, stageIndex } from "@/lib/quiz/towns";
import { voterToken } from "@/lib/quiz/voter";
import { askTown, listTownAsks } from "@/lib/towns.functions";

export const Route = createFileRoute("/villes")({
  validateSearch: (search: Record<string, unknown>) => ({
    axe: search.axe === "monde" ? ("monde" as const) : ("france" as const),
  }),
  head: () => ({
    meta: [
      { title: "Totolot — Villes" },
      { name: "description", content: "Les villes s'ouvrent quand les joueurs les demandent. Puis le monde." },
    ],
  }),
  component: TownsPage,
});

function TownsPage() {
  const { locale } = useI18n();
  const { axe } = Route.useSearch();
  const text = quizCopy[locale];
  const [asks, setAsks] = useState<Record<string, number>>({});
  const [mine, setMine] = useState<string[]>([]);
  const [note, setNote] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("totolot-towns");
    if (saved) setMine(JSON.parse(saved) as string[]);
    listTownAsks().then((rows) => {
      const next: Record<string, number> = {};
      for (const row of rows) next[row.slug] = row.asks;
      setAsks(next);
    });
  }, []);

  async function ask(slug: string) {
    if (mine.includes(slug)) return;
    try {
      const result = await askTown({ data: { slug, token: voterToken() } });
      const nextMine = [...mine, slug];
      setMine(nextMine);
      localStorage.setItem("totolot-towns", JSON.stringify(nextMine));
      setAsks((current) => ({ ...current, [slug]: result.asks }));
      setNote(text.asked);
    } catch {
      setNote(locale === "fr" ? "La demande n’est pas passée." : "The request did not go through.");
    }
  }

  return (
    <SiteShell>
      <PageIntro title={text.towns} lead={axe === "monde" ? text.worldLead : text.townsLead} />
      <div className="mx-auto w-full max-w-6xl px-4 pb-16">
        <div className="mb-4 grid grid-cols-2 gap-2">
          <Link to="/villes" search={{ axe: "france" }} className={axe === "france" ? cta("red") : cta("ghost")}>
            {text.france}
          </Link>
          <Link to="/villes" search={{ axe: "monde" }} className={axe === "monde" ? cta("red") : cta("ghost")}>
            {text.world}
          </Link>
        </div>
        <p className="max-w-2xl">{text.townsNote}</p>
        {note ? <p className="mt-4 font-semibold">{note}</p> : null}
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          { (axe === "monde" ? WORLD : TOWNS).map((town) => {
            const count = asks[town.slug] ?? 0;
            const stage = text.stages[stageIndex(count)];
            const goal = nextStage(count);
            return (
              <li key={town.slug} className="rounded-xl border border-night p-4">
                <p className="text-sm text-muted">{town.area}</p>
                <h2 className="font-display text-2xl">{town.name}</h2>
                <p className="mt-2 text-sm font-semibold text-red">{stage}</p>
                <p className="mt-1 tabular-nums">
                  {count.toLocaleString(locale === "fr" ? "fr-FR" : "en-GB")}
                  {goal ? ` / ${goal.toLocaleString(locale === "fr" ? "fr-FR" : "en-GB")}` : ""}
                </p>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-cream">
                  <div
                    className="h-full bg-red"
                    style={{ width: `${Math.min(100, (count / (goal ?? STAGES[STAGES.length - 1])) * 100)}%` }}
                  />
                </div>
                <button type="button" className={cta("ghost") + " mt-4"} disabled={mine.includes(town.slug)} onClick={() => ask(town.slug)}>
                  {mine.includes(town.slug) ? text.askedAlready : text.ask}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </SiteShell>
  );
}
