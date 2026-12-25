import { createFileRoute } from "@tanstack/react-router";
import { Explore } from "@/components/edition/explore";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Totolot — L’aventure est partout" },
      { name: "description", content: "Cinq énigmes en France. Un coffre à la fois." },
    ],
  }),
  component: Explore,
});
