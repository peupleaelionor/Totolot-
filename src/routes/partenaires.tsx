import { createFileRoute, Link } from "@tanstack/react-router";
import { LeadForm } from "@/components/site/lead-form";
import { cta, PageIntro, SiteShell } from "@/components/site/shell";
import { PILOT_DAYS, PILOT_EUR, PILOT_LOTS } from "@/lib/i18n/dictionaries";
import { useI18n } from "@/lib/i18n/locale";

export const Route = createFileRoute("/partenaires")({
  head: () => ({
    meta: [
      { title: "Totolot — Offre pilote / Pilot offer" },
      {
        name: "description",
        content: "Offre pilote Totolot : 490 € HT, 30 jours, jusqu’à 50 lots, QR et rendez-vous. Bordeaux first.",
      },
    ],
  }),
  component: OfferPage,
});

function OfferPage() {
  const { t, formatEuro } = useI18n();

  return (
    <SiteShell>
      <PageIntro kicker={t.offer.kicker} title={t.offer.title} lead={t.offer.lead} />
      <div className="mx-auto grid w-full max-w-6xl gap-6 px-5 pb-16 md:grid-cols-2 md:px-8">
        <section className="rounded-xl bg-night p-6 text-white md:p-8">
          <p className="text-sm font-semibold">{t.offer.priceLabel}</p>
          <p className="mt-2 font-display text-6xl tabular-nums">
            {formatEuro(PILOT_EUR)}
            <span className="ml-2 font-sans text-lg font-semibold">{t.offer.tax}</span>
          </p>
          <p className="mt-4 text-lg">
            {t.offer.durationLabel} · {PILOT_DAYS} {t.offer.days}
          </p>
          <p className="mt-1">
            {PILOT_LOTS} {t.offer.lots}
          </p>
          <h2 className="mt-8 font-display text-2xl">{t.offer.includes}</h2>
          <ul className="mt-4 grid gap-3">
            {t.offer.items.map((item) => (
              <li key={item} className="rounded-xl bg-gold px-4 py-3 text-night">
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3">
            <a className={cta("light")} href="/dossier-pilote.pdf" download>
              {t.offer.pdf}
            </a>
            <Link to="/qr" className={cta("red")}>
              {t.offer.qr}
            </Link>
            <Link to="/tableau" className={cta("light")}>
              {t.offer.dash}
            </Link>
          </div>
        </section>
        <div>
          <h2 className="font-display text-3xl">{t.offer.book}</h2>
          <div className="mt-4">
            <LeadForm intention="rdv" />
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
