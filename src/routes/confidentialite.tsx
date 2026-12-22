import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, SiteShell } from "@/components/site/shell";
import { useI18n } from "@/lib/i18n/locale";

export const Route = createFileRoute("/confidentialite")({
  head: () => ({
    meta: [
      { title: "Totolot — Confidentialité / Privacy" },
      { name: "description", content: "Pas de traceur publicitaire. Langue et score restent sur l’appareil." },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  const { t } = useI18n();
  return (
    <SiteShell>
      <PageIntro title={t.legal.privacy} />
      <p className="mx-auto w-full max-w-3xl px-5 pb-16 text-lg md:px-8">{t.legal.privacyBody}</p>
    </SiteShell>
  );
}
