import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, SiteShell } from "@/components/site/shell";
import { useI18n } from "@/lib/i18n/locale";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Totolot — FAQ" },
      { name: "description", content: "Totolot est gratuit. Âge, lieux, remise des lots." },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  const { t } = useI18n();
  return (
    <SiteShell>
      <PageIntro title={t.faq.title} />
      <div className="mx-auto grid w-full max-w-3xl gap-3 px-5 pb-16 md:px-8">
        {t.faq.items.map((item) => (
          <details key={item.q} className="rounded-xl border border-night bg-white p-4" open>
            <summary className="cursor-pointer text-lg font-semibold">{item.q}</summary>
            <p className="mt-2">{item.a}</p>
          </details>
        ))}
      </div>
    </SiteShell>
  );
}
