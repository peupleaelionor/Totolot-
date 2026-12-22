import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import { useI18n } from "@/lib/i18n/locale";

export function CityMap() {
  const host = useRef<HTMLDivElement>(null);
  const { t } = useI18n();

  useEffect(() => {
    const node = host.current;
    if (!node) return;
    let map: { remove: () => void } | null = null;
    let cancelled = false;

    void (async () => {
      const L = await import("leaflet");
      if (cancelled) return;
      const view = L.map(node, { scrollWheelZoom: false }).setView([44.842, -0.574], 13);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19,
      }).addTo(view);
      const styles = getComputedStyle(document.documentElement);
      const reward = styles.getPropertyValue("--color-gold").trim() || "#e4c27a";
      const place = styles.getPropertyValue("--color-night").trim() || "#3c1020";
      for (const pin of t.pins) {
        L.circleMarker([pin.lat, pin.lng], {
          radius: pin.reward ? 11 : 8,
          color: "#ffffff",
          weight: 2,
          fillColor: pin.reward ? reward : place,
          fillOpacity: 1,
        })
          .addTo(view)
          .bindPopup(pin.name);
      }
      map = view;
      view.invalidateSize();
    })();

    return () => {
      cancelled = true;
      map?.remove();
    };
  }, [t.pins]);

  return <div ref={host} className="h-[420px] w-full overflow-hidden rounded-xl border border-night bg-white" />;
}
