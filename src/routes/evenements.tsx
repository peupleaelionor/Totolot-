import { createFileRoute, Link } from "@tanstack/react-router";
import { EditionShell } from "@/components/edition/shell";

export const Route = createFileRoute("/evenements")({
  head: () => ({
    meta: [
      { title: "Totolot — Événements" },
      { name: "description", content: "Aucune campagne en cours. Les lots physiques apparaîtront ici, avec un règlement." },
    ],
  }),
  component: EventsPage,
});

function EventsPage() {
  return (
    <EditionShell>
      <div className="page-heading">
        <p className="eyebrow">Événements & Lots</p>
        <h1>Aucune campagne en cours</h1>
        <p>Les campagnes avec lots physiques apparaîtront ici.</p>
      </div>
      <Link to="/" className="text-link">
        Retour à l’exploration
      </Link>
    </EditionShell>
  );
}
