import { createFileRoute, Link } from "@tanstack/react-router";
import { QuizFrames } from "@/components/site/quiz-frames";
import { cta, PageIntro, SiteShell } from "@/components/site/shell";
import { useI18n } from "@/lib/i18n/locale";

export const Route = createFileRoute("/comment-ca-marche")({
  head: () => ({
    meta: [
      { title: "Totolot — Comment jouer / How to play" },
      { name: "description", content: "Trois étapes pour jouer à Totolot, avec les écrans du quiz." },
    ],
  }),
  component: HowPage,
});

function HowPage() {
  const { t } = useI18n();
  return (
    <SiteShell>
      <PageIntro title={t.how.title} lead={t.how.lead} />
      <ol className="mx-auto grid w-full max-w-6xl gap-4 px-5 md:grid-cols-3 md:px-8">
        {t.home.steps.map((step) => (
          <li key={step.n} className="rounded-xl bg-night p-5 text-white">
            <p className="font-display text-4xl tabular-nums">{step.n}</p>
            <h2 className="mt-2 font-display text-2xl">{step.title}</h2>
            <p className="mt-2">{step.text}</p>
          </li>
        ))}
      </ol>
      <div className="mx-auto w-full max-w-6xl px-5 py-10 md:px-8">
        <QuizFrames />
        <Link to="/jouer" search={{ jour: false, duel: false }} className={cta("red") + " mt-8"}>
          {t.home.play}
        </Link>
      </div>
    </SiteShell>
  );
}
