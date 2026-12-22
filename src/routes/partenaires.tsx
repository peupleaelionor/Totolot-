import { createFileRoute, Link } from "@tanstack/react-router";
import { cta, PageIntro, Photo, SiteShell } from "@/components/site/shell";

export const Route = createFileRoute("/partenaires")({
  head: () => ({
    meta: [
      { title: "Pour les partenaires — Totolot" },
      {
        name: "description",
        content:
          "Commerçants, marchés, mairies, offices de tourisme et marques : faites venir des familles jusqu’à votre porte avec des lots locaux.",
      },
    ],
  }),
  component: PartnersPage,
});

const gains = [
  {
    title: "Du passage, pas une pub",
    text: "Les joueurs ne scrollent pas devant votre logo. Ils marchent jusqu’à vous, à l’heure où vous êtes ouvert.",
  },
  {
    title: "Vous restez maître du lot",
    text: "Vous décidez quoi offrir, combien, et quels jours. Un café du mardi peut suffire pour commencer.",
  },
  {
    title: "Une vitrine vivante",
    text: "Votre nom apparaît dans le parcours du quartier. Les familles vous découvrent avant même de pousser la porte.",
  },
  {
    title: "Utile aux collectivités",
    text: "Une mairie ou un office peut animer un centre sans installer de structure. Le jeu mène vers les commerces déjà là.",
  },
];

const offers = [
  {
    name: "Le commerce",
    who: "Boutique, café, artisan",
    text: "Quelques lots par semaine, devant chez vous. Vous testez sur un mois, vous voyez qui entre.",
  },
  {
    name: "Le quartier",
    who: "Marché, association de commerçants, office",
    text: "Un parcours qui relie plusieurs enseignes. Idéal un samedi de marché ou une semaine thématique.",
  },
  {
    name: "La saison",
    who: "Mairie, marque locale, office de tourisme",
    text: "Un fil rouge sur plusieurs semaines : fêtes, rentrée, vacances. La ville devient le terrain de jeu.",
  },
];

function PartnersPage() {
  return (
    <SiteShell>
      <PageIntro
        eyebrow="Commerçants, marchés, villes, marques"
        title="Les joueurs gagnent. Vous, vous gagnez une visite."
        lead="Totolot place vos lots sur la carte. Les familles viennent les chercher. Vous n’avez pas à devenir une entreprise de jeux : vous restez ce que vous êtes."
      />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 pb-12 md:grid-cols-2 md:px-8">
        <Photo
          src="/photos/terrasse.jpg"
          alt="Deux commerçants discutent à la terrasse d’un café bordelais, une tablette entre eux."
          caption="On construit l’offre autour d’une table, pas dans un appel d’offres."
        />
        <Photo
          src="/photos/marche.jpg"
          alt="Étals de fruits et de fleurs dans un marché couvert, un commerçant range sa marchandise."
          caption="Marchés, halles, rues commerçantes : le terrain est déjà là."
        />
      </div>

      <section className="mx-auto w-full max-w-6xl px-5 py-8 md:px-8 md:py-12">
        <h2 className="font-display text-3xl md:text-4xl">Ce que vous y gagnez</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {gains.map((item) => (
            <article key={item.title} className="rounded-xl border border-line bg-cream p-6">
              <h3 className="font-display text-2xl">{item.title}</h3>
              <p className="mt-3 text-pretty text-muted">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-navy text-cream">
        <div className="mx-auto w-full max-w-6xl px-5 py-14 md:px-8 md:py-20">
          <h2 className="max-w-2xl font-display text-3xl md:text-4xl">Comment l’économie tient</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <p className="text-pretty text-cream/85">
              <span className="block font-display text-2xl text-cream">Les joueurs</span>
              ne paient pas pour chasser. Le jeu reste une sortie, pas un achat.
            </p>
            <p className="text-pretty text-cream/85">
              <span className="block font-display text-2xl text-cream">Les partenaires</span>
              financent les lots qu’ils choisissent, et la visibilité devant leur porte.
            </p>
            <p className="text-pretty text-cream/85">
              <span className="block font-display text-2xl text-cream">Totolot</span>
              vit d’un accompagnement mensuel, léger pour un commerce, plus large pour une saison de ville.
            </p>
          </div>
          <p className="mt-8 max-w-2xl text-sm text-cream/70">
            Pas de grille tarifaire affichée : on cale le montant sur la taille du parcours, avant tout
            engagement. Un café du coin et une marque de saison n’ont pas la même conversation.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-14 md:px-8 md:py-20">
        <h2 className="font-display text-3xl md:text-4xl">Trois façons de commencer</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {offers.map((offer) => (
            <article key={offer.name} className="flex flex-col rounded-xl bg-sand p-6">
              <p className="text-sm text-wine">{offer.who}</p>
              <h3 className="mt-2 font-display text-2xl">{offer.name}</h3>
              <p className="mt-3 flex-1 text-pretty text-muted">{offer.text}</p>
            </article>
          ))}
        </div>
        <Link to="/contact" search={{ intention: "partenaire" }} className={cta("wine") + " mt-8"}>
          Parler d’un partenariat
        </Link>
      </section>
    </SiteShell>
  );
}
