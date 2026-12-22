import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, SiteShell } from "@/components/site/shell";
import { useI18n } from "@/lib/i18n/locale";

export const Route = createFileRoute("/reglement")({
  head: () => ({
    meta: [
      { title: "Totolot — Règlement / Rules" },
      { name: "description", content: "Règlement du pilote Totolot. Jeu gratuit, lot remis au comptoir." },
    ],
  }),
  component: RulesPage,
});

function RulesPage() {
  const { t } = useI18n();
  return (
    <SiteShell>
      <PageIntro title={t.legal.rules} />
      <p className="mx-auto w-full max-w-3xl px-5 pb-16 text-lg md:px-8">{t.legal.rulesBody}</p>
    </SiteShell>
  );
}
