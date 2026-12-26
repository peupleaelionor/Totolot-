import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { AdventureFrame, AdventurePlay } from "@/components/edition/play";
import { CityRiddles } from "@/components/edition/city-riddles";
import { FactDeck } from "@/components/edition/fact-deck";
import { EditionShell } from "@/components/edition/shell";
import { editionTreasures } from "@/lib/edition/catalog";

export const Route = createFileRoute("/treasure/$id")({
  loader: ({ params }) => {
    const treasure = editionTreasures.find((item) => item.id === params.id);
    if (!treasure) throw notFound();
    return treasure;
  },
  head: () => ({
    meta: [{ title: "Totolot — Aventure" }, { name: "description", content: "Une étape à la fois. Un fragment, puis le coffre." }],
  }),
  component: TreasurePage,
  notFoundComponent: () => (
    <p className="empty-state">
      Trésor introuvable. <Link to="/">Retour</Link>
    </p>
  ),
});

function TreasurePage() {
  const treasure = Route.useLoaderData();
  return (
    <EditionShell>
      <AdventureFrame treasure={treasure}>
        <CityRiddles cityId={treasure.id} />
        <AdventurePlay key={treasure.id} treasure={treasure} />
        <FactDeck id={treasure.id} />
      </AdventureFrame>
    </EditionShell>
  );
}
