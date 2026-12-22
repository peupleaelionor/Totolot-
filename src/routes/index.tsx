import { createFileRoute, Link } from "@tanstack/react-router";
import { cta, SiteShell } from "@/components/site/shell";
import { events } from "@/lib/simulation";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Totolot — Joue. Trouve. Gagne." },
      {
        name: "description",
        content:
          "Une chasse au trésor simple sur les événements. 10 questions, un lot réel. On commence à Bordeaux, puis partout en France.",
      },
    ],
  }),
  component: Home,
});

const steps = [
  { n: "1", title: "Tu arrives", text: "Marché, fête, festival. Bordeaux d’abord." },
  { n: "2", title: "Tu réponds", text: "10 questions. Courtes. Pour rire et chercher." },
  { n: "3", title: "Tu gagnes", text: "Un lot vrai, chez un commerçant du coin." },
];

function Home() {
  const preview = events.slice(0, 8);

  return (
    <SiteShell>
      <section className="mx-auto grid w-full max-w-6xl items-center gap-8 px-5 pt-8 pb-12 md:grid-cols-12 md:px-8 md:pt-14 md:pb-16">
        <div className="rise md:col-span-7">
          <p className="text-sm font-medium tracking-wide text-wine">Bordeaux, puis toute la France</p>
          <h1 className="mt-3 font-display text-5xl leading-none text-ink md:text-7xl">
            Joue.
            <span className="block italic text-wine">Trouve.</span>
            Gagne un vrai lot.
          </h1>
          <p className="mt-5 max-w-md text-lg text-pretty text-muted">
            Totolot pose une chasse sur les événements. Dix questions. Un trésor chez le commerçant.
            Rien de compliqué.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/jouer" className={cta("wine")}>
              Lancer les 10 questions
            </Link>
            <Link to="/evenements" className={cta("ghost")}>
              Voir les événements
            </Link>
          </div>
        </div>
        <div className="rise md:col-span-5" style={{ animationDelay: "80ms" }}>
          <Link
            to="/jouer"
            className="floaty block rounded-xl bg-navy p-6 text-cream shadow-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wine"
          >
            <p className="text-sm font-medium text-gold-soft">Simulation</p>
            <p className="mt-3 font-display text-3xl">Marché des Capucins</p>
            <p className="mt-1 text-cream/80">Bordeaux · samedi · 10 questions</p>
            <p className="mt-6 inline-flex min-h-11 items-center text-sm font-medium text-gold-soft">
              Jouer maintenant
            </p>
          </Link>
        </div>
      </section>

      <section className="border-y border-line bg-sand">
        <ol className="mx-auto grid w-full max-w-6xl gap-4 px-5 py-10 md:grid-cols-3 md:px-8">
          {steps.map((step) => (
            <li key={step.n} className="rounded-xl bg-cream p-5">
              <p className="font-display text-4xl text-gold tabular-nums">{step.n}</p>
              <h2 className="mt-2 font-display text-2xl">{step.title}</h2>
              <p className="mt-1 text-pretty text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-12 md:px-8 md:py-16">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-4xl">Un max d’événements</h2>
          <Link to="/evenements" className="text-sm font-medium text-wine underline-offset-4 hover:underline">
            Toute la liste
          </Link>
        </div>
        <ul className="mt-6 flex flex-wrap gap-2">
          {preview.map((event, i) => (
            <li
              key={event.name + event.where}
              className="pop-in rounded-full border border-line bg-cream px-4 py-2 text-sm"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <span className="font-medium">{event.name}</span>
              <span className="text-muted"> · {event.where}</span>
            </li>
          ))}
        </ul>
      </section>
    </SiteShell>
  );
}
