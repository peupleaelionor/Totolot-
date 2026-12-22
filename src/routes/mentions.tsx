import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, SiteShell } from "@/components/site/shell";
import { useI18n } from "@/lib/i18n/locale";

export const Route = createFileRoute("/mentions")({
  head: () => ({
    meta: [
      { title: "Totolot — Mentions légales / Legal notice" },
      { name: "description", content: "Mentions légales de Totolot, projet de Kevin Bolele à Bordeaux." },
    ],
  }),
  component: LegalPage,
});

function LegalPage() {
  const { t } = useI18n();
  return (
    <SiteShell>
      <PageIntro title={t.legal.mentions} />
      <p className="mx-auto w-full max-w-3xl px-5 pb-16 text-lg md:px-8">{t.legal.mentionsBody}</p>
    </SiteShell>
  );
}
