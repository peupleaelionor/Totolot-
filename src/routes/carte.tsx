import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, SiteShell } from "@/components/site/shell";
import { useI18n } from "@/lib/i18n/locale";

const spots = [
  { x: "18%", y: "28%", reward: false },
  { x: "62%", y: "18%", reward: true },
  { x: "40%", y: "48%", reward: false },
  { x: "72%", y: "58%", reward: true },
  { x: "28%", y: "70%", reward: true },
];

export const Route = createFileRoute("/carte")({
  head: () => ({
    meta: [
      { title: "Totolot — La carte" },
      { name: "description", content: "Le jeu suit le lieu. L'or est un lot. Le rouge est une manche." },
    ],
  }),
  component: MapPage,
});

function MapPage() {
  const { t } = useI18n();
  return (
    <SiteShell>
      <PageIntro title={t.map.title} lead={t.map.lead} />
      <div className="mx-auto w-full max-w-6xl px-5 pb-16 md:px-8">
        <div className="map-dots relative h-[28rem] overflow-hidden rounded-xl border border-night bg-cream">
          {spots.map((spot) => (
            <span
              key={`${spot.x}-${spot.y}`}
              className={"absolute size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white " + (spot.reward ? "bg-gold" : "bg-red")}
              style={{ left: spot.x, top: spot.y }}
            />
          ))}
        </div>
      </div>
    </SiteShell>
  );
}
