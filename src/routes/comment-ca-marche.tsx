import { createFileRoute, Link } from "@tanstack/react-router";
import { cta, PageIntro, Photo, SiteShell } from "@/components/site/shell";

export const Route = createFileRoute("/comment-ca-marche")({
  head: () => ({
    meta: [
      { title: "Comment ça marche — Totolot" },
      {
        name: "description",
        content:
          "Le parcours joueur et le parcours partenaire : carte, énigme, lot réel chez un commerçant de Bordeaux.",
      },
    ],
  }),
  component: HowPage,
});

const player = [
  {
    title: "Vous ouvrez la carte",
    text: "Totolot vous montre un trésor à distance de marche. Pas besoin de compte compliqué : une ville, un quartier, c’est parti.",
  },
  {
    title: "Vous cherchez sur place",
    text: "L’indice parle du lieu. Une façade, une date sur une plaque, le nom d’un plat à la carte. On lève les yeux, on ne reste pas collé à l’écran.",
  },
  {
    title: "Vous débloquez le lot",
    text: "Trivia pour les plus jeunes, énigme un peu plus fine pour les adultes. Une bonne réponse, et le commerçant vous remet ce qu’il a choisi.",
  },
  {
    title: "Vous revenez",
    text: "Un nouveau trésor la semaine d’après, un autre commerce, une autre place. Le jeu vit avec le quartier, pas malgré lui.",
  },
];

const partner = [
  {
    title: "Vous dites ce que vous pouvez offrir",
    text: "Un café, un croissant, un bon de 5 €, une dégustation courte. Vous fixez le nombre de lots et les horaires où vous pouvez recevoir.",
  },
  {
    title: "On place le trésor devant chez vous",
    text: "L’indice mène jusqu’à votre porte, pas à un point perdu dans un parc. Les joueurs arrivent quand vous êtes ouvert.",
  },
  {
    title: "Vous accueillez, simplement",
    text: "Ils montrent l’écran, vous donnez le lot. Deux minutes. Vous pouvez ajouter un mot sur la maison, la carte, le marché.",
  },
  {
    title: "Vous voyez si ça marche",
    text: "Combien de passages, quels créneaux, quels lots partent. Assez pour décider de continuer — sans tableau de bord illisible.",
  },
];

function HowPage() {
  return (
    <SiteShell>
      <PageIntro
        eyebrow="Les deux côtés du jeu"
        title="Un parcours pour marcher. Un parcours pour ouvrir sa porte."
        lead="Totolot relie une famille qui a une heure devant elle et un commerce qui veut être découvert. Voici exactement ce que chacun fait."
      />

      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 pb-16 md:px-8 md:pb-24">
        <section className="grid items-start gap-8 md:grid-cols-2">
          <Photo
            src="/photos/enigme.jpg"
            alt="Une mère et sa fille sur un banc de pierre, penchées sur un téléphone, en train de résoudre une énigme."
            caption="L’énigme se joue à deux. Le lot, lui, est bien réel."
          />
          <div>
            <h2 className="font-display text-3xl md:text-4xl">Côté joueur</h2>
            <ol className="mt-6 space-y-5">
              {player.map((step, i) => (
                <li key={step.title} className="grid grid-cols-[auto_1fr] gap-4">
                  <span className="font-display text-2xl text-gold tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-medium">{step.title}</h3>
                    <p className="mt-1 text-pretty text-muted">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Link to="/joueurs" className={cta("wine") + " mt-8"}>
              Voir les lots et le jeu
            </Link>
          </div>
        </section>

        <section className="grid items-start gap-8 md:grid-cols-2">
          <div className="md:order-2">
            <Photo
              src="/photos/boulangerie.jpg"
              alt="Une boulangère tend un sachet en papier à une jeune fille, au comptoir."
              caption="Le trésor se retire au comptoir, pendant les heures d’ouverture."
            />
          </div>
          <div className="md:order-1">
            <h2 className="font-display text-3xl md:text-4xl">Côté partenaire</h2>
            <ol className="mt-6 space-y-5">
              {partner.map((step, i) => (
                <li key={step.title} className="grid grid-cols-[auto_1fr] gap-4">
                  <span className="font-display text-2xl text-gold tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-medium">{step.title}</h3>
                    <p className="mt-1 text-pretty text-muted">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Link to="/partenaires" className={cta("navy") + " mt-8"}>
              Voir l’offre partenaires
            </Link>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
