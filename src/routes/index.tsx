import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { Explore } from "@/components/edition/explore";

export const Route = createFileRoute("/")({
  validateSearch: z.object({
    q: z.string().optional(),
    filter: z.string().optional(),
  }),
  head: () => ({
    meta: [
      { title: "Totolot — L’aventure est partout" },
      { name: "description", content: "Explorez la France, résolvez des énigmes et collectionnez des trésors." },
    ],
  }),
  component: Index,
});

function Index() {
  const { q, filter } = Route.useSearch();
  return <Explore q={q ?? ""} filter={filter ?? "all"} />;
}
