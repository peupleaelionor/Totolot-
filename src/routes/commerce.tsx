import { createFileRoute, Link } from "@tanstack/react-router";
import { DashboardMock } from "@/components/site/dashboard";
import { QrDemo } from "@/components/site/qr-demo";
import { cta, PageIntro, SiteShell } from "@/components/site/shell";
import { useI18n } from "@/lib/i18n/locale";

export const Route = createFileRoute("/commerce")({
  head: () => ({
    meta: [
      { title: "Totolot — Espace commerçant" },
      { name: "description", content: "Espace commerçant Totolot, en maquette : tableau de bord et validation QR." },
    ],
  }),
  component: MerchantPage,
});

function MerchantPage() {
  const { t } = useI18n();
  return (
    <SiteShell>
      <PageIntro title={t.merchant.title} lead={t.merchant.lead} />
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 pb-16 md:px-8">
        <DashboardMock />
        <QrDemo />
        <Link to="/partenaires" className={cta("red")}>
          {t.offer.book}
        </Link>
      </div>
    </SiteShell>
  );
}
