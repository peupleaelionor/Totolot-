import { createFileRoute, Link } from "@tanstack/react-router";
import { cta, PageIntro, Photo, SiteShell } from "@/components/site/shell";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: "Vision — Totolot" },
      {
        name: "description",
        content:
          "Totolot veut redonner des raisons d’aller au centre-ville et de soutenir l’économie locale, en commençant par Bordeaux.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteShell>
      <PageIntro
        eyebrow="La vision"
        title="Des villes où l’on a encore une raison de sortir."
        lead="Totolot est né d’un constat simple, à Bordeaux comme ailleurs : les centres se vident quand plus rien ne donne envie de faire le détour. Un jeu peut être cette raison — s’il mène chez les gens qui font vivre la rue."
      />

      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <Photo
          src="/photos/quais.jpg"
          alt="Promenade sur les quais de Bordeaux, façades claires et lumière de fin de journée."
          caption="Bordeaux d’abord. Le modèle doit marcher ici avant d’être recopié."
          ratio="16 / 9"
        />
      </div>

      <section className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-14 md:grid-cols-12 md:px-8 md:py-20">
        <div className="md:col-span-5">
          <h2 className="font-display text-3xl md:text-4xl">Ce qu’on défend</h2>
        </div>
        <div className="space-y-8 md:col-span-7">
          <div>
            <h3 className="font-display text-2xl">L’économie locale n’est pas un décor</h3>
            <p className="mt-2 text-pretty text-muted">
              Le lot n’est pas un goodie imprimé à l’autre bout du pays. C’est le café d’en face, le pain du
              matin, le fromage du marché. L’argent du jeu reste dans la rue où il a été joué.
            </p>
          </div>
          <div>
            <h3 className="font-display text-2xl">Les villages aussi, pas seulement les métropoles</h3>
            <p className="mt-2 text-pretty text-muted">
              Bordeaux ouvre le chemin parce que les commerces, les quais et les quartiers y sont denses.
              Ensuite, le même geste peut animer un bourg : trois enseignes, une place, un office de tourisme.
            </p>
          </div>
          <div>
            <h3 className="font-display text-2xl">Un ton clair, sans jargon</h3>
            <p className="mt-2 text-pretty text-muted">
              On ne parle pas de « gamification du retail ». On parle d’une famille qui marche vingt minutes
              et d’un boulanger qui voit entrer des gens qu’il ne connaissait pas.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-sand">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-14 md:grid-cols-2 md:px-8 md:py-20">
          <div>
            <h2 className="font-display text-3xl md:text-4xl">Où on en est</h2>
            <ol className="mt-6 space-y-4 text-pretty text-muted">
              <li>
                <span className="font-medium text-ink">Maintenant. </span>
                Le site ouvre les listes : joueurs d’un côté, partenaires de l’autre.
              </li>
              <li>
                <span className="font-medium text-ink">Premier terrain. </span>
                Quelques quartiers de Bordeaux, avec des commerces qui acceptent de tester un mois.
              </li>
              <li>
                <span className="font-medium text-ink">Ensuite. </span>
                Les communes voisines qui veulent le même geste, une par une, sans se presser.
              </li>
            </ol>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/contact" search={{ intention: "partenaire" }} className={cta("wine")}>
                Proposer un lieu
              </Link>
              <Link to="/contact" search={{ intention: "jouer" }} className={cta("ghost")}>
                Jouer au lancement
              </Link>
            </div>
          </div>
          <Photo
            src="/photos/boulangerie.jpg"
            alt="Comptoir d’une boulangerie de quartier, lumière chaude, un sachet tendu à une cliente."
            caption="Le succès se mesure à une porte qui s’ouvre, pas à un classement."
          />
        </div>
      </section>
    </SiteShell>
  );
}
