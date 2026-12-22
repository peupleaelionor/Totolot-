import { createFileRoute } from "@tanstack/react-router";
import { LeadForm } from "@/components/site/lead-form";
import { PageIntro, SiteShell } from "@/components/site/shell";
import { useI18n } from "@/lib/i18n/locale";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Totolot — Contact" },
      { name: "description", content: "Écrire à Totolot. Le formulaire envoie un message et un e-mail de confirmation." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { t } = useI18n();
  return (
    <SiteShell>
      <PageIntro title="Contact" lead={t.signature} />
      <div className="mx-auto grid w-full max-w-6xl gap-6 px-5 pb-16 md:grid-cols-2 md:px-8">
        <LeadForm intention="partenaire" />
        <LeadForm intention="jouer" />
      </div>
    </SiteShell>
  );
}
