export type WorldLang = "fr" | "en" | "es" | "pt";

export type WorldPlace = {
  id: string;
  continent: "europe" | "afrique" | "ameriques";
  country: string;
  city: string;
  treasureId?: string;
  kind: "play" | "ready" | "memory";
  line: string;
};

export const worldPlaces: WorldPlace[] = [
  { id: "bordeaux", continent: "europe", country: "France", city: "Bordeaux", treasureId: "bordeaux", kind: "play", line: "Aux Quinconces, on lève les yeux vers les chaînes brisées." },
  { id: "paris", continent: "europe", country: "France", city: "Paris", treasureId: "paris", kind: "play", line: "L’île de la Cité se comprend depuis le fleuve, pas depuis une carte." },
  { id: "lyon", continent: "europe", country: "France", city: "Lyon", treasureId: "lyon", kind: "play", line: "Une traboule se vérifie en poussant une porte." },
  { id: "marseille", continent: "europe", country: "France", city: "Marseille", treasureId: "marseille", kind: "play", line: "La Bonne Mère se nomme après avoir vu la colline." },
  { id: "strasbourg", continent: "europe", country: "France", city: "Strasbourg", treasureId: "strasbourg", kind: "play", line: "Les colombages se lisent dans le bois, pas dans le guide." },
  { id: "bruxelles", continent: "europe", country: "Belgique", city: "Bruxelles", kind: "ready", line: "On regardera une façade précise. Pas « l’Europe » en général." },
  { id: "geneve", continent: "europe", country: "Suisse", city: "Genève", kind: "ready", line: "Le jet d’eau ne suffit pas. Le détail sera au bord, pas dans le lac." },
  { id: "fes", continent: "afrique", country: "Maroc", city: "Fès", kind: "ready", line: "Fès ne se résume pas à un souk. On s’arrêtera devant une porte." },
  { id: "goree", continent: "afrique", country: "Sénégal", city: "Gorée", kind: "memory", line: "Gorée ne sera pas un jeu. On la regarde, et on se tait d’abord." },
  { id: "bassam", continent: "afrique", country: "Côte d’Ivoire", city: "Grand-Bassam", kind: "ready", line: "Bassam se lit dans une véranda, pas sur une carte postale." },
  { id: "lecap", continent: "afrique", country: "Afrique du Sud", city: "Le Cap", kind: "ready", line: "La montagne est plate. Le reste est une question de lumière." },
  { id: "caire", continent: "afrique", country: "Égypte", city: "Le Caire", kind: "ready", line: "On lèvera les yeux vers un moucharabieh avant de parler des pyramides." },
  { id: "quebec", continent: "ameriques", country: "Canada", city: "Québec", kind: "ready", line: "Les remparts se lisent en marchant. Priorité, dès qu’une énigme sera juste." },
  { id: "mexico", continent: "ameriques", country: "Mexique", city: "Mexico", kind: "ready", line: "Le centre se regarde pierre par pierre. Pas en vue générale." },
  { id: "ouro", continent: "ameriques", country: "Brésil", city: "Ouro Preto", kind: "ready", line: "La ville se compte en pentes et en églises, pas en plage." },
  { id: "newyork", continent: "ameriques", country: "États-Unis", city: "New York", kind: "ready", line: "Le détail est souvent au-dessus de la porte, pas sur la façade." },
  { id: "cartagena", continent: "ameriques", country: "Colombie", city: "Carthagène", kind: "ready", line: "Les remparts ont une couleur. Son nom se vérifiera sur place." },
];

export const worldCopy: Record<
  WorldLang,
  {
    passport: string;
    lead: string;
    play: string;
    ready: string;
    memory: string;
    stamp: string;
    duel: string;
    duelLead: string;
    create: string;
    code: string;
    join: string;
    wait: string;
    draw: string;
    sharper: string;
    both: string;
    none: string;
    fragment: string;
  }
> = {
  fr: {
    passport: "Passeport",
    lead: "France d’abord. Le reste est préparé, pas inventé.",
    play: "À jouer",
    ready: "Préparé",
    memory: "Mémoire",
    stamp: "Tampon",
    duel: "Duel d’observation",
    duelLead: "Le regard juste l’emporte. Pas la vitesse. Les deux repartent avec le fragment.",
    create: "Ouvrir un duel",
    code: "Code",
    join: "Répondre à un code",
    wait: "En attente de l’autre regard.",
    draw: "Égalité. Les deux regards sont justes.",
    sharper: "Regard le plus juste",
    both: "Les deux ont le fragment.",
    none: "Aucun regard juste. Le fragment reste offert.",
    fragment: "Fragment",
  },
  en: {
    passport: "Passport",
    lead: "France first. The rest is prepared, not invented.",
    play: "Playable",
    ready: "Prepared",
    memory: "Memory",
    stamp: "Stamp",
    duel: "Observation duel",
    duelLead: "The sharper look wins. Not speed. Both keep the fragment.",
    create: "Open a duel",
    code: "Code",
    join: "Answer a code",
    wait: "Waiting for the other look.",
    draw: "A draw. Both looks are right.",
    sharper: "Sharper look",
    both: "Both keep the fragment.",
    none: "Neither look is right. The fragment is still given.",
    fragment: "Fragment",
  },
  es: {
    passport: "Pasaporte",
    lead: "Francia primero. Lo demás está preparado, no inventado.",
    play: "Jugable",
    ready: "Preparado",
    memory: "Memoria",
    stamp: "Sello",
    duel: "Duelo de observación",
    duelLead: "Gana la mirada justa. No la velocidad. Los dos se quedan el fragmento.",
    create: "Abrir un duelo",
    code: "Código",
    join: "Responder a un código",
    wait: "A la espera de la otra mirada.",
    draw: "Empate. Las dos miradas son justas.",
    sharper: "Mirada más justa",
    both: "Los dos tienen el fragmento.",
    none: "Ninguna mirada es justa. El fragmento se ofrece igual.",
    fragment: "Fragmento",
  },
  pt: {
    passport: "Passaporte",
    lead: "França primeiro. O resto está preparado, não inventado.",
    play: "Jogável",
    ready: "Preparado",
    memory: "Memória",
    stamp: "Carimbo",
    duel: "Duelo de observação",
    duelLead: "Ganha o olhar certo. Não a velocidade. Os dois ficam com o fragmento.",
    create: "Abrir um duelo",
    code: "Código",
    join: "Responder a um código",
    wait: "À espera do outro olhar.",
    draw: "Empate. Os dois olhares estão certos.",
    sharper: "Olhar mais justo",
    both: "Os dois ficam com o fragmento.",
    none: "Nenhum olhar está certo. O fragmento é dado na mesma.",
    fragment: "Fragmento",
  },
};

export const continentNames: Record<WorldLang, Record<WorldPlace["continent"], string>> = {
  fr: { europe: "Europe", afrique: "Afrique", ameriques: "Amériques" },
  en: { europe: "Europe", afrique: "Africa", ameriques: "Americas" },
  es: { europe: "Europa", afrique: "África", ameriques: "Américas" },
  pt: { europe: "Europa", afrique: "África", ameriques: "Américas" },
};
