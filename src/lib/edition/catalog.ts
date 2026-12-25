export type EditionTreasure = {
  id: string;
  city: string;
  title: string;
  region: string;
  rarity: "Rare" | "Épique" | "Légendaire";
  question: string;
  options: [string, string, string, string];
  latitude: number;
  longitude: number;
  place: string;
  hint: string;
  story: string;
};

export const editionTreasures: EditionTreasure[] = [
  {
    id: "bordeaux",
    city: "Bordeaux",
    title: "La liberté des Quinconces",
    region: "Nouvelle-Aquitaine",
    rarity: "Rare",
    question:
      "Aux Quinconces, je domine les fontaines du monument aux Girondins et je brise mes chaînes. Quelle idée est-ce que j’incarne ?",
    options: ["La Liberté", "Le Commerce", "La Navigation", "La Victoire"],
    latitude: 44.8416106,
    longitude: -0.5810938,
    place: "Les Quinconces",
    hint: "Pensez à ce que symbolisent des chaînes brisées.",
    story: "Au sommet du monument aux Girondins, la Liberté brise ses chaînes.",
  },
  {
    id: "paris",
    city: "Paris",
    title: "L’île au cœur de Paris",
    region: "Île-de-France",
    rarity: "Légendaire",
    question: "Je sépare puis réunis les deux rives de Paris. J’entoure l’île de la Cité. Quel fleuve suis-je ?",
    options: ["La Loire", "La Seine", "Le Rhône", "La Garonne"],
    latitude: 48.8575475,
    longitude: 2.3513765,
    place: "L’île de la Cité",
    hint: "Pensez au fleuve des quais et des bouquinistes.",
    story: "L’île de la Cité est entourée par la Seine.",
  },
  {
    id: "lyon",
    city: "Lyon",
    title: "Les passages du Vieux-Lyon",
    region: "Auvergne-Rhône-Alpes",
    rarity: "Rare",
    question: "Dans le Vieux-Lyon, je traverse des immeubles et des cours pour relier une rue à une autre. Quel est mon nom ?",
    options: ["Une écluse", "Une calanque", "Une traboule", "Une bastide"],
    latitude: 45.764043,
    longitude: 4.835659,
    place: "Le Vieux-Lyon",
    hint: "Le mot est typiquement lyonnais.",
    story: "Les traboules relient des rues en traversant immeubles et cours.",
  },
  {
    id: "marseille",
    city: "Marseille",
    title: "La gardienne de Marseille",
    region: "Provence-Alpes-Côte d’Azur",
    rarity: "Épique",
    question: "Depuis ma colline, je veille sur Marseille et les marins. On me surnomme la Bonne Mère. Quel monument suis-je ?",
    options: ["Le palais Longchamp", "Le château d’If", "La cathédrale de la Major", "Notre-Dame de la Garde"],
    latitude: 43.3025742,
    longitude: 5.3690743,
    place: "La colline de la Garde",
    hint: "Cherchez le sanctuaire qui veille sur la ville.",
    story: "Notre-Dame de la Garde, la Bonne Mère, veille sur la cité et les marins.",
  },
  {
    id: "strasbourg",
    city: "Strasbourg",
    title: "Les reflets de la Petite France",
    region: "Grand Est",
    rarity: "Épique",
    question: "Dans la Petite France, mes façades laissent voir une ossature de bois. Quel nom porte cette architecture ?",
    options: ["Les colombages", "Les pilotis", "Les arcades", "Les colonnades"],
    latitude: 48.5734053,
    longitude: 7.7521113,
    place: "La Petite France",
    hint: "Observez les poutres des façades.",
    story: "Les maisons à colombages donnent à la Petite France son caractère.",
  },
];
