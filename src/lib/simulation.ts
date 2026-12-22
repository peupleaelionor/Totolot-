export type Choice = 0 | 1 | 2;

export type Question = {
  prompt: string;
  choices: [string, string, string];
  answer: Choice;
  why: string;
};

export const questions: Question[] = [
  {
    prompt: "Où commence Totolot ?",
    choices: ["À Bordeaux", "À Paris seulement", "Uniquement en ligne"],
    answer: 0,
    why: "Bordeaux ouvre la voie. Ensuite, les événements du pays.",
  },
  {
    prompt: "Qu’est-ce qu’on gagne ?",
    choices: ["Un lot réel", "Seulement des points", "De l’argent dans la rue"],
    answer: 0,
    why: "Café, croissant, bon du marché : quelque chose qu’on tient en main.",
  },
  {
    prompt: "C’est payant ?",
    choices: ["Non, c’est gratuit", "Oui, 10 euros", "Oui, le dimanche"],
    answer: 0,
    why: "Jouer ne coûte rien. Le lot vient du partenaire.",
  },
  {
    prompt: "Où retire-t-on le lot ?",
    choices: ["Chez le commerçant", "Dans un parking", "Par la poste"],
    answer: 0,
    why: "On pousse une vraie porte, pendant les heures d’ouverture.",
  },
  {
    prompt: "Qui peut jouer ?",
    choices: ["Familles, enfants, adultes", "Seulement les sportifs", "Seulement les touristes"],
    answer: 0,
    why: "Tout le monde. Les plus jeunes avec un adulte.",
  },
  {
    prompt: "Quel fleuve passe à Bordeaux ?",
    choices: ["La Garonne", "La Seine", "Le Rhône"],
    answer: 0,
    why: "Les quais sont un terrain de jeu tout trouvé.",
  },
  {
    prompt: "Un bon événement Totolot, c’est…",
    choices: ["Un marché, une fête, un festival", "Une autoroute", "Un bureau fermé"],
    answer: 0,
    why: "Là où les gens sont déjà dehors.",
  },
  {
    prompt: "Qui cache les trésors ?",
    choices: ["Les commerçants et les villes", "Une banque", "Personne"],
    answer: 0,
    why: "Eux choisissent le lot. Totolot amène les joueurs.",
  },
  {
    prompt: "Après Bordeaux, on vise quoi ?",
    choices: ["Un maximum d’événements en France", "Une seule rue", "Rien d’autre"],
    answer: 0,
    why: "Fêtes de village, marchés, courses, Noël : partout où il y a du monde.",
  },
  {
    prompt: "À quoi servent les 10 questions ?",
    choices: ["À débloquer le lot en s’amusant", "À remplacer la balade", "À noter les boutiques"],
    answer: 0,
    why: "On joue sur place. La bonne réponse ouvre le lot.",
  },
];

export type EventSpot = {
  name: string;
  where: string;
  when: string;
  now?: boolean;
};

export const events: EventSpot[] = [
  { name: "Marché des Capucins", where: "Bordeaux", when: "Samedi matin", now: true },
  { name: "Quais et miroir d’eau", where: "Bordeaux", when: "Après-midi", now: true },
  { name: "Fête de quartier", where: "Bordeaux", when: "Week-end", now: true },
  { name: "Marché de Noël", where: "Bordeaux", when: "Décembre", now: true },
  { name: "Braderie", where: "Libourne", when: "À caler" },
  { name: "Fête de la musique", where: "Arcachon", when: "Juin" },
  { name: "Vide-grenier", where: "Mérignac", when: "Dimanche" },
  { name: "Course populaire", where: "Pessac", when: "Matin" },
  { name: "Kermesse", where: "Talence", when: "École" },
  { name: "Marché de producteurs", where: "Saint-Émilion", when: "Dimanche" },
  { name: "Festival d’été", where: "La Rochelle", when: "Juillet" },
  { name: "Fête de village", where: "Dordogne", when: "Août" },
  { name: "Salon du commerce", where: "Toulouse", when: "Saison" },
  { name: "Office de tourisme", where: "Nantes", when: "Vacances" },
  { name: "Marché de Noël", where: "Strasbourg", when: "Décembre" },
  { name: "Braderie", where: "Lille", when: "Septembre" },
  { name: "Fête foraine", where: "Lyon", when: "Week-end" },
  { name: "Marché du port", where: "Marseille", when: "Matin" },
  { name: "Semaine du commerce", where: "Rennes", when: "Automne" },
  { name: "Votre événement", where: "Partout en France", when: "Quand vous voulez" },
];
