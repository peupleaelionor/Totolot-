import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro, SiteShell, cta } from "@/components/site/shell";
import { useI18n } from "@/lib/i18n/locale";

export const Route = createFileRoute("/evenements")({
  head: () => ({
    meta: [
      { title: "Totolot — Événements / Events" },
      { name: "description", content: "Événements Totolot : Bordeaux maintenant, puis la France. Markets, fairs, festivals." },
    ],
  }),
  component: EventsPage,
});

function EventsPage() {
  const { t } = useI18n();
  return (
    <SiteShell>
      <PageIntro title={t.eventsTitle} lead={t.eventsLead} />
      <ul className="mx-auto grid w-full max-w-6xl gap-3 px-5 pb-16 sm:grid-cols-2 md:px-8 lg:grid-cols-3">
        {t.events.map((event) => (
          <li key={`${event.where}-${event.name}`} className={event.now ? "rounded-xl bg-blue p-5 text-white" : "rounded-xl border border-night bg-white p-5"}>
            <p className="font-display text-2xl">{event.name}</p>
            <p className="mt-2">
              {event.where} · {event.when}
            </p>
            {event.now ? <p className="mt-3 text-sm font-semibold">{t.eventsNow}</p> : null}
          </li>
        ))}
      </ul>
      <div className="mx-auto w-full max-w-6xl px-5 pb-16 md:px-8">
        <Link to="/partenaires" className={cta("red")}>
          {t.nav.partner}
        </Link>
      </div>
    </SiteShell>
  );
}
