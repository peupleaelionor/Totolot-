import { createFileRoute, Link } from "@tanstack/react-router";
import { Compass, Gift, Store, Landmark, MapPinned, Ticket } from "lucide-react";
import { cta, Eyebrow, Photo, SiteShell } from "@/components/site/shell";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Totolot — Une vraie chasse au trésor dans ta ville" },
      {
        name: "description",
        content:
          "Familles, enfants, adultes : suivez la carte, résolvez une énigme, repartez avec un lot réel chez un commerçant de Bordeaux.",
      },
    ],
  }),
  component: Home,
});

const steps = [
  {
    n: "01",
    title: "La carte s’allume",
    text: "Un trésor apparaît près de chez vous. Vous marchez, en famille ou entre amis.",
  },
  {
    n: "02",
    title: "L’énigme du lieu",
    text: "Une question sur le quartier, une vitrine, une place. Enfants et adultes jouent ensemble.",
  },
  {
    n: "03",
    title: "Le lot, en vrai",
    text: "Café, viennoiserie, bon du marché : on le retire chez le commerçant, pas dans une boîte virtuelle.",
  },
];

const faqs = [
  {
    q: "C’est payant pour jouer ?",
    a: "Non. La chasse est gratuite. Les lots viennent des commerçants, des marchés et des partenaires qui veulent faire venir du monde.",
  },
  {
    q: "Les enfants peuvent jouer ?",
    a: "Oui, avec un adulte pour les plus jeunes. Tout se passe dans des lieux publics. Le lot se retire en magasin : pas d’échange d’argent dans la rue.",
  },
  {
    q: "Je tiens un commerce. Qu’est-ce que j’y gagne ?",
    a: "Du passage devant chez vous, des gens qui poussent la porte, et une raison de revenir. Vous choisissez le lot — souvent quelque chose que vous offrez déjà.",
  },
  {
    q: "Où est-ce que ça commence ?",
    a: "À Bordeaux. Ensuite, ville par ville, village par village, là où une mairie, un office ou des commerçants veulent animer le centre.",
  },
];

function Home() {
  return (
    <SiteShell>
      <section className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 pt-10 pb-16 md:grid-cols-12 md:px-8 md:pt-16 md:pb-24">
        <div className="rise md:col-span-6">
          <Eyebrow>Lancement à Bordeaux</Eyebrow>
          <h1 className="mt-4 font-display text-4xl leading-none text-ink md:text-6xl">
            Une vraie chasse au trésor dans ta ville,{" "}
            <span className="italic text-wine">avec des lots réels.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-pretty text-muted">
            Les commerçants placent les trésors. Les joueurs gagnent des récompenses du coin.
            Trivia, énigmes, et à la clé : de quoi revenir au centre-ville.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" search={{ intention: "jouer" }} className={cta("wine")}>
              Je veux jouer
            </Link>
            <Link to="/contact" search={{ intention: "partenaire" }} className={cta("ghost")}>
              Devenir partenaire
            </Link>
          </div>
          <p className="mt-4 text-sm text-muted">D’abord Bordeaux, puis les villes et villages autour.</p>
        </div>
        <div className="rise md:col-span-6" style={{ animationDelay: "120ms" }}>
          <Photo
            src="/photos/famille-rue.jpg"
            alt="Un père et ses deux enfants marchent dans une rue de pierre claire, téléphone en main."
            caption="Le mercredi, dans les rues de Bordeaux."
            ratio="4 / 3"
          />
        </div>
      </section>

      <section className="border-y border-line bg-sand">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-10 md:grid-cols-3 md:px-8">
          {[
            { icon: MapPinned, title: "Dans ta ville", text: "Pas un décor inventé. Les places, les quais, les commerces que vous connaissez." },
            { icon: Gift, title: "Des lots du coin", text: "Un croissant, un café, un bon du marché. Quelque chose qu’on peut tenir dans la main." },
            { icon: Compass, title: "Pour tous les âges", text: "Les enfants adorent chercher. Les adultes redécouvrent un quartier qu’ils traversent trop vite." },
          ].map((item) => (
            <div key={item.title} className="flex gap-4">
              <item.icon className="mt-1 size-5 shrink-0 text-gold" aria-hidden />
              <div>
                <h2 className="font-display text-2xl">{item.title}</h2>
                <p className="mt-2 text-pretty text-muted">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>En trois temps</Eyebrow>
            <h2 className="mt-3 max-w-xl font-display text-4xl md:text-5xl">Comment ça marche</h2>
          </div>
          <Link to="/comment-ca-marche" className="text-sm font-medium text-wine underline-offset-4 hover:underline">
            Voir les deux parcours
          </Link>
        </div>
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {steps.map((step) => (
            <li key={step.n} className="rounded-xl border border-line bg-cream p-6">
              <p className="font-display text-3xl text-gold tabular-nums">{step.n}</p>
              <h3 className="mt-4 font-display text-2xl">{step.title}</h3>
              <p className="mt-2 text-pretty text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <article className="rounded-xl bg-wine p-6 text-cream">
            <p className="text-sm font-medium tracking-wide text-gold-soft">Côté joueur</p>
            <p className="mt-3 font-display text-2xl text-pretty">
              Vous suivez, vous jouez, vous repartez avec quelque chose du quartier.
            </p>
            <Link to="/joueurs" className={cnLight()}>
              L’expérience joueur
            </Link>
          </article>
          <article className="rounded-xl bg-navy p-6 text-cream">
            <p className="text-sm font-medium tracking-wide text-gold-soft">Côté partenaire</p>
            <p className="mt-3 font-display text-2xl text-pretty">
              Vous placez le trésor. Les gens viennent jusqu’à votre porte.
            </p>
            <Link to="/partenaires" className={cnLight()}>
              L’intérêt pour un commerce
            </Link>
          </article>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:px-8 md:py-24">
          <Photo
            src="/photos/quais.jpg"
            alt="Les quais de pierre de Bordeaux en fin d’après-midi, des familles qui se promènent."
            caption="Redonner une raison de flâner — et de s’arrêter."
          />
          <div>
            <Eyebrow>Pourquoi Totolot</Eyebrow>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">
              Redynamiser les centres, soutenir ceux qui y travaillent.
            </h2>
            <p className="mt-4 text-pretty text-muted">
              Les villes ne manquent pas d’animations d’un soir. Il leur manque des raisons simples de
              revenir : un jeu qui mène devant une vitrine, un lot qui se retire chez l’artisan, une
              énigme qui parle du lieu.
            </p>
            <ul className="mt-6 space-y-3 text-ink">
              <li className="flex gap-3">
                <Store className="mt-0.5 size-5 shrink-0 text-wine" aria-hidden />
                Les commerçants choisissent ce qu’ils offrent.
              </li>
              <li className="flex gap-3">
                <Landmark className="mt-0.5 size-5 shrink-0 text-wine" aria-hidden />
                Mairies et offices peuvent porter un parcours de saison.
              </li>
              <li className="flex gap-3">
                <Ticket className="mt-0.5 size-5 shrink-0 text-wine" aria-hidden />
                Les marques locales sponsorisent un quartier, pas un panneau.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <Eyebrow>Objectifs du premier terrain</Eyebrow>
        <h2 className="mt-3 max-w-2xl font-display text-4xl md:text-5xl">
          Ce qu’on prépare à Bordeaux, pas des chiffres déjà atteints.
        </h2>
        <dl className="mt-10 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["80", "commerces visés pour ouvrir"],
            ["12", "parcours de quartier"],
            ["1", "ville pour commencer"],
            ["0 €", "pour jouer, toujours"],
          ].map(([k, v]) => (
            <div key={v} className="bg-cream p-6">
              <dt className="font-display text-4xl text-wine tabular-nums">{k}</dt>
              <dd className="mt-2 text-sm text-muted">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="faq" className="border-t border-line bg-sand">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <h2 className="font-display text-4xl">Questions simples</h2>
          <div className="mt-8 divide-y divide-line border-y border-line">
            {faqs.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium">
                  {item.q}
                  <span className="text-gold transition-transform duration-200 group-open:rotate-45" aria-hidden>
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pt-3 text-pretty text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <div className="rounded-xl bg-wine px-6 py-10 text-cream md:px-12 md:py-14">
          <h2 className="max-w-xl font-display text-4xl md:text-5xl">
            Vous voulez jouer, ou faire venir du monde chez vous ?
          </h2>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" search={{ intention: "jouer" }} className={cta("light")}>
              Je veux jouer
            </Link>
            <Link to="/contact" search={{ intention: "partenaire" }} className={cta("light")}>
              Devenir partenaire
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

function cnLight() {
  return "mt-6 inline-flex min-h-11 items-center text-sm font-medium text-gold-soft underline-offset-4 hover:underline";
}
