import { createFileRoute } from "@tanstack/react-router";
import { CityMap } from "@/components/site/city-map";
import { PageIntro, SiteShell } from "@/components/site/shell";
import { useI18n } from "@/lib/i18n/locale";

export const Route = createFileRoute("/carte")({
  head: () => ({
    meta: [
      { title: "Totolot — Carte / Map" },
      { name: "description", content: "Carte du pilote Totolot à Bordeaux. Points de jeu et lots." },
    ],
  }),
  component: MapPage,
});

function MapPage() {
  const { t } = useI18n();
  return (
    <SiteShell>
      <PageIntro title={t.map.title} lead={t.map.lead} />
      <div className="mx-auto w-full max-w-6xl px-5 pb-10 md:px-8">
        <CityMap />
        <ul className="mt-6 grid gap-2 sm:grid-cols-2">
          {t.pins.map((pin) => (
            <li key={pin.name} className="flex items-center gap-3 rounded-xl border border-night px-4 py-3">
              <span className={"size-3 rounded-full border border-night " + (pin.reward ? "bg-gold" : "bg-night")} aria-hidden />
              <span>{pin.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </SiteShell>
  );
}
