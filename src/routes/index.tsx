import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { LeadForm } from "@/components/site/lead-form";
import { cta, SiteShell } from "@/components/site/shell";
import { PILOT_DAYS, PILOT_EUR, PILOT_LOTS } from "@/lib/i18n/dictionaries";
import { useI18n } from "@/lib/i18n/locale";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Totolot — Ta ville est un trésor" },
      {
        name: "description",
        content:
          "Chasse au trésor à Bordeaux, puis en France. 10 questions, un lot réel. Totolot: your city is the treasure.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const { t, formatEuro } = useI18n();

  return (
    <SiteShell>
      <section className="map-dots-light bg-night text-white">
        <div className="mx-auto grid w-full max-w-6xl items-end gap-10 px-5 py-16 md:grid-cols-12 md:px-8 md:py-24">
          <div className="rise md:col-span-7">
            <p className="text-sm font-semibold tracking-wide text-white">{t.home.kicker}</p>
            <h1 className="mt-4 font-display text-6xl leading-[0.92] text-white md:text-8xl">
              {t.home.titleA}
              <span className="block">{t.home.titleB}</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-white">{t.home.lead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/jouer" className={cta("red")}>
                {t.home.play}
              </Link>
              <Link to="/partenaires" className={cta("light")}>
                {t.home.offer}
              </Link>
            </div>
          </div>
          <Link
            to="/jouer"
            className="floaty block rounded-xl bg-blue p-6 text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:col-span-5"
          >
            <MapPin className="size-8" aria-hidden />
            <p className="mt-6 font-display text-4xl">{t.play.title}</p>
            <p className="mt-2 text-white">{t.eventsNow}</p>
            <p className="mt-8 text-base font-semibold">{t.play.start}</p>
          </Link>
        </div>
      </section>

      <section className="border-b border-night bg-white">
        <div className="mx-auto w-full max-w-6xl px-5 py-14 md:px-8">
          <h2 className="font-display text-4xl md:text-5xl">{t.home.stepsTitle}</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {t.home.steps.map((step) => (
              <li key={step.n} className="rounded-xl bg-night p-6 text-white">
                <p className="font-display text-5xl text-white tabular-nums">{step.n}</p>
                <h3 className="mt-3 font-display text-2xl">{step.title}</h3>
                <p className="mt-2 text-white">{step.text}</p>
              </li>
            ))}
          </ol>
          <Link to="/comment-ca-marche" className={cta("ghost") + " mt-8"}>
            {t.how.title}
          </Link>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-14 md:grid-cols-2 md:px-8 md:py-20">
          <div>
            <p className="text-sm font-semibold text-blue">{t.home.pilotKicker}</p>
            <h2 className="mt-2 font-display text-4xl leading-tight md:text-5xl">{t.home.pilotTitle}</h2>
            <p className="mt-4 max-w-md text-lg">{t.home.pilotText}</p>
            <p className="mt-8 font-display text-6xl tabular-nums">
              {formatEuro(PILOT_EUR)}
              <span className="ml-2 font-sans text-lg font-semibold">{t.offer.tax}</span>
            </p>
            <p className="mt-2 text-night">
              {PILOT_DAYS} {t.offer.days} · {PILOT_LOTS} {t.offer.lots}
            </p>
          </div>
          <LeadForm intention="rdv" />
        </div>
      </section>

      <section className="map-dots border-t border-night bg-white">
        <div className="mx-auto w-full max-w-6xl px-5 py-14 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-4xl">{t.eventsTitle}</h2>
            <Link to="/evenements" className="text-base font-semibold text-night underline">
              {t.nav.events}
            </Link>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {t.events.slice(0, 8).map((event) => (
              <li key={`${event.name}-${event.where}`} className="rounded-xl border border-night bg-white p-4">
                <p className="font-display text-xl">{event.name}</p>
                <p className="mt-1 text-sm">
                  {event.where} · {event.when}
                </p>
                {event.now ? <p className="mt-3 text-sm font-semibold text-blue">{t.eventsNow}</p> : null}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SiteShell>
  );
}
