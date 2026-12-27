export type CityRiddle = {
  id: string;
  cityId: string;
  place: string;
  question: string;
  options: [string, string, string, string];
  hint: string;
  fact: string;
};

export const CHEST_AT = 10;
const solvedKey = "totolot-extra-riddles";

export const cityRiddles: CityRiddle[] = [
  {
    "id": "bdx-garonne",
    "cityId": "bordeaux",
    "place": "Quais",
    "question": "Quel fleuve passe devant les Quinconces ?",
    "options": [
      "La Garonne",
      "La Dordogne",
      "La Loire",
      "Le Lot"
    ],
    "hint": "Les façades du XVIIIe siècle le regardent.",
    "fact": "Bordeaux est au bord de la Garonne."
  },
  {
    "id": "bdx-pont-pierre",
    "cityId": "bordeaux",
    "place": "Pont de pierre",
    "question": "Combien d’arches a le pont de pierre ?",
    "options": [
      "7",
      "12",
      "17",
      "21"
    ],
    "hint": "Autant que de lettres dans « Napoléon Bonaparte ».",
    "fact": "Le pont de pierre a 17 arches."
  },
  {
    "id": "bdx-theatre",
    "cityId": "bordeaux",
    "place": "Grand Théâtre",
    "question": "Qui a conçu le Grand Théâtre ?",
    "options": [
      "Victor Louis",
      "Victor Hugo",
      "Gustave Eiffel",
      "Haussmann"
    ],
    "hint": "La salle est tout près de la Comédie.",
    "fact": "Victor Louis a conçu le Grand Théâtre."
  },
  {
    "id": "bdx-bourse",
    "cityId": "bordeaux",
    "place": "Place de la Bourse",
    "question": "La place de la Bourse date surtout de quel siècle ?",
    "options": [
      "XVIe",
      "XVIIe",
      "XVIIIe",
      "XXe"
    ],
    "hint": "Les façades se reflètent dans le miroir d’eau.",
    "fact": "La place de la Bourse est du XVIIIe siècle."
  },
  {
    "id": "bdx-miroir",
    "cityId": "bordeaux",
    "place": "Miroir d’eau",
    "question": "Le miroir d’eau a été inauguré vers quelle année ?",
    "options": [
      "1998",
      "2006",
      "2013",
      "2019"
    ],
    "hint": "Il est en face de la Bourse.",
    "fact": "Le miroir d’eau date de 2006."
  },
  {
    "id": "bdx-chartrons",
    "cityId": "bordeaux",
    "place": "Chartrons",
    "question": "Les Chartrons étaient le quartier de quel métier ?",
    "options": [
      "Les négociants en vin",
      "Les pêcheurs",
      "Les tisserands",
      "Les verriers"
    ],
    "hint": "Au nord des Quinconces, le long du fleuve.",
    "fact": "Les Chartrons, c’était le vin."
  },
  {
    "id": "bdx-cite-vin",
    "cityId": "bordeaux",
    "place": "Cité du Vin",
    "question": "La Cité du Vin a ouvert en quelle année ?",
    "options": [
      "2008",
      "2012",
      "2016",
      "2020"
    ],
    "hint": "Le bâtiment est au bord de la Garonne, vers les bassins.",
    "fact": "La Cité du Vin a ouvert en 2016."
  },
  {
    "id": "bdx-andre",
    "cityId": "bordeaux",
    "place": "Cathédrale",
    "question": "Quelle est la cathédrale de Bordeaux ?",
    "options": [
      "Saint-André",
      "Saint-Michel",
      "Saint-Seurin",
      "Saint-Pierre"
    ],
    "hint": "Sa tour-clocher est à côté, séparée.",
    "fact": "La cathédrale s’appelle Saint-André."
  },
  {
    "id": "bdx-pey",
    "cityId": "bordeaux",
    "place": "Pey-Berland",
    "question": "Comment s’appelle la tour isolée à côté de la cathédrale ?",
    "options": [
      "Pey-Berland",
      "Saint-Michel",
      "Cailhau",
      "Grosse Cloche"
    ],
    "hint": "On peut y monter. Elle ne touche pas l’église.",
    "fact": "C’est la tour Pey-Berland."
  },
  {
    "id": "bdx-capc",
    "cityId": "bordeaux",
    "place": "CAPC",
    "question": "Le CAPC, dans l’ancien entrepôt, est un musée de quoi ?",
    "options": [
      "De la marine",
      "D’art contemporain",
      "Du vin",
      "De la préhistoire"
    ],
    "hint": "Le bâtiment servait au commerce colonial.",
    "fact": "Le CAPC montre l’art contemporain."
  },
  {
    "id": "bdx-base",
    "cityId": "bordeaux",
    "place": "Bassins à flot",
    "question": "La base sous-marine a été construite pendant quelle guerre ?",
    "options": [
      "1914",
      "1870",
      "1939-1945",
      "Algérie"
    ],
    "hint": "C’est un énorme bloc de béton, au nord.",
    "fact": "La base date de la Seconde Guerre mondiale."
  },
  {
    "id": "bdx-catherine",
    "cityId": "bordeaux",
    "place": "Sainte-Catherine",
    "question": "La rue Sainte-Catherine est surtout connue comme…",
    "options": [
      "Rue commerçante piétonne",
      "Autoroute urbaine",
      "Quai de déchargement",
      "Piste cyclable"
    ],
    "hint": "Elle relie la Victoire à la Comédie.",
    "fact": "Sainte-Catherine est une grande rue piétonne."
  },
  {
    "id": "bdx-rohan",
    "cityId": "bordeaux",
    "place": "Palais Rohan",
    "question": "À Bordeaux, le palais Rohan sert aujourd’hui de…",
    "options": [
      "Hôtel de ville",
      "Gare",
      "Stade",
      "Prison"
    ],
    "hint": "Il est juste à côté de la cathédrale.",
    "fact": "Le palais Rohan est l’hôtel de ville."
  },
  {
    "id": "bdx-ambes",
    "cityId": "bordeaux",
    "place": "Bec d’Ambès",
    "question": "La Garonne et la Dordogne se rejoignent vers…",
    "options": [
      "Ambès",
      "Arcachon",
      "Libourne",
      "Langon"
    ],
    "hint": "Après, le fleuve s’appelle la Gironde.",
    "fact": "Elles se rejoignent au bec d’Ambès."
  },
  {
    "id": "bdx-tram",
    "cityId": "bordeaux",
    "place": "Tramway",
    "question": "Le tramway moderne de Bordeaux a rouvert vers…",
    "options": [
      "1985",
      "1995",
      "2003",
      "2015"
    ],
    "hint": "Il traverse le centre sans ligne électrique au-dessus.",
    "fact": "Le tram est revenu en 2003."
  },
  {
    "id": "bdx-chaban",
    "cityId": "bordeaux",
    "place": "Bacalan",
    "question": "Le pont Jacques-Chaban-Delmas est un pont…",
    "options": [
      "Levant",
      "Suspendu en bois",
      "Couvert",
      "Romain"
    ],
    "hint": "Il s’ouvre pour laisser passer les bateaux.",
    "fact": "C’est un pont levant, ouvert en 2013."
  },
  {
    "id": "bdx-darwin",
    "cityId": "bordeaux",
    "place": "Darwin",
    "question": "Darwin occupe d’anciens bâtiments de…",
    "options": [
      "La caserne Niel",
      "La cathédrale",
      "L’aéroport",
      "Le stade"
    ],
    "hint": "Rive droite, face aux bassins.",
    "fact": "Darwin est dans l’ancienne caserne Niel."
  },
  {
    "id": "bdx-capucins",
    "cityId": "bordeaux",
    "place": "Capucins",
    "question": "Le marché des Capucins est surtout un marché…",
    "options": [
      "Alimentaire",
      "Aux voitures",
      "Aux timbres",
      "De nuit uniquement"
    ],
    "hint": "On l’appelle souvent le ventre de Bordeaux.",
    "fact": "Les Capucins, c’est le grand marché."
  },
  {
    "id": "bdx-michel",
    "cityId": "bordeaux",
    "place": "Saint-Michel",
    "question": "La flèche la plus isolée du quartier Saint-Michel s’appelle…",
    "options": [
      "La flèche Saint-Michel",
      "Pey-Berland",
      "La Grosse Cloche",
      "Cailhau"
    ],
    "hint": "Elle est à part de l’église, comme un clocher déposé à côté.",
    "fact": "C’est la flèche Saint-Michel."
  },
  {
    "id": "bdx-victoire",
    "cityId": "bordeaux",
    "place": "Victoire",
    "question": "La place de la Victoire est surtout connue pour…",
    "options": [
      "Les étudiants et la porte d’Aquitaine",
      "Le port de pêche",
      "L’aéroport",
      "Les dunes"
    ],
    "hint": "L’université est juste à côté.",
    "fact": "La Victoire, c’est la porte et les étudiants."
  },
  {
    "id": "bdx-54",
    "cityId": "bordeaux",
    "place": "Girondins",
    "question": "Le monument aux Girondins culmine à environ…",
    "options": [
      "18 m",
      "34 m",
      "54 m",
      "100 m"
    ],
    "hint": "La statue tout en haut casse ses chaînes.",
    "fact": "L’ensemble atteint environ 54 mètres."
  },
  {
    "id": "bdx-mh",
    "cityId": "bordeaux",
    "place": "Girondins",
    "question": "Le monument aux Girondins est classé Monument historique depuis…",
    "options": [
      "1902",
      "1945",
      "1983",
      "2011"
    ],
    "hint": "Les bronzes des fontaines ont été remis bien avant.",
    "fact": "Le classement date de 2011."
  },
  {
    "id": "bdx-statues",
    "cityId": "bordeaux",
    "place": "Quinconces",
    "question": "Quels deux écrivains ont leur statue aux Quinconces ?",
    "options": [
      "Montaigne et Montesquieu",
      "Voltaire et Rousseau",
      "Hugo et Zola",
      "Rabelais et Montaigne"
    ],
    "hint": "Côté centre-ville, pas côté fleuve.",
    "fact": "Montaigne et Montesquieu."
  },
  {
    "id": "bdx-fruges",
    "cityId": "bordeaux",
    "place": "Pessac",
    "question": "La cité Frugès, à Pessac, a été dessinée par…",
    "options": [
      "Le Corbusier",
      "Eiffel",
      "Haussmann",
      "Viollet-le-Duc"
    ],
    "hint": "Ce sont des maisons, pas une tour.",
    "fact": "Le Corbusier a dessiné la cité Frugès."
  },
  {
    "id": "bdx-aeroport",
    "cityId": "bordeaux",
    "place": "Mérignac",
    "question": "L’aéroport de Bordeaux est sur la commune de…",
    "options": [
      "Mérignac",
      "Arcachon",
      "Libourne",
      "Langon"
    ],
    "hint": "À l’ouest de la ville.",
    "fact": "L’aéroport est à Mérignac."
  },
  {
    "id": "bdx-medoc",
    "cityId": "bordeaux",
    "place": "Médoc",
    "question": "Le Médoc, pour le vin, est sur quelle rive ?",
    "options": [
      "La rive gauche de la Gironde",
      "La rive droite",
      "L’océan",
      "La Dordogne seule"
    ],
    "hint": "Pauillac et Margaux sont de ce côté.",
    "fact": "Le Médoc est en rive gauche."
  },
  {
    "id": "bdx-gironde",
    "cityId": "bordeaux",
    "place": "Estuaire",
    "question": "Après Ambès, le fleuve commun s’appelle…",
    "options": [
      "La Gironde",
      "La Garonne",
      "L’Adour",
      "La Charente"
    ],
    "hint": "C’est l’estuaire, jusqu’à l’océan.",
    "fact": "Il s’appelle la Gironde."
  },
  {
    "id": "bdx-droit",
    "cityId": "bordeaux",
    "place": "Rive droite",
    "question": "La rive droite en face du centre, c’est plutôt…",
    "options": [
      "La Bastide",
      "Le Médoc",
      "Le Bassin",
      "Les Landes"
    ],
    "hint": "On y va par le pont de pierre.",
    "fact": "En face, c’est la Bastide."
  },
  {
    "id": "bdx-ubb",
    "cityId": "bordeaux",
    "place": "Sport",
    "question": "Le club de rugby de la ville s’appelle…",
    "options": [
      "Union Bordeaux Bègles",
      "Les Girondins uniquement",
      "Le Stade Bordelais seul aujourd’hui comme seul pro",
      "Le Racing"
    ],
    "hint": "Le maillot est souvent bordeaux.",
    "fact": "L’UBB, Union Bordeaux Bègles."
  },
  {
    "id": "bdx-cannele",
    "cityId": "bordeaux",
    "place": "Gourmandise",
    "question": "La petite pâtisserie au rhum et à la vanille, emblème de la ville, s’appelle…",
    "options": [
      "Le canelé",
      "Le macaron",
      "La madeleine",
      "Le calisson"
    ],
    "hint": "On le voit dans toutes les vitrines du centre.",
    "fact": "C’est le canelé."
  },
  {
    "id": "par-seine",
    "cityId": "paris",
    "place": "Île de la Cité",
    "question": "Quel fleuve entoure l’île de la Cité ?",
    "options": [
      "La Loire",
      "La Seine",
      "La Marne",
      "L’Oise"
    ],
    "hint": "Les bouquinistes sont sur ses quais.",
    "fact": "C’est la Seine."
  },
  {
    "id": "par-nd-roses",
    "cityId": "paris",
    "place": "Notre-Dame",
    "question": "Combien de grandes rosaces a Notre-Dame ?",
    "options": [
      "1",
      "2",
      "3",
      "5"
    ],
    "hint": "Ouest, nord et sud.",
    "fact": "Il y en a trois."
  },
  {
    "id": "par-pont-neuf",
    "cityId": "paris",
    "place": "Pont Neuf",
    "question": "Quel est le plus vieux pont de Paris encore en service ?",
    "options": [
      "Pont Marie",
      "Pont Neuf",
      "Pont des Arts",
      "Pont Alexandre III"
    ],
    "hint": "Son nom trompe.",
    "fact": "C’est le Pont Neuf."
  },
  {
    "id": "par-vendome",
    "cityId": "paris",
    "place": "Vendôme",
    "question": "Le bronze de la colonne Vendôme vient de quelle bataille ?",
    "options": [
      "Austerlitz",
      "Waterloo",
      "Iéna",
      "Wagram"
    ],
    "hint": "1805.",
    "fact": "Les canons d’Austerlitz."
  },
  {
    "id": "par-chapelle",
    "cityId": "paris",
    "place": "Sainte-Chapelle",
    "question": "La Sainte-Chapelle a été voulue par quel roi ?",
    "options": [
      "Saint Louis",
      "Henri IV",
      "Louis XIV",
      "François Ier"
    ],
    "hint": "Elle est dans l’enceinte du Palais de justice.",
    "fact": "Saint Louis, Louis IX."
  },
  {
    "id": "par-conciergerie",
    "cityId": "paris",
    "place": "Conciergerie",
    "question": "Quelle reine a été enfermée à la Conciergerie ?",
    "options": [
      "Marie-Antoinette",
      "Catherine de Médicis",
      "Anne d’Autriche",
      "Joséphine"
    ],
    "hint": "Le bâtiment est sur l’île, côté ouest.",
    "fact": "Marie-Antoinette."
  },
  {
    "id": "par-louvre",
    "cityId": "paris",
    "place": "Louvre",
    "question": "Avant d’être un musée, le Louvre était…",
    "options": [
      "Un palais royal",
      "Une gare",
      "Un marché",
      "Un phare"
    ],
    "hint": "La pyramide est dans la cour.",
    "fact": "C’était un palais."
  },
  {
    "id": "par-eiffel",
    "cityId": "paris",
    "place": "Tour Eiffel",
    "question": "La tour Eiffel a été construite pour l’Exposition de…",
    "options": [
      "1889",
      "1900",
      "1925",
      "1855"
    ],
    "hint": "Le centenaire de la Révolution.",
    "fact": "1889."
  },
  {
    "id": "par-montmartre",
    "cityId": "paris",
    "place": "Montmartre",
    "question": "La basilique blanche sur la butte s’appelle…",
    "options": [
      "Sacré-Cœur",
      "Madeleine",
      "Saint-Sulpice",
      "Trinité"
    ],
    "hint": "On la voit de loin, au nord.",
    "fact": "Le Sacré-Cœur."
  },
  {
    "id": "par-pantheon",
    "cityId": "paris",
    "place": "Panthéon",
    "question": "Le Panthéon, sur la montagne Sainte-Geneviève, abrite…",
    "options": [
      "Des tombeaux de grandes figures",
      "La Bourse",
      "Un aquarium",
      "Le Sénat"
    ],
    "hint": "Le dôme est au Quartier latin.",
    "fact": "Des tombeaux, dont Victor Hugo."
  },
  {
    "id": "par-orsay",
    "cityId": "paris",
    "place": "Orsay",
    "question": "Le musée d’Orsay est installé dans…",
    "options": [
      "Une ancienne gare",
      "Une caserne",
      "Un château d’eau",
      "Un théâtre"
    ],
    "hint": "Le long de la Seine, rive gauche.",
    "fact": "C’était une gare."
  },
  {
    "id": "par-pompidou",
    "cityId": "paris",
    "place": "Beaubourg",
    "question": "Le Centre Pompidou montre surtout…",
    "options": [
      "L’art moderne et contemporain",
      "Des dinosaures",
      "La marine",
      "Le vin"
    ],
    "hint": "Les tuyaux sont à l’extérieur.",
    "fact": "L’art du XXe siècle, et après."
  },
  {
    "id": "par-lachaise",
    "cityId": "paris",
    "place": "Est",
    "question": "Le grand cimetière de l’est s’appelle…",
    "options": [
      "Père-Lachaise",
      "Montparnasse",
      "Passy",
      "Picpus"
    ],
    "hint": "Jim Morrison et Édith Piaf y sont.",
    "fact": "Le Père-Lachaise."
  },
  {
    "id": "par-invalides",
    "cityId": "paris",
    "place": "Invalides",
    "question": "Le tombeau de Napoléon est aux…",
    "options": [
      "Invalides",
      "Tuileries",
      "À la Concorde",
      "Au Panthéon"
    ],
    "hint": "Sous le dôme doré.",
    "fact": "Aux Invalides."
  },
  {
    "id": "par-concorde",
    "cityId": "paris",
    "place": "Concorde",
    "question": "L’obélisque de la Concorde vient de…",
    "options": [
      "Louxor, en Égypte",
      "Rome",
      "Athènes",
      "Istamboul"
    ],
    "hint": "Il est au centre de la place.",
    "fact": "Il vient de Louxor."
  },
  {
    "id": "par-garnier",
    "cityId": "paris",
    "place": "Opéra",
    "question": "L’opéra aux marches et au grand escalier s’appelle…",
    "options": [
      "Opéra Garnier",
      "Opéra Bastille",
      "Châtelet",
      "Odéon"
    ],
    "hint": "Au bout de l’avenue de l’Opéra.",
    "fact": "L’Opéra Garnier."
  },
  {
    "id": "par-marais",
    "cityId": "paris",
    "place": "Marais",
    "question": "Le Marais est sur quelle rive ?",
    "options": [
      "Rive droite",
      "Rive gauche",
      "Sur l’île",
      "À La Défense"
    ],
    "hint": "Juste au nord de l’île de la Cité.",
    "fact": "Rive droite."
  },
  {
    "id": "par-latin",
    "cityId": "paris",
    "place": "Quartier latin",
    "question": "La Sorbonne est dans quel quartier ?",
    "options": [
      "Le Quartier latin",
      "Le Marais",
      "Batignolles",
      "Belleville"
    ],
    "hint": "Rive gauche, autour du boulevard Saint-Michel.",
    "fact": "Le Quartier latin."
  },
  {
    "id": "par-catas",
    "cityId": "paris",
    "place": "Catacombes",
    "question": "Les Catacombes de Paris sont…",
    "options": [
      "D’anciennes carrières remplies d’ossements",
      "Un métro abandonné",
      "Une grotte naturelle",
      "Un égout visitable seulement"
    ],
    "hint": "L’entrée est dans le 14e.",
    "fact": "D’anciennes carrières."
  },
  {
    "id": "par-etoile",
    "cityId": "paris",
    "place": "Étoile",
    "question": "L’Arc de triomphe est au milieu de quelle place ?",
    "options": [
      "Charles-de-Gaulle, l’Étoile",
      "La Concorde",
      "Vendôme",
      "La Nation"
    ],
    "hint": "Douze avenues en partent.",
    "fact": "La place de l’Étoile."
  },
  {
    "id": "par-canal",
    "cityId": "paris",
    "place": "Canal",
    "question": "Le canal qui traverse le 10e arrondissement s’appelle…",
    "options": [
      "Saint-Martin",
      "Saint-Denis uniquement",
      "Ourcq uniquement",
      "La Bièvre"
    ],
    "hint": "Les écluses sont au milieu des cafés.",
    "fact": "Le canal Saint-Martin."
  },
  {
    "id": "par-alexandre",
    "cityId": "paris",
    "place": "Grand Palais",
    "question": "Le pont le plus décoré, entre les Invalides et les Champs-Élysées, s’appelle…",
    "options": [
      "Alexandre III",
      "Pont Neuf",
      "Tolbiac",
      "Bir-Hakeim"
    ],
    "hint": "Les lampadaires sont dorés.",
    "fact": "Le pont Alexandre III."
  },
  {
    "id": "par-defense",
    "cityId": "paris",
    "place": "La Défense",
    "question": "Le grand cube ouvert de La Défense s’appelle…",
    "options": [
      "La Grande Arche",
      "La Pyramide",
      "Le CNIT seulement",
      "Tour Montparnasse"
    ],
    "hint": "Dans l’axe de l’Arc de triomphe.",
    "fact": "La Grande Arche."
  },
  {
    "id": "par-vincennes",
    "cityId": "paris",
    "place": "Est",
    "question": "Le château au bout du bois de Vincennes était…",
    "options": [
      "Une résidence royale",
      "Une gare",
      "Un moulin",
      "Un phare"
    ],
    "hint": "À l’est de Paris.",
    "fact": "Un château royal."
  },
  {
    "id": "par-bastille",
    "cityId": "paris",
    "place": "Bastille",
    "question": "La prison de la Bastille, aujourd’hui…",
    "options": [
      "N’existe plus, une colonne est à sa place",
      "Est un musée intact",
      "Est une gare",
      "Est sous le Louvre"
    ],
    "hint": "La place est à l’est du Marais.",
    "fact": "La prison a été démolie."
  },
  {
    "id": "par-bouquinistes",
    "cityId": "paris",
    "place": "Quais",
    "question": "Les boîtes vertes des bouquinistes sont sur…",
    "options": [
      "Les quais de la Seine",
      "Le périphérique",
      "Les toits",
      "Le canal de l’Ourcq seulement"
    ],
    "hint": "Ils vendent des livres d’occasion.",
    "fact": "Sur les quais."
  },
  {
    "id": "par-metro",
    "cityId": "paris",
    "place": "Métro",
    "question": "Le métro de Paris a ouvert pour l’Exposition de…",
    "options": [
      "1900",
      "1889",
      "1937",
      "1968"
    ],
    "hint": "La ligne 1 est la plus ancienne.",
    "fact": "1900."
  },
  {
    "id": "par-butte",
    "cityId": "paris",
    "place": "13e",
    "question": "La Butte-aux-Cailles est un quartier…",
    "options": [
      "Du 13e, sur une colline",
      "De Montmartre",
      "De La Défense",
      "Du bois de Boulogne"
    ],
    "hint": "Petites rues, côté rive gauche.",
    "fact": "Dans le 13e."
  },
  {
    "id": "par-hotel-ville",
    "cityId": "paris",
    "place": "Hôtel de Ville",
    "question": "L’Hôtel de Ville est sur quelle rive ?",
    "options": [
      "Rive droite",
      "Rive gauche",
      "Île Saint-Louis",
      "Île aux Cygnes"
    ],
    "hint": "En face de l’île de la Cité.",
    "fact": "Rive droite."
  },
  {
    "id": "par-saint-louis",
    "cityId": "paris",
    "place": "Îles",
    "question": "L’île juste à l’est de la Cité s’appelle…",
    "options": [
      "Île Saint-Louis",
      "Île de la Jatte",
      "Île Seguin",
      "Île aux Cygnes"
    ],
    "hint": "Plus calme, des hôtels particuliers.",
    "fact": "L’île Saint-Louis."
  },
  {
    "id": "lyo-traboule",
    "cityId": "lyon",
    "place": "Vieux-Lyon",
    "question": "Le passage qui traverse les immeubles s’appelle…",
    "options": [
      "Une traboule",
      "Une écluse",
      "Une calanque",
      "Une bastide"
    ],
    "hint": "Du latin « passer à travers ».",
    "fact": "Une traboule."
  },
  {
    "id": "lyo-fourviere",
    "cityId": "lyon",
    "place": "Fourvière",
    "question": "La basilique de Fourvière est dédiée à…",
    "options": [
      "Saint Jean",
      "La Vierge Marie",
      "Saint Irénée",
      "Saint Pothin"
    ],
    "hint": "La colline qui prie.",
    "fact": "À la Vierge Marie."
  },
  {
    "id": "lyo-bellecour",
    "cityId": "lyon",
    "place": "Bellecour",
    "question": "La grande place au centre de la Presqu’île s’appelle…",
    "options": [
      "Terreaux",
      "Bellecour",
      "Carnot",
      "Guichard"
    ],
    "hint": "La statue de Louis XIV est au milieu.",
    "fact": "Bellecour."
  },
  {
    "id": "lyo-fleuves",
    "cityId": "lyon",
    "place": "Presqu’île",
    "question": "Les deux fleuves de Lyon sont…",
    "options": [
      "Rhône et Saône",
      "Rhône et Isère",
      "Saône et Loire",
      "Rhône et Ain"
    ],
    "hint": "Ils se rejoignent au sud.",
    "fact": "Le Rhône et la Saône."
  },
  {
    "id": "lyo-unesco",
    "cityId": "lyon",
    "place": "UNESCO",
    "question": "Le centre historique de Lyon est à l’UNESCO depuis…",
    "options": [
      "1988",
      "1998",
      "2008",
      "2018"
    ],
    "hint": "Vieux-Lyon, Fourvière, Croix-Rousse, Presqu’île.",
    "fact": "1998."
  },
  {
    "id": "lyo-canuts",
    "cityId": "lyon",
    "place": "Croix-Rousse",
    "question": "Les canuts étaient des…",
    "options": [
      "Ouvriers de la soie",
      "Mariniers",
      "Vignerons",
      "Mineurs"
    ],
    "hint": "Leurs ateliers avaient de hauts plafonds.",
    "fact": "Ils tissaient la soie."
  },
  {
    "id": "lyo-collines",
    "cityId": "lyon",
    "place": "Deux collines",
    "question": "On dit de la Croix-Rousse qu’elle est la colline…",
    "options": [
      "Qui travaille",
      "Qui prie",
      "Qui dort",
      "Qui brûle"
    ],
    "hint": "Fourvière, en face, prie.",
    "fact": "La colline qui travaille."
  },
  {
    "id": "lyo-lumiere",
    "cityId": "lyon",
    "place": "Monplaisir",
    "question": "Les frères Lumière ont mis au point le cinématographe à…",
    "options": [
      "Lyon",
      "Paris",
      "Nice",
      "Grenoble"
    ],
    "hint": "Leur usine était à Monplaisir.",
    "fact": "À Lyon."
  },
  {
    "id": "lyo-guignol",
    "cityId": "lyon",
    "place": "Guignol",
    "question": "Guignol a été créé à Lyon par…",
    "options": [
      "Laurent Mourguet",
      "Jean de La Fontaine",
      "Molière",
      "Offenbach"
    ],
    "hint": "La marionnette parle comme la ville.",
    "fact": "Laurent Mourguet."
  },
  {
    "id": "lyo-lumieres-fete",
    "cityId": "lyon",
    "place": "8 décembre",
    "question": "La Fête des lumières a lieu autour du…",
    "options": [
      "8 décembre",
      "14 juillet",
      "1er mai",
      "15 août"
    ],
    "hint": "Les fenêtres se couvrent de lumignons.",
    "fact": "Le 8 décembre."
  },
  {
    "id": "lyo-bocuse",
    "cityId": "lyon",
    "place": "Cuisine",
    "question": "Le chef Paul Bocuse est associé à…",
    "options": [
      "Lyon",
      "Marseille",
      "Lille",
      "Bordeaux"
    ],
    "hint": "Les halles portent son nom.",
    "fact": "À Lyon."
  },
  {
    "id": "lyo-bouchon",
    "cityId": "lyon",
    "place": "Tables",
    "question": "Un « bouchon » lyonnais est…",
    "options": [
      "Un petit restaurant",
      "Un bouchon de carafe seulement",
      "Un pont",
      "Une traboule fermée"
    ],
    "hint": "On y mange quenelle et cervelle de canut.",
    "fact": "Un restaurant."
  },
  {
    "id": "lyo-terreaux",
    "cityId": "lyon",
    "place": "Terreaux",
    "question": "La fontaine de la place des Terreaux est de…",
    "options": [
      "Bartholdi",
      "Eiffel",
      "Rodin seulement",
      "Maillol"
    ],
    "hint": "Il a aussi fait la Liberté à New York.",
    "fact": "Bartholdi."
  },
  {
    "id": "lyo-tete-dor",
    "cityId": "lyon",
    "place": "Tête d’Or",
    "question": "Le grand parc au nord de la Presqu’île s’appelle…",
    "options": [
      "Tête d’Or",
      "Gerland",
      "Blandan",
      "Sergent Blandan"
    ],
    "hint": "Il a un lac et un zoo.",
    "fact": "Le parc de la Tête d’Or."
  },
  {
    "id": "lyo-confluence",
    "cityId": "lyon",
    "place": "Confluence",
    "question": "La Confluence est le quartier où…",
    "options": [
      "Les deux fleuves se rejoignent",
      "La soie était teinte seulement",
      "Se trouve l’aéroport",
      "Commence la Croix-Rousse"
    ],
    "hint": "Tout au sud de la Presqu’île.",
    "fact": "Le Rhône rejoint la Saône."
  },
  {
    "id": "lyo-hotel-dieu",
    "cityId": "lyon",
    "place": "Quai",
    "question": "L’Hôtel-Dieu, au bord du Rhône, était…",
    "options": [
      "Un hôpital",
      "Une gare",
      "Un théâtre",
      "Une prison"
    ],
    "hint": "Le grand dôme se voit depuis les quais.",
    "fact": "Un hôpital."
  },
  {
    "id": "lyo-saint-jean",
    "cityId": "lyon",
    "place": "Vieux-Lyon",
    "question": "La cathédrale du Vieux-Lyon s’appelle…",
    "options": [
      "Saint-Jean",
      "Saint-Nizier",
      "Fourvière",
      "Saint-Paul"
    ],
    "hint": "La primatiale, au bas de la colline.",
    "fact": "Saint-Jean."
  },
  {
    "id": "lyo-romain",
    "cityId": "lyon",
    "place": "Fourvière",
    "question": "Les théâtres romains sont sur la colline de…",
    "options": [
      "Fourvière",
      "Croix-Rousse",
      "La Duchère",
      "Gerland"
    ],
    "hint": "On s’assoit dans les gradins face à la ville.",
    "fact": "Fourvière."
  },
  {
    "id": "lyo-voraces",
    "cityId": "lyon",
    "place": "Pentes",
    "question": "La cour des Voraces est une grande cour de…",
    "options": [
      "La Croix-Rousse",
      "Fourvière",
      "Villeurbanne",
      "Oullins"
    ],
    "hint": "L’escalier monumental est dans la cour.",
    "fact": "Sur les pentes de la Croix-Rousse."
  },
  {
    "id": "lyo-mur",
    "cityId": "lyon",
    "place": "Croix-Rousse",
    "question": "Le mur peint des Canuts se trouve…",
    "options": [
      "Boulevard des Canuts",
      "Place Bellecour",
      "Au musée des Confluences seulement",
      "Dans le métro A"
    ],
    "hint": "C’est une fresque immense.",
    "fact": "Sur le boulevard des Canuts."
  },
  {
    "id": "lyo-funiculaire",
    "cityId": "lyon",
    "place": "Colline",
    "question": "Pour monter à Fourvière sans marcher, on prend…",
    "options": [
      "Le funiculaire",
      "Le téléphérique urbain",
      "Le bateau-mouche",
      "Le tram-train"
    ],
    "hint": "Deux lignes partent de Saint-Jean.",
    "fact": "Le funiculaire."
  },
  {
    "id": "lyo-praline",
    "cityId": "lyon",
    "place": "Gourmandise",
    "question": "La praline rose est une spécialité…",
    "options": [
      "Lyonnaise",
      "Marseillaise",
      "Strasbourgeoise",
      "Bordelaise"
    ],
    "hint": "Amandes caramélisées, souvent roses.",
    "fact": "De Lyon."
  },
  {
    "id": "lyo-halles",
    "cityId": "lyon",
    "place": "Part-Dieu",
    "question": "Les halles alimentaires du centre portent le nom de…",
    "options": [
      "Paul Bocuse",
      "Guignol",
      "Lumières",
      "Rabelais"
    ],
    "hint": "Près de la Part-Dieu.",
    "fact": "Les Halles Paul Bocuse."
  },
  {
    "id": "lyo-gratte-ciel",
    "cityId": "lyon",
    "place": "Villeurbanne",
    "question": "Le quartier des Gratte-ciel est à…",
    "options": [
      "Villeurbanne",
      "Sainte-Foy",
      "Oullins",
      "Givors"
    ],
    "hint": "Collé à Lyon, à l’est.",
    "fact": "À Villeurbanne."
  },
  {
    "id": "lyo-metro",
    "cityId": "lyon",
    "place": "Métro",
    "question": "Le métro de Lyon a ouvert à la fin des années…",
    "options": [
      "1970",
      "1950",
      "1990",
      "2000"
    ],
    "hint": "La ligne A relie Perrache à Laurent Bonnevay.",
    "fact": "En 1978."
  },
  {
    "id": "lyo-gerland",
    "cityId": "lyon",
    "place": "Sud",
    "question": "Le stade de Gerland a longtemps été celui de…",
    "options": [
      "L’Olympique lyonnais",
      "L’OM",
      "Les Verts de Saint-Étienne seulement",
      "Le FCN"
    ],
    "hint": "Au sud, au bord du Rhône.",
    "fact": "L’OL y a joué des années."
  },
  {
    "id": "lyo-confluences-musee",
    "cityId": "lyon",
    "place": "Musée",
    "question": "Le musée des Confluences ressemble à…",
    "options": [
      "Un cristal posé sur l’eau",
      "Une cathédrale gothique",
      "Une traboule",
      "Un phare"
    ],
    "hint": "Là où les fleuves se mêlent.",
    "fact": "Un cristal, au sud."
  },
  {
    "id": "lyo-vieux",
    "cityId": "lyon",
    "place": "Vieux-Lyon",
    "question": "Le Vieux-Lyon est surtout un quartier de la…",
    "options": [
      "Renaissance",
      "Défense",
      "Reconstruction de 1950 seulement",
      "Gare"
    ],
    "hint": "Galeries, puits, escaliers à vis.",
    "fact": "De la Renaissance."
  },
  {
    "id": "lyo-saone",
    "cityId": "lyon",
    "place": "Quais",
    "question": "Le Vieux-Lyon est au bord de…",
    "options": [
      "La Saône",
      "Le Rhône uniquement",
      "La Loire",
      "L’Isère"
    ],
    "hint": "Fourvière est juste au-dessus.",
    "fact": "La Saône."
  },
  {
    "id": "lyo-8dec",
    "cityId": "lyon",
    "place": "Histoire",
    "question": "La Fête des lumières rappelle un vœu fait pendant…",
    "options": [
      "Une épidémie, au XIXe siècle",
      "La guerre de 14",
      "Les Jeux olympiques",
      "La Confluence"
    ],
    "hint": "Les habitants ont allumé des lumignons à leurs fenêtres.",
    "fact": "Un vœu après une menace sur la ville."
  },
  {
    "id": "mrs-bonne-mere",
    "cityId": "marseille",
    "place": "Colline",
    "question": "Le surnom de Notre-Dame de la Garde est…",
    "options": [
      "La Bonne Mère",
      "La Major",
      "La Vieille Charité",
      "Le Panier"
    ],
    "hint": "La statue dorée se voit de la mer.",
    "fact": "La Bonne Mère."
  },
  {
    "id": "mrs-forts",
    "cityId": "marseille",
    "place": "Vieux-Port",
    "question": "Les deux forts à l’entrée du Vieux-Port sont…",
    "options": [
      "Saint-Jean et Saint-Nicolas",
      "Boyard et Carré",
      "If et Ratonneau seulement",
      "Joux et l’Écluse"
    ],
    "hint": "Un de chaque côté du goulet.",
    "fact": "Saint-Jean et Saint-Nicolas."
  },
  {
    "id": "mrs-panier",
    "cityId": "marseille",
    "place": "Panier",
    "question": "Le plus vieux quartier de Marseille s’appelle…",
    "options": [
      "Endoume",
      "Le Panier",
      "La Joliette",
      "Castellane"
    ],
    "hint": "Au nord du Vieux-Port.",
    "fact": "Le Panier."
  },
  {
    "id": "mrs-mucem",
    "cityId": "marseille",
    "place": "J4",
    "question": "Le MuCEM a ouvert en…",
    "options": [
      "2008",
      "2013",
      "2018",
      "2024"
    ],
    "hint": "À côté du fort Saint-Jean.",
    "fact": "En 2013."
  },
  {
    "id": "mrs-if",
    "cityId": "marseille",
    "place": "Îles",
    "question": "Le château d’If est…",
    "options": [
      "Sur une île, au large",
      "Sur la Canebière",
      "À Aix",
      "Dans le Panier"
    ],
    "hint": "On le voit par beau temps depuis la colline.",
    "fact": "Sur une île."
  },
  {
    "id": "mrs-canebiere",
    "cityId": "marseille",
    "place": "Centre",
    "question": "La grande avenue qui part du Vieux-Port s’appelle…",
    "options": [
      "La Canebière",
      "Le Prado",
      "La Corniche",
      "Le Vieux-Port lui-même"
    ],
    "hint": "Elle monte vers l’est.",
    "fact": "La Canebière."
  },
  {
    "id": "mrs-corniche",
    "cityId": "marseille",
    "place": "Sud",
    "question": "La route au-dessus de la mer, au sud du port, s’appelle…",
    "options": [
      "La Corniche",
      "La Canebière",
      "Le Jarret",
      "La Plaine"
    ],
    "hint": "Le Vallon des Auffes est en dessous.",
    "fact": "La Corniche."
  },
  {
    "id": "mrs-auffes",
    "cityId": "marseille",
    "place": "Corniche",
    "question": "Le Vallon des Auffes est…",
    "options": [
      "Un petit port",
      "Une gare",
      "Un stade",
      "Un marché couvert"
    ],
    "hint": "Des cabanons, un pont, des bateaux.",
    "fact": "Un petit port."
  },
  {
    "id": "mrs-calanques",
    "cityId": "marseille",
    "place": "Sud",
    "question": "Les calanques, au sud de la ville, sont…",
    "options": [
      "Des criques dans le calcaire",
      "Des dunes",
      "Des lacs",
      "Des canaux"
    ],
    "hint": "Sormiou, Morgiou, En-Vau.",
    "fact": "Des criques."
  },
  {
    "id": "mrs-major",
    "cityId": "marseille",
    "place": "Joliette",
    "question": "La cathédrale aux dômes rayés s’appelle…",
    "options": [
      "La Major",
      "Saint-Victor",
      "Les Réformés",
      "Longchamp"
    ],
    "hint": "Près du MuCEM, pas sur la colline.",
    "fact": "La Major."
  },
  {
    "id": "mrs-victor",
    "cityId": "marseille",
    "place": "Abbaye",
    "question": "L’abbaye Saint-Victor est…",
    "options": [
      "Au sud du Vieux-Port",
      "À Aix",
      "Sur l’île d’If",
      "À la Valentine"
    ],
    "hint": "Tours fortifiées, face aux bateaux.",
    "fact": "Au sud du port."
  },
  {
    "id": "mrs-savon",
    "cityId": "marseille",
    "place": "Savon",
    "question": "Le savon de Marseille est traditionnellement cuit…",
    "options": [
      "Dans un chaudron, à l’huile",
      "Au beurre",
      "Au lait seulement",
      "Sans huile"
    ],
    "hint": "Le cube vert est le plus connu.",
    "fact": "À l’huile, dans un chaudron."
  },
  {
    "id": "mrs-bouillabaisse",
    "cityId": "marseille",
    "place": "Cuisine",
    "question": "La bouillabaisse est…",
    "options": [
      "Une soupe de poissons",
      "Une tarte",
      "Un fromage",
      "Un pain"
    ],
    "hint": "On la sert avec de la rouille.",
    "fact": "Une soupe de poissons."
  },
  {
    "id": "mrs-pastis",
    "cityId": "marseille",
    "place": "Apéritif",
    "question": "L’apéritif anisé emblématique s’appelle…",
    "options": [
      "Le pastis",
      "Le cidre",
      "La chartreuse",
      "Le pineau"
    ],
    "hint": "On l’allonge d’eau, il blanchit.",
    "fact": "Le pastis."
  },
  {
    "id": "mrs-om",
    "cityId": "marseille",
    "place": "Football",
    "question": "Le club de football de la ville s’appelle…",
    "options": [
      "L’Olympique de Marseille",
      "L’OL",
      "Les Girondins",
      "Le RC Lens"
    ],
    "hint": "Le maillot est blanc et bleu.",
    "fact": "L’OM."
  },
  {
    "id": "mrs-velodrome",
    "cityId": "marseille",
    "place": "Stade",
    "question": "Le stade de l’OM s’appelle…",
    "options": [
      "Vélodrome",
      "Gerland",
      "Geoffroy-Guichard",
      "Chaban-Delmas"
    ],
    "hint": "Au sud, vers le Prado.",
    "fact": "Le Vélodrome."
  },
  {
    "id": "mrs-radieuse",
    "cityId": "marseille",
    "place": "Le Corbusier",
    "question": "La Cité radieuse de Le Corbusier est à…",
    "options": [
      "Marseille",
      "Nantes",
      "Lille",
      "Rouen"
    ],
    "hint": "Un immeuble-ville, boulevard Michelet.",
    "fact": "À Marseille."
  },
  {
    "id": "mrs-massalia",
    "cityId": "marseille",
    "place": "Origine",
    "question": "Marseille a été fondée par des Grecs de…",
    "options": [
      "Phocée",
      "Athènes seulement",
      "Sparte",
      "Rhodes"
    ],
    "hint": "Vers 600 avant notre ère. Le nom ancien est Massalia.",
    "fact": "Des Phocéens."
  },
  {
    "id": "mrs-mistral",
    "cityId": "marseille",
    "place": "Vent",
    "question": "Le vent violent du nord, à Marseille, s’appelle…",
    "options": [
      "Le mistral",
      "La tramontane",
      "Le sirocco",
      "Le foehn"
    ],
    "hint": "Il dégage le ciel.",
    "fact": "Le mistral."
  },
  {
    "id": "mrs-1853",
    "cityId": "marseille",
    "place": "Bonne Mère",
    "question": "La basilique actuelle a été commencée en…",
    "options": [
      "1214",
      "1853",
      "1914",
      "1968"
    ],
    "hint": "La première chapelle est bien plus ancienne.",
    "fact": "Les travaux actuels commencent en 1853."
  },
  {
    "id": "mrs-statue",
    "cityId": "marseille",
    "place": "Bonne Mère",
    "question": "La statue dorée au sommet date surtout de…",
    "options": [
      "1870",
      "1214",
      "2000",
      "1789"
    ],
    "hint": "Cuivre doré, Vierge à l’enfant.",
    "fact": "Vers 1870."
  },
  {
    "id": "mrs-longchamp",
    "cityId": "marseille",
    "place": "Palais",
    "question": "Le palais Longchamp, avec ses cascades, est…",
    "options": [
      "Un château d’eau devenu musées",
      "Une gare",
      "Un port",
      "Un stade"
    ],
    "hint": "Au bout du boulevard Longchamp.",
    "fact": "Un château d’eau, et des musées."
  },
  {
    "id": "mrs-reformes",
    "cityId": "marseille",
    "place": "Centre",
    "question": "L’église aux deux flèches sur la Canebière s’appelle…",
    "options": [
      "Les Réformés",
      "La Major",
      "Saint-Victor",
      "If"
    ],
    "hint": "On la voit en montant du port.",
    "fact": "Les Réformés."
  },
  {
    "id": "mrs-joliette",
    "cityId": "marseille",
    "place": "Docks",
    "question": "La Joliette est un quartier de…",
    "options": [
      "Docks et de port",
      "Calanques",
      "Collines intérieures",
      "Vignes"
    ],
    "hint": "Les Docks sont devenus des bureaux.",
    "fact": "Le port et les docks."
  },
  {
    "id": "mrs-frioul",
    "cityId": "marseille",
    "place": "Îles",
    "question": "Les îles du Frioul sont…",
    "options": [
      "En face de la ville",
      "Dans l’étang de Berre",
      "Sur le Rhône",
      "À Cassis seulement"
    ],
    "hint": "On y va en bateau depuis le Vieux-Port.",
    "fact": "Au large de Marseille."
  },
  {
    "id": "mrs-estaque",
    "cityId": "marseille",
    "place": "Nord",
    "question": "L’Estaque est un quartier…",
    "options": [
      "Du bord de mer, au nord-ouest",
      "Du Vieux-Port",
      "D’Aubagne",
      "De la Sainte-Baume"
    ],
    "hint": "Cézanne y a peint.",
    "fact": "Au nord-ouest, sur l’eau."
  },
  {
    "id": "mrs-prado",
    "cityId": "marseille",
    "place": "Sud",
    "question": "Les plages du Prado sont…",
    "options": [
      "Au sud de la ville",
      "Dans le Panier",
      "Sur la Canebière",
      "À Aix"
    ],
    "hint": "Elles ont été élargies avec les déblais du métro.",
    "fact": "Au sud."
  },
  {
    "id": "mrs-petanque",
    "cityId": "marseille",
    "place": "Jeu",
    "question": "La pétanque se joue surtout…",
    "options": [
      "Sur un terrain de terre, pieds tanqués",
      "Sur glace",
      "Dans une piscine",
      "À cheval"
    ],
    "hint": "Les boules métalliques, le cochonnet.",
    "fact": "Pieds tanqués, d’où le nom."
  },
  {
    "id": "mrs-navette",
    "cityId": "marseille",
    "place": "Bateau",
    "question": "Le petit bateau qui traverse le Vieux-Port s’appelle…",
    "options": [
      "Une navette",
      "Un tram",
      "Un funiculaire",
      "Un métro"
    ],
    "hint": "D’un quai à l’autre, en quelques minutes.",
    "fact": "Une navette."
  },
  {
    "id": "mrs-marseillaise",
    "cityId": "marseille",
    "place": "Hymne",
    "question": "La Marseillaise a été écrite à…",
    "options": [
      "Strasbourg",
      "Marseille",
      "Paris",
      "Lyon"
    ],
    "hint": "Des volontaires marseillais l’ont rendue célèbre en arrivant à Paris.",
    "fact": "Écrite à Strasbourg, portée par Marseille."
  },
  {
    "id": "sxb-colombage",
    "cityId": "strasbourg",
    "place": "Petite France",
    "question": "L’ossature de bois visible des maisons s’appelle…",
    "options": [
      "Le colombage",
      "Le béton",
      "Le pilotis",
      "L’arcade"
    ],
    "hint": "On voit les poutres sur la façade.",
    "fact": "Le colombage."
  },
  {
    "id": "sxb-fleche",
    "cityId": "strasbourg",
    "place": "Cathédrale",
    "question": "La flèche a été, très longtemps, la plus haute construction du monde. Environ combien de siècles ?",
    "options": [
      "1",
      "2",
      "4",
      "8"
    ],
    "hint": "Du XVe siècle jusqu’au XIXe.",
    "fact": "Environ quatre siècles."
  },
  {
    "id": "sxb-kammerzell",
    "cityId": "strasbourg",
    "place": "Cathédrale",
    "question": "La maison à colombages collée à la cathédrale s’appelle…",
    "options": [
      "Pfister",
      "Kammerzell",
      "Des Têtes",
      "Gutenberg"
    ],
    "hint": "Elle est juste à côté du portail.",
    "fact": "La maison Kammerzell."
  },
  {
    "id": "sxb-tanneurs",
    "cityId": "strasbourg",
    "place": "Petite France",
    "question": "La Petite France était le quartier des…",
    "options": [
      "Tanneurs",
      "Canuts",
      "Marins de guerre",
      "Mineurs"
    ],
    "hint": "Les peaux séchaient sous les toits.",
    "fact": "Des tanneurs."
  },
  {
    "id": "sxb-tanneurs-date",
    "cityId": "strasbourg",
    "place": "Petite France",
    "question": "La Maison des Tanneurs date de…",
    "options": [
      "1572",
      "1872",
      "1920",
      "2004"
    ],
    "hint": "Les galeries ouvertes servaient au séchage.",
    "fact": "1572."
  },
  {
    "id": "sxb-ponts",
    "cityId": "strasbourg",
    "place": "Ponts couverts",
    "question": "Les Ponts couverts ont encore leur toit ?",
    "options": [
      "Non, depuis le XVIIIe siècle",
      "Oui, en tuiles neuves",
      "Oui, en verre",
      "Ils n’ont jamais existé"
    ],
    "hint": "Le nom est resté. Il y a quatre tours.",
    "fact": "Le toit a disparu."
  },
  {
    "id": "sxb-vauban",
    "cityId": "strasbourg",
    "place": "Barrage",
    "question": "Le barrage juste à côté des Ponts couverts porte le nom de…",
    "options": [
      "Vauban",
      "Eiffel",
      "Haussmann",
      "Baltard"
    ],
    "hint": "Il servait à noyer le sud de la ville en cas d’attaque.",
    "fact": "Vauban."
  },
  {
    "id": "sxb-ill",
    "cityId": "strasbourg",
    "place": "Eau",
    "question": "La rivière qui se divise dans la Petite France s’appelle…",
    "options": [
      "L’Ill",
      "Le Rhin",
      "La Bruche",
      "La Moselle"
    ],
    "hint": "Le Rhin est plus à l’est.",
    "fact": "L’Ill."
  },
  {
    "id": "sxb-unesco",
    "cityId": "strasbourg",
    "place": "Grande Île",
    "question": "La Grande Île est à l’UNESCO depuis…",
    "options": [
      "1988",
      "1998",
      "2008",
      "1972"
    ],
    "hint": "Tout le centre, entre les bras de l’Ill.",
    "fact": "1988."
  },
  {
    "id": "sxb-neustadt",
    "cityId": "strasbourg",
    "place": "Neustadt",
    "question": "La Neustadt est le quartier construit…",
    "options": [
      "Quand Strasbourg était allemande, fin XIXe",
      "Par Vauban seulement",
      "Dans les années 2000",
      "Au Moyen Âge"
    ],
    "hint": "L’université et le palais du Rhin en font partie.",
    "fact": "À l’époque allemande."
  },
  {
    "id": "sxb-noel",
    "cityId": "strasbourg",
    "place": "Marché",
    "question": "Strasbourg est célèbre pour son marché de…",
    "options": [
      "Noël",
      "Pâques seulement",
      "La soie",
      "La lavande"
    ],
    "hint": "Le Christkindelsmärik.",
    "fact": "Noël."
  },
  {
    "id": "sxb-horloge",
    "cityId": "strasbourg",
    "place": "Cathédrale",
    "question": "Dans la cathédrale, la grande horloge animée est…",
    "options": [
      "L’horloge astronomique",
      "Une gare",
      "Un carillon de pont",
      "Une clepsydre romaine"
    ],
    "hint": "Les personnages défilent à certaines heures.",
    "fact": "L’horloge astronomique."
  },
  {
    "id": "sxb-gres",
    "cityId": "strasbourg",
    "place": "Pierre",
    "question": "La cathédrale est en grès…",
    "options": [
      "Rose des Vosges",
      "Bleu de Normandie",
      "Noir de Lille",
      "Blanc de Paris"
    ],
    "hint": "La couleur change avec la lumière.",
    "fact": "Grès rose des Vosges."
  },
  {
    "id": "sxb-parlement",
    "cityId": "strasbourg",
    "place": "Europe",
    "question": "Le Parlement européen siège notamment à…",
    "options": [
      "Strasbourg",
      "Lyon",
      "Bordeaux",
      "Marseille"
    ],
    "hint": "Le bâtiment est au nord-est, quartier européen.",
    "fact": "À Strasbourg."
  },
  {
    "id": "sxb-conseil",
    "cityId": "strasbourg",
    "place": "Europe",
    "question": "Le Conseil de l’Europe a son siège à…",
    "options": [
      "Strasbourg",
      "Bruxelles uniquement",
      "Genève",
      "Luxembourg"
    ],
    "hint": "Ce n’est pas la même institution que l’Union européenne.",
    "fact": "À Strasbourg."
  },
  {
    "id": "sxb-rohan",
    "cityId": "strasbourg",
    "place": "Palais",
    "question": "Le palais Rohan, à côté de la cathédrale, abrite…",
    "options": [
      "Des musées",
      "La gare",
      "Le stade",
      "L’aéroport"
    ],
    "hint": "Arts décoratifs, beaux-arts, archéologie.",
    "fact": "Des musées."
  },
  {
    "id": "sxb-kleber",
    "cityId": "strasbourg",
    "place": "Centre",
    "question": "La grande place du centre s’appelle…",
    "options": [
      "Kléber",
      "Bellecour",
      "La Bourse",
      "Terreaux"
    ],
    "hint": "Au nord de la Petite France.",
    "fact": "La place Kléber."
  },
  {
    "id": "sxb-kehl",
    "cityId": "strasbourg",
    "place": "Rhin",
    "question": "La ville allemande juste en face s’appelle…",
    "options": [
      "Kehl",
      "Fribourg",
      "Karlsruhe",
      "Mayence"
    ],
    "hint": "Le tram y va.",
    "fact": "Kehl."
  },
  {
    "id": "sxb-tram-kehl",
    "cityId": "strasbourg",
    "place": "Tram",
    "question": "On peut passer en Allemagne…",
    "options": [
      "En tram",
      "Seulement en bateau à voile",
      "Seulement à pied l’hiver",
      "En métro aérien"
    ],
    "hint": "La ligne traverse le Rhin.",
    "fact": "En tram."
  },
  {
    "id": "sxb-winstub",
    "cityId": "strasbourg",
    "place": "Table",
    "question": "Une winstub est…",
    "options": [
      "Un bistrot alsacien",
      "Un pont",
      "Une cloche",
      "Une traboule"
    ],
    "hint": "On y mange chaud, souvent au vin.",
    "fact": "Un bistrot."
  },
  {
    "id": "sxb-flammekueche",
    "cityId": "strasbourg",
    "place": "Cuisine",
    "question": "La tarte flambée s’appelle aussi…",
    "options": [
      "Flammekueche",
      "Quiche lorraine",
      "Canelé",
      "Bouillabaisse"
    ],
    "hint": "Crème, oignons, lardons.",
    "fact": "La flammekueche."
  },
  {
    "id": "sxb-marseillaise",
    "cityId": "strasbourg",
    "place": "1792",
    "question": "Rouget de Lisle a écrit La Marseillaise à…",
    "options": [
      "Strasbourg",
      "Marseille",
      "Paris",
      "Lille"
    ],
    "hint": "Pour l’armée du Rhin. Marseille l’a ensuite popularisée.",
    "fact": "À Strasbourg."
  },
  {
    "id": "sxb-gutenberg",
    "cityId": "strasbourg",
    "place": "Imprimerie",
    "question": "Gutenberg a travaillé à Strasbourg avant Mayence. La place à son nom est…",
    "options": [
      "Place Gutenberg",
      "Place Kléber",
      "Place Broglie seulement",
      "Petite France"
    ],
    "hint": "Sa statue est devant une façade classique.",
    "fact": "Place Gutenberg."
  },
  {
    "id": "sxb-orangerie",
    "cityId": "strasbourg",
    "place": "Parc",
    "question": "Le parc de l’Orangerie est…",
    "options": [
      "Près des institutions européennes",
      "Dans la Petite France",
      "À Kehl",
      "Sur une colline des Vosges"
    ],
    "hint": "Un parc, un lac, un zoo.",
    "fact": "Près du quartier européen."
  },
  {
    "id": "sxb-krutenau",
    "cityId": "strasbourg",
    "place": "Quartier",
    "question": "La Krutenau est un ancien quartier de…",
    "options": [
      "Bateliers",
      "Mineurs",
      "Soie",
      "Vigne seulement"
    ],
    "hint": "À l’est de la Grande Île.",
    "fact": "De bateliers."
  },
  {
    "id": "sxb-quatre-tours",
    "cityId": "strasbourg",
    "place": "Ponts",
    "question": "Les Ponts couverts comptent…",
    "options": [
      "4 tours",
      "1 tour",
      "8 tours",
      "Aucune"
    ],
    "hint": "On les voit depuis le barrage Vauban.",
    "fact": "Quatre tours."
  },
  {
    "id": "sxb-saint-thomas",
    "cityId": "strasbourg",
    "place": "Église",
    "question": "L’église Saint-Thomas est connue pour…",
    "options": [
      "Le tombeau du maréchal de Saxe",
      "La flèche la plus haute du monde",
      "Un phare",
      "Un marché aux poissons"
    ],
    "hint": "Le monument est baroque, dans une église plus ancienne.",
    "fact": "Le tombeau de Maurice de Saxe."
  },
  {
    "id": "sxb-petites-france-nom",
    "cityId": "strasbourg",
    "place": "Nom",
    "question": "« Petite France » vient notamment…",
    "options": [
      "D’un hôpital pour les malades de la « française », la syphilis",
      "D’une copie de Paris",
      "Du Parlement",
      "De la Neustadt"
    ],
    "hint": "Le nom est plus sombre que les cartes postales.",
    "fact": "D’un hôpital, pas d’une miniature de Paris."
  },
  {
    "id": "sxb-universite",
    "cityId": "strasbourg",
    "place": "Neustadt",
    "question": "Le palais universitaire et sa coupole sont dans…",
    "options": [
      "La Neustadt",
      "La Petite France",
      "Kehl",
      "La Robertsau seulement"
    ],
    "hint": "On le voit au bout de l’avenue de la Liberté.",
    "fact": "Dans la Neustadt."
  },
  {
    "id": "sxb-rhin",
    "cityId": "strasbourg",
    "place": "Fleuve",
    "question": "Le grand fleuve à l’est de Strasbourg, frontière, s’appelle…",
    "options": [
      "Le Rhin",
      "L’Ill",
      "La Moselle",
      "Le Rhône"
    ],
    "hint": "Kehl est de l’autre côté.",
    "fact": "Le Rhin."
  }
];

import { aroundRiddles } from "@/lib/edition/around";

export function riddlesFor(cityId: string) {
  return [...cityRiddles, ...aroundRiddles].filter((riddle) => riddle.cityId === cityId);
}

export function questionCount(cityId: string) {
  return riddlesFor(cityId).length;
}

export function readSolved(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = JSON.parse(localStorage.getItem(solvedKey) || "[]") as unknown;
    return Array.isArray(raw) ? raw.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

export function correctInCity(cityId: string) {
  const solved = new Set(readSolved());
  return riddlesFor(cityId).filter((riddle) => solved.has(riddle.id)).length;
}
