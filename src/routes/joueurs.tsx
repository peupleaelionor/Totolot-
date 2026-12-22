import { createFileRoute, Link } from "@tanstack/react-router";
import { cta, PageIntro, Photo, SiteShell } from "@/components/site/shell";

export const Route = createFileRoute("/joueurs")({
  head: () => ({
    meta: [
      { title: "Pour les joueurs — Totolot" },
      {
        name: "description",
        content:
          "Familles, enfants, adultes : une chasse gratuite à Bordeaux, des énigmes sur la ville et des lots chez les commerçants.",
      },
    ],
  }),
  component: PlayersPage,
});

const lots = [
  { name: "Le croissant du matin", where: "Boulangerie du quartier" },
  { name: "Un chocolat chaud", where: "Café de la place" },
  { name: "Bon gourmand", where: "Marché couvert" },
  { name: "Une glace à partager", where: "Glacier, l’après-midi" },
  { name: "Dégustation courte", where: "Caviste ou torréfacteur" },
  { name: "Atelier découverte", where: "Commerce ou association" },
];

const publics = [
  {
    title: "Les familles",
    text: "Mercredi, samedi, dimanche. Un parcours d’une heure, pensé pour marcher avec des enfants sans courir après un score.",
  },
  {
    title: "Les enfants",
    text: "Des questions courtes, des indices visuels, la fierté d’avoir trouvé. Les plus jeunes jouent avec un adulte.",
  },
  {
    title: "Les adultes",
    text: "Des énigmes un cran au-dessus : histoire du lieu, spécialité de la maison, détail qu’on ne voit plus. Idéal entre amis ou après le travail.",
  },
];

function PlayersPage() {
  return (
    <SiteShell>
      <PageIntro
        eyebrow="Pour celles et ceux qui jouent"
        title="Chercher, deviner, repartir avec quelque chose du coin."
        lead="Totolot n’est pas un jeu de points. C’est une balade qui se termine chez quelqu’un : un lot choisi par un commerçant de Bordeaux, pas un badge à collectionner."
      />

      <div className="mx-auto w-full max-w-6xl px-5 pb-8 md:px-8">
        <Photo
          src="/photos/famille-rue.jpg"
          alt="Une famille marche dans une rue bordelaise en fin de journée, téléphone à la main."
          caption="On joue dehors. L’écran sert de boussole, pas de remplacement de la rue."
          ratio="16 / 9"
        />
      </div>

      <section className="mx-auto w-full max-w-6xl px-5 py-12 md:px-8 md:py-16">
        <h2 className="font-display text-3xl md:text-4xl">Trois façons de jouer</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {publics.map((item) => (
            <article key={item.title} className="rounded-xl border border-line bg-cream p-6">
              <h3 className="font-display text-2xl">{item.title}</h3>
              <p className="mt-3 text-pretty text-muted">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto w-full max-w-6xl px-5 py-14 md:px-8 md:py-20">
          <h2 className="font-display text-3xl md:text-4xl">Des lots qu’on peut vraiment utiliser</h2>
          <p className="mt-3 max-w-2xl text-pretty text-muted">
            Exemples de ce que les partenaires pourront proposer. Rien n’est encore en distribution : ce sont
            les récompenses qu’on construit avec les commerces du lancement.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {lots.map((lot) => (
              <li key={lot.name} className="rounded-xl bg-paper px-5 py-4">
                <p className="font-medium">{lot.name}</p>
                <p className="mt-1 text-sm text-muted">{lot.where}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-2 md:px-8 md:py-20">
        <div>
          <h2 className="font-display text-3xl md:text-4xl">Le trivia n’est pas un quiz scolaire</h2>
          <p className="mt-4 text-pretty text-muted">
            Une question sur la place où vous êtes. Une autre sur ce que vend la boutique d’en face. Les
            enfants répondent souvent plus vite. Les adultes apprennent un détail qu’ils n’avaient jamais lu.
          </p>
          <ul className="mt-6 space-y-3 text-ink">
            <li>Gratuit, sans achat obligatoire.</li>
            <li>Lieux publics, horaires des commerces.</li>
            <li>Pas d’argent qui change de mains dans la rue.</li>
            <li>Les données des enfants ne servent pas à autre chose que le jeu, avec un adulte.</li>
          </ul>
          <Link to="/contact" search={{ intention: "jouer" }} className={cta("wine") + " mt-8"}>
            Me prévenir au lancement
          </Link>
        </div>
        <Photo
          src="/photos/enigme.jpg"
          alt="Une mère et sa fille rient ensemble sur un banc, en regardant un téléphone."
          caption="Le moment du trivia : deux têtes, une question, la ville autour."
        />
      </section>
    </SiteShell>
  );
}
