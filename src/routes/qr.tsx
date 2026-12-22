import { createFileRoute } from "@tanstack/react-router";
import { QrDemo } from "@/components/site/qr-demo";
import { PageIntro, SiteShell } from "@/components/site/shell";
import { useI18n } from "@/lib/i18n/locale";

export const Route = createFileRoute("/qr")({
  head: () => ({
    meta: [
      { title: "Totolot — QR de validation" },
      { name: "description", content: "Démonstration de validation d’un lot Totolot par QR code." },
    ],
  }),
  component: QrPage,
});

function QrPage() {
  const { t } = useI18n();
  return (
    <SiteShell>
      <PageIntro title={t.qr.title} lead={t.qr.lead} />
      <div className="mx-auto w-full max-w-6xl px-5 pb-16 md:px-8">
        <QrDemo />
      </div>
    </SiteShell>
  );
}
