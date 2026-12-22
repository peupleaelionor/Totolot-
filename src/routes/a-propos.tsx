import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, SiteShell } from "@/components/site/shell";
import { useI18n } from "@/lib/i18n/locale";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: "Totolot — À propos / About" },
      { name: "description", content: "Totolot, porté par Kevin Bolele à Bordeaux. Mission, calendrier, pas de faux témoignages." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { t } = useI18n();
  return (
    <SiteShell>
      <PageIntro title={t.about.title} lead={t.about.lead} />
      <div className="mx-auto grid w-full max-w-6xl gap-4 px-5 pb-16 md:px-8">
        <p className="max-w-2xl text-lg">{t.about.who}</p>
        <p className="max-w-2xl">{t.about.team}</p>
        <p className="max-w-2xl">{t.about.quotes}</p>
        <p className="max-w-2xl">{t.about.social}</p>
        <h2 className="mt-6 font-display text-4xl">{t.about.calTitle}</h2>
        <ol className="grid gap-3 md:grid-cols-3">
          {t.about.cal.map((step, index) => (
            <li key={step.name} className={index === 0 ? "rounded-xl bg-blue p-5 text-white" : "rounded-xl border border-night p-5"}>
              <p className="text-sm font-semibold">{step.place}</p>
              <h3 className="mt-2 font-display text-3xl">{step.name}</h3>
              <p className="mt-2">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </SiteShell>
  );
}
