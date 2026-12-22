import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Match } from "@/components/site/match";
import { SiteShell, cta } from "@/components/site/shell";
import { useI18n } from "@/lib/i18n/locale";
import { quizCopy } from "@/lib/quiz/copy";
import { questionCount } from "@/lib/quiz/engine";
import { CATEGORIES, type Category } from "@/lib/quiz/generate";

export const Route = createFileRoute("/jouer")({
  validateSearch: (search: Record<string, unknown>) => ({
    jour: search.jour === true || search.jour === "1" || search.jour === "true",
    duel: search.duel === true || search.duel === "1" || search.duel === "true",
  }),
  head: () => ({
    meta: [
      { title: "Totolot — Jouer" },
      { name: "description", content: "Une manche ou une battle. Sept questions. Le lot se débloque." },
    ],
  }),
  component: PlayPage,
});

function PlayPage() {
  const { locale, t } = useI18n();
  const { jour, duel } = Route.useSearch();
  const text = quizCopy[locale];
  const [mode, setMode] = useState<"solo" | "battle" | null>(jour ? "solo" : duel ? "battle" : null);
  const [category, setCategory] = useState<Category | undefined>(undefined);
  const [daily, setDaily] = useState(jour);
  const [live, setLive] = useState(jour);

  return (
    <SiteShell>
      <div className="mx-auto w-full max-w-xl px-5 py-12 md:py-16">
        <h1 className="font-display text-5xl">{t.nav.play}</h1>
        <p className="mt-3 text-lg">{mode === "battle" ? text.battleLead : text.soloLead}</p>
        <p className="mt-2 text-sm text-muted">
          {text.pool} {questionCount(locale, category).toLocaleString(locale === "fr" ? "fr-FR" : "en-GB")}. {text.seen}
        </p>

        {!live ? (
          <div className="mt-8 grid gap-3">
            <div className="grid grid-cols-2 gap-3">
              <button type="button" className={mode === "solo" ? cta("red") : cta("ghost")} onClick={() => setMode("solo")}>
                {text.solo}
              </button>
              <button type="button" className={mode === "battle" ? cta("red") : cta("ghost")} onClick={() => setMode("battle")}>
                {text.battle}
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" className={!category ? cta("navy") : cta("ghost")} onClick={() => setCategory(undefined)}>
                {text.mix}
              </button>
              {CATEGORIES.map((item) => (
                <button key={item} type="button" className={category === item ? cta("navy") : cta("ghost")} onClick={() => setCategory(item)}>
                  {text.categories[item]}
                </button>
              ))}
            </div>
            <button type="button" className={cta("blue")} disabled={!mode} onClick={() => mode && setLive(true)}>
              {!mode ? text.back : mode === "battle" ? text.startBattle : text.start}
            </button>
          </div>
        ) : mode ? (
          <Match
            key={`${mode}-${category ?? "mix"}-${daily ? "jour" : "libre"}`}
            locale={locale}
            mode={mode}
            category={category}
            daily={daily}
            onExit={() => {
              setLive(false);
              setDaily(false);
            }}
          />
        ) : null}
      </div>
    </SiteShell>
  );
}
