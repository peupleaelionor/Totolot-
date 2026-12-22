import { createFileRoute, Link } from "@tanstack/react-router";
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
          "À Bordeaux, dix questions sur un marché, une fête ou un festival. Un vrai lot chez le commerçant. Offre pilote 490 € HT.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const { t, formatEuro } = useI18n();
  const here = t.events.filter((event) => event.now);

  return (
    <SiteShell>
      <section className="bg-night text-white">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-12 md:px-8 md:py-24">
          <div className="rise md:col-span-7">
            <p className="text-sm font-semibold tracking-wide text-gold">{t.home.kicker}</p>
            <h1 className="mt-4 font-display text-6xl leading-[0.92] text-white md:text-8xl">
              {t.home.titleA}
              <span className="block">{t.home.titleB}</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-white">{t.home.lead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/jouer" className={cta("blue")}>
                {t.home.play}
              </Link>
              <Link to="/partenaires" className={cta("light")}>
                {t.home.offer}
              </Link>
            </div>
          </div>
          <div className="rounded-xl bg-white p-6 text-night md:col-span-5">
            <p className="text-sm font-semibold text-blue">{t.prizes.title}</p>
            <ul className="mt-4 grid gap-3">
              {t.prizes.items.slice(0, 3).map((item) => (
                <li key={item.name} className="border-b border-gold pb-3 last:border-0 last:pb-0">
                  <p className="font-display text-2xl">{item.name}</p>
                  <p className="text-sm text-muted">{item.place}</p>
                </li>
              ))}
            </ul>
            <Link to="/jouer" className={cta("red") + " mt-6"}>
              {t.play.start}
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <h2 className="font-display text-4xl md:text-5xl">{t.home.stepsTitle}</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {t.home.steps.map((step) => (
              <li key={step.n} className="rounded-xl border border-gold bg-white p-6">
                <p className="font-display text-5xl text-night tabular-nums">{step.n}</p>
                <h3 className="mt-3 font-display text-2xl">{step.title}</h3>
                <p className="mt-2 text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-gold bg-gold-soft">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8">
          <h2 className="font-display text-4xl md:text-5xl">{t.prizes.title}</h2>
          <p className="mt-3 max-w-xl text-lg">{t.prizes.lead}</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {t.prizes.items.map((item) => (
              <li key={item.name} className="rounded-xl bg-white p-5">
                <p className="font-display text-2xl">{item.name}</p>
                <p className="mt-2 text-sm text-muted">{item.place}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-xl text-sm text-muted">{t.prizes.note}</p>
        </div>
      </section>

      <section className="bg-night text-white" id="partenaires">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:px-8 md:py-20">
          <div>
            <p className="text-sm font-semibold text-gold">{t.home.pilotKicker}</p>
            <h2 className="mt-2 font-display text-4xl leading-tight md:text-5xl">{t.home.pilotTitle}</h2>
            <p className="mt-4 max-w-md text-lg text-white">{t.home.pilotText}</p>
            <p className="mt-8 font-display text-6xl text-gold tabular-nums">
              {formatEuro(PILOT_EUR)}
              <span className="ml-2 font-sans text-lg font-semibold text-white">{t.offer.tax}</span>
            </p>
            <p className="mt-2 text-white">
              {PILOT_DAYS} {t.offer.days} · {PILOT_LOTS} {t.offer.lots}
            </p>
            <h3 className="mt-8 font-display text-2xl">{t.offer.includes}</h3>
            <ul className="mt-4 grid gap-2">
              {t.offer.items.map((item) => (
                <li key={item} className="rounded-xl bg-gold px-4 py-3 text-night">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-display text-3xl text-white">{t.offer.book}</h3>
            <div className="mt-4">
              <LeadForm intention="rdv" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-4xl">{t.home.eventsTitle}</h2>
            <Link to="/evenements" className="text-base font-semibold text-night underline">
              {t.nav.events}
            </Link>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {here.map((event) => (
              <li key={event.name} className="rounded-xl bg-night p-5 text-white">
                <p className="font-display text-2xl">{event.name}</p>
                <p className="mt-2 text-sm text-gold">
                  {event.where} · {event.when}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-gold bg-white">
        <div className="mx-auto w-full max-w-3xl px-5 py-16 md:px-8">
          <h2 className="font-display text-4xl">{t.faq.title}</h2>
          <div className="mt-6 divide-y divide-gold border-y border-gold">
            {t.faq.items.map((item) => (
              <details key={item.q} className="group py-4">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {item.q}
                  <span className="text-gold" aria-hidden>
                    +
                  </span>
                </summary>
                <p className="mt-2 max-w-xl text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gold-soft">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-16 md:grid-cols-2 md:px-8">
          <div>
            <h2 className="font-display text-4xl">{t.home.signupTitle}</h2>
            <p className="mt-4 max-w-md text-lg">{t.home.signupLead}</p>
            <Link to="/jouer" className={cta("red") + " mt-6"}>
              {t.home.play}
            </Link>
          </div>
          <LeadForm intention="jouer" />
        </div>
      </section>
    </SiteShell>
  );
}
