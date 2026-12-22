import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, SiteShell } from "@/components/site/shell";
import { useI18n } from "@/lib/i18n/locale";

export const Route = createFileRoute("/securite")({
  head: () => ({
    meta: [
      { title: "Totolot — Sécurité / Safety" },
      { name: "description", content: "Enfants accompagnés, prudence dans la rue, lots dans un magasin ouvert." },
    ],
  }),
  component: SafetyPage,
});

function SafetyPage() {
  const { t } = useI18n();
  return (
    <SiteShell>
      <PageIntro title={t.safety.title} />
      <ul className="mx-auto grid w-full max-w-3xl gap-3 px-5 pb-16 md:px-8">
        {t.safety.items.map((item) => (
          <li key={item} className="rounded-xl bg-night p-5 text-lg text-white">
            {item}
          </li>
        ))}
      </ul>
    </SiteShell>
  );
}
