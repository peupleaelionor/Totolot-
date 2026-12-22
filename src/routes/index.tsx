import { createFileRoute, Link } from "@tanstack/react-router";
import { LeadForm } from "@/components/site/lead-form";
import { Mark, cta, SiteShell } from "@/components/site/shell";
import { useI18n } from "@/lib/i18n/locale";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Totolot — Ta ville est un trésor" },
      {
        name: "description",
        content: "Tu es sur place. Dix questions. Le lot se débloque. Your city is the treasure.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const { t } = useI18n();
  const grounds = t.events.filter((event) => event.now);

  return (
    <SiteShell>
      <section className="bg-night text-white">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-12 md:px-8 md:py-24">
          <div className="rise md:col-span-7">
            <h1 className="font-display text-6xl leading-[0.92] text-white md:text-8xl">
              {t.home.titleA}
              <span className="block">{t.home.titleB}</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-white">{t.home.lead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/jouer" className={cta("blue")}>
                {t.home.play}
              </Link>
              <Link to="/partenaires" className={cta("light")}>
                {t.home.offer}
              </Link>
            </div>
          </div>
          <div className="flex justify-center md:col-span-5">
            <Mark className="size-40 md:size-52" />
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <h2 className="font-display text-4xl md:text-5xl">{t.home.stepsTitle}</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {t.home.steps.map((step) => (
              <li key={step.n} className="rounded-xl bg-cream p-6">
                <p className="font-display text-5xl text-red tabular-nums">{step.n}</p>
                <h3 className="mt-3 font-display text-2xl">{step.title}</h3>
                <p className="mt-2 text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
          <Link to="/jouer" className={cta("red") + " mt-8"}>
            {t.play.start}
          </Link>
        </div>
      </section>

      <section className="border-y border-night bg-white">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8">
          <h2 className="font-display text-4xl">{t.home.eventsTitle}</h2>
          <p className="mt-3 max-w-md text-lg">{t.eventsLead}</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {grounds.map((event) => (
              <li key={event.name} className="rounded-xl bg-night p-5 text-white">
                <p className="font-display text-2xl">{event.name}</p>
                <p className="mt-2 text-sm text-white">
                  {event.where} · {event.when}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto w-full max-w-3xl px-5 py-16 md:px-8">
          <h2 className="font-display text-4xl">{t.faq.title}</h2>
          <div className="mt-6 divide-y divide-night border-y border-night">
            {t.faq.items.map((item) => (
              <details key={item.q} className="py-4">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {item.q}
                </summary>
                <p className="mt-2 max-w-xl text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream" id="partenaires">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-16 md:grid-cols-2 md:px-8">
          <div>
            <p className="text-sm font-semibold text-red">{t.home.pilotKicker}</p>
            <h2 className="mt-2 font-display text-4xl">{t.home.pilotTitle}</h2>
            <p className="mt-4 max-w-md text-lg">{t.home.pilotText}</p>
          </div>
          <LeadForm intention="rdv" />
        </div>
      </section>
    </SiteShell>
  );
}
