import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import type { EditionTreasure } from "@/lib/edition/catalog";
import { pinColor } from "@/lib/edition/art";

export function EditionMap({
  treasures,
  found = [],
  onSelect,
}: {
  treasures: EditionTreasure[];
  found?: string[];
  onSelect: (id: string) => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;

  useEffect(() => {
    const node = host.current;
    if (!node) return;
    let cancelled = false;
    let map: { remove: () => void } | null = null;
    void (async () => {
      const L = await import("leaflet");
      if (cancelled || !host.current) return;
      const view = L.map(host.current, { zoomControl: false }).setView([46.6, 2.4], 5);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap",
      }).addTo(view);
      for (const treasure of treasures) {
        const seen = found.includes(treasure.id);
        const marker = L.circleMarker([treasure.latitude, treasure.longitude], {
          radius: treasure.rarity === "Légendaire" ? 11 : 8,
          color: seen ? "#8a1f24" : "#07080b",
          weight: 2,
          fillColor: pinColor[treasure.rarity],
          fillOpacity: seen ? 1 : 0.45,
        }).addTo(view);
        marker.on("click", () => onSelectRef.current(treasure.id));
        marker.bindTooltip(treasure.city);
      }
      map = view;
      window.setTimeout(() => view.invalidateSize(), 80);
    })();
    return () => {
      cancelled = true;
      map?.remove();
    };
  }, [treasures, found]);

  return <div ref={host} className="google-map" />;
}
