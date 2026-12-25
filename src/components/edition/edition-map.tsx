import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import type { EditionTreasure } from "@/lib/edition/catalog";
import { pinColor } from "@/lib/edition/art";

export function EditionMap({
  treasures,
  onSelect,
}: {
  treasures: EditionTreasure[];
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
        const marker = L.circleMarker([treasure.latitude, treasure.longitude], {
          radius: treasure.rarity === "Légendaire" ? 11 : 8,
          color: "#07111a",
          weight: 2,
          fillColor: pinColor[treasure.rarity],
          fillOpacity: 1,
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
  }, [treasures]);

  return <div ref={host} className="google-map" />;
}
