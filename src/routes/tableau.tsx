import { createFileRoute, Link } from "@tanstack/react-router";
import { DashboardMock } from "@/components/site/dashboard";
import { cta, PageIntro, SiteShell } from "@/components/site/shell";
import { useI18n } from "@/lib/i18n/locale";

export const Route = createFileRoute("/tableau")({
  head: () => ({
    meta: [
      { title: "Totolot — Tableau de bord (maquette)" },
      { name: "description", content: "Maquette du tableau de bord Totolot : visites et lots retirés, chiffres d’exemple." },
    ],
  }),
  component: DashPage,
});

function DashPage() {
  const { t } = useI18n();
  return (
    <SiteShell>
      <PageIntro title={t.dash.title} lead={t.dash.lead} />
      <div className="mx-auto w-full max-w-6xl px-5 pb-16 md:px-8">
        <DashboardMock />
        <Link to="/commerce" className={cta("ghost") + " mt-6"}>
          {t.merchant.title}
        </Link>
      </div>
    </SiteShell>
  );
}
