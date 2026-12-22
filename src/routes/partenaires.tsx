import { createFileRoute } from "@tanstack/react-router";
import { LeadForm } from "@/components/site/lead-form";
import { PageIntro, SiteShell } from "@/components/site/shell";
import { useI18n } from "@/lib/i18n/locale";

export const Route = createFileRoute("/partenaires")({
  head: () => ({
    meta: [
      { title: "Totolot — Devenir partenaire" },
      {
        name: "description",
        content: "Un lieu où les gens sont déjà. Écrire à Totolot.",
      },
    ],
  }),
  component: OfferPage,
});

function OfferPage() {
  const { t } = useI18n();

  return (
    <SiteShell>
      <PageIntro kicker={t.offer.kicker} title={t.offer.title} lead={t.offer.lead} />
      <div className="mx-auto w-full max-w-xl px-5 pb-16 md:px-8">
        <LeadForm intention="rdv" />
      </div>
    </SiteShell>
  );
}
