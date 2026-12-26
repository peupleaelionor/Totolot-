export type CityRiddle = {
  id: string;
  cityId: string;
  place: string;
  question: string;
  options: [string, string, string, string];
  hint: string;
  fact: string;
};

export const cityRiddles: CityRiddle[] = [
  {
    id: "miroir-deau",
    cityId: "bordeaux",
    place: "Miroir d’eau",
    question: "Je suis le plus grand miroir d’eau du monde. Je me trouve face à quelle place ?",
    options: ["Place de la Bourse", "Place des Quinconces", "Place Gambetta", "Place Saint-Pierre"],
    hint: "Les reflets des façades du XVIIIe siècle.",
    fact: "Le miroir d’eau fait face à la place de la Bourse.",
  },
  {
    id: "porte-cailhau",
    cityId: "bordeaux",
    place: "Porte Cailhau",
    question: "Cette porte, au bord de la Garonne, a été construite pour célébrer la victoire de quel roi ?",
    options: ["François Ier", "Charles VIII", "Louis XII", "Henri IV"],
    hint: "C’est un roi de la fin du XVe siècle.",
    fact: "La porte Cailhau célèbre une victoire de Charles VIII.",
  },
  {
    id: "grosse-cloche",
    cityId: "bordeaux",
    place: "Grosse Cloche",
    question: "Combien de cloches trouve-t-on dans la Grosse Cloche de Bordeaux ?",
    options: ["1", "2", "3", "4"],
    hint: "Elles sont jumelles, dans le beffroi.",
    fact: "La Grosse Cloche abrite deux cloches.",
  },
  {
    id: "notre-dame",
    cityId: "paris",
    place: "Notre-Dame",
    question: "Combien de grandes rosaces ornent les façades de Notre-Dame de Paris ?",
    options: ["1", "2", "3", "4"],
    hint: "Une à l’ouest, une au nord, une au sud.",
    fact: "Notre-Dame a trois grandes rosaces.",
  },
  {
    id: "pont-neuf",
    cityId: "paris",
    place: "Pont Neuf",
    question: "Malgré mon nom, je suis le plus vieux pont de Paris encore en service. Qui suis-je ?",
    options: ["Pont Marie", "Pont Neuf", "Pont au Change", "Pont Saint-Michel"],
    hint: "Le nom trompe. Le chantier a commencé en 1578.",
    fact: "Le Pont Neuf est le plus vieux pont de Paris encore debout.",
  },
  {
    id: "place-vendome",
    cityId: "paris",
    place: "Place Vendôme",
    question: "La colonne de la place Vendôme est faite avec le bronze de canons pris à quelle bataille ?",
    options: ["Austerlitz", "Wagram", "Iéna", "Friedland"],
    hint: "Une victoire de 1805.",
    fact: "Le bronze de la colonne vient des canons d’Austerlitz.",
  },
  {
    id: "fourviere",
    cityId: "lyon",
    place: "Fourvière",
    question: "La basilique qui domine Lyon depuis la colline est dédiée à qui ?",
    options: ["Saint Jean", "La Vierge Marie", "Saint Irénée", "Saint Pothin"],
    hint: "On l’appelle la colline qui prie.",
    fact: "La basilique de Fourvière est dédiée à la Vierge Marie.",
  },
  {
    id: "bellecour",
    cityId: "lyon",
    place: "Place Bellecour",
    question: "Quelle est la plus grande place piétonne d’Europe ?",
    options: ["Place de la Concorde", "Place Bellecour", "Place du Capitole", "Place Masséna"],
    hint: "Elle est à Lyon, entre les deux fleuves.",
    fact: "Bellecour est la grande place piétonne au centre de Lyon.",
  },
  {
    id: "vieux-port",
    cityId: "marseille",
    place: "Vieux-Port",
    question: "Le Vieux-Port de Marseille est protégé par deux forts. Lesquels ?",
    options: ["Saint-Jean et Saint-Nicolas", "Saint-Louis et Saint-Pierre", "Fort Boyard et Fort Carré", "Fort de Joux et Fort l’Écluse"],
    hint: "Un de chaque côté de l’entrée du port.",
    fact: "Les forts Saint-Jean et Saint-Nicolas gardent l’entrée du Vieux-Port.",
  },
  {
    id: "le-panier",
    cityId: "marseille",
    place: "Le Panier",
    question: "Quel est le plus vieux quartier de Marseille ?",
    options: ["Endoume", "Le Panier", "La Joliette", "Castellane"],
    hint: "Il est juste au nord du Vieux-Port.",
    fact: "Le Panier est le plus vieux quartier de Marseille.",
  },
  {
    id: "cathedrale",
    cityId: "strasbourg",
    place: "Cathédrale",
    question: "La flèche de la cathédrale de Strasbourg a été la plus haute construction du monde pendant combien de siècles, à peu près ?",
    options: ["1", "2", "4", "6"],
    hint: "De la fin du Moyen Âge jusqu’au XIXe siècle.",
    fact: "La flèche a été la plus haute du monde pendant environ quatre siècles.",
  },
  {
    id: "kammerzell",
    cityId: "strasbourg",
    place: "Maison Kammerzell",
    question: "Cette célèbre maison à colombages se trouve juste à côté de la cathédrale. Comment s’appelle-t-elle ?",
    options: ["Maison Pfister", "Maison Kammerzell", "Maison des Têtes", "Maison natale de Gutenberg"],
    hint: "Elle touche presque la cathédrale.",
    fact: "La maison Kammerzell est collée à la cathédrale.",
  },
];

export function riddlesFor(cityId: string) {
  return cityRiddles.filter((riddle) => riddle.cityId === cityId);
}

export function questionCount(cityId: string) {
  return riddlesFor(cityId).length + 1;
}
