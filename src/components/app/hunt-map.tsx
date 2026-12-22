import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import type { Place } from "@/lib/app/world";

type MapView = {
  setView: (center: [number, number], zoom: number) => void;
  flyTo: (center: [number, number], zoom: number) => void;
  remove: () => void;
  invalidateSize: () => void;
};

export function HuntMap({
  center,
  places,
  selectedId,
  user,
  onSelect,
}: {
  center: [number, number];
  places: Place[];
  selectedId?: string;
  user?: { lat: number; lng: number } | null;
  onSelect: (id: string) => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapView | null>(null);
  const layerRef = useRef<{ clearLayers: () => void } | null>(null);
  const onSelectRef = useRef(onSelect);
  const [ready, setReady] = useState(false);
  onSelectRef.current = onSelect;

  useEffect(() => {
    const node = host.current;
    if (!node) return;
    let cancelled = false;
    void (async () => {
      const L = await import("leaflet");
      if (cancelled || !host.current) return;
      const view = L.map(host.current, { zoomControl: false, attributionControl: true }).setView(center, 14);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19,
      }).addTo(view);
      L.control.zoom({ position: "topright" }).addTo(view);
      mapRef.current = view;
      layerRef.current = L.layerGroup().addTo(view);
      setReady(true);
      window.setTimeout(() => view.invalidateSize(), 80);
    })();
    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    mapRef.current?.flyTo(center, 14);
  }, [center]);

  useEffect(() => {
    const map = mapRef.current;
    const layer = layerRef.current;
    if (!map || !layer) return;
    let cancelled = false;
    void (async () => {
      const L = await import("leaflet");
      if (cancelled) return;
      layer.clearLayers();
      if (user) {
        L.circleMarker([user.lat, user.lng], {
          radius: 8,
          color: "#ffffff",
          weight: 3,
          fillColor: "#7b0e14",
          fillOpacity: 1,
        }).addTo(layer as unknown as L.LayerGroup);
      }
      for (const place of places) {
        const on = place.id === selectedId;
        const icon = L.divIcon({
          className: on ? "totolot-pin-on" : "totolot-pin",
          html: "<span></span>",
          iconSize: on ? [34, 34] : [28, 28],
          iconAnchor: on ? [17, 34] : [14, 28],
        });
        L.marker([place.lat, place.lng], { icon })
          .addTo(layer as unknown as L.LayerGroup)
          .on("click", () => onSelectRef.current(place.id));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [places, selectedId, user, ready]);

  return <div ref={host} className="hunt-map" />;
}
