import { createFileRoute, Link } from "@tanstack/react-router";
import { cta, SiteShell } from "@/components/site/shell";
import { events } from "@/lib/simulation";

export const Route = createFileRoute("/evenements")({
  head: () => ({
    meta: [
      { title: "Événements — Totolot" },
      {
        name: "description",
        content:
          "Marchés, fêtes, festivals : Totolot vise un maximum d’événements en France, en commençant par Bordeaux.",
      },
    ],
  }),
  component: EventsPage,
});

function EventsPage() {
  return (
    <SiteShell>
      <header className="mx-auto w-full max-w-6xl px-5 pt-12 pb-6 md:px-8 md:pt-16">
        <p className="text-sm font-medium text-wine">Bordeaux d’abord, la France ensuite</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight md:text-6xl">
          Un maximum d’événements. Le même jeu, partout.
        </h1>
        <p className="mt-4 max-w-xl text-lg text-pretty text-muted">
          Là où les gens sortent déjà : un marché, une fête de village, un festival, Noël. On pose la chasse
          dessus. Dix questions, un lot du coin.
        </p>
      </header>
      <ul className="mx-auto grid w-full max-w-6xl gap-3 px-5 pb-12 sm:grid-cols-2 md:px-8 lg:grid-cols-3">
        {events.map((event, i) => (
          <li
            key={event.name + event.where}
            className="pop-in rounded-xl border border-line bg-cream p-5"
            style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
          >
            <p className="text-sm text-wine">{event.now ? "Bordeaux · maintenant" : event.when}</p>
            <h2 className="mt-2 font-display text-2xl">{event.name}</h2>
            <p className="mt-1 text-muted">{event.where}</p>
          </li>
        ))}
      </ul>
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 pb-16 sm:flex-row md:px-8">
        <Link to="/jouer" className={cta("wine")}>
          Essayer les 10 questions
        </Link>
        <Link to="/contact" search={{ intention: "partenaire" }} className={cta("ghost")}>
          Proposer un événement
        </Link>
      </div>
    </SiteShell>
  );
}
