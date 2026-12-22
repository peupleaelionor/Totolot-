export type Country = "fr" | "be" | "lu" | "ch";

export type City = {
  id: string;
  name: string;
  country: Country;
  priority: 1 | 2 | 3;
  active: boolean;
  lat: number;
  lng: number;
};

export type Place = {
  id: string;
  city: string;
  name: { fr: string; en: string };
  area: string;
  lat: number;
  lng: number;
  prize: { fr: string; en: string };
  partner: { fr: string; en: string };
};

export type Trivia = {
  id: string;
  city: string;
  prompt: { fr: string; en: string };
  choices: { fr: string; en: string }[];
  answer: number;
};

export const CITIES: City[] = [
  { id: "bordeaux", name: "Bordeaux", country: "fr", priority: 1, active: true, lat: 44.8378, lng: -0.5792 },
  { id: "arcachon", name: "Arcachon", country: "fr", priority: 1, active: false, lat: 44.6588, lng: -1.1686 },
  { id: "libourne", name: "Libourne", country: "fr", priority: 1, active: false, lat: 44.9167, lng: -0.2436 },
  { id: "la-rochelle", name: "La Rochelle", country: "fr", priority: 1, active: false, lat: 46.1603, lng: -1.1511 },
  { id: "toulouse", name: "Toulouse", country: "fr", priority: 2, active: false, lat: 43.6045, lng: 1.444 },
  { id: "bayonne", name: "Bayonne", country: "fr", priority: 2, active: false, lat: 43.4929, lng: -1.4748 },
  { id: "biarritz", name: "Biarritz", country: "fr", priority: 2, active: false, lat: 43.4832, lng: -1.5586 },
  { id: "nantes", name: "Nantes", country: "fr", priority: 2, active: false, lat: 47.2184, lng: -1.5536 },
  { id: "lyon", name: "Lyon", country: "fr", priority: 2, active: false, lat: 45.764, lng: 4.8357 },
  { id: "lille", name: "Lille", country: "fr", priority: 2, active: false, lat: 50.6292, lng: 3.0573 },
  { id: "marseille", name: "Marseille", country: "fr", priority: 3, active: false, lat: 43.2965, lng: 5.3698 },
  { id: "nice", name: "Nice", country: "fr", priority: 3, active: false, lat: 43.7102, lng: 7.262 },
  { id: "montpellier", name: "Montpellier", country: "fr", priority: 3, active: false, lat: 43.6108, lng: 3.8767 },
  { id: "strasbourg", name: "Strasbourg", country: "fr", priority: 3, active: false, lat: 48.5734, lng: 7.7521 },
  { id: "rennes", name: "Rennes", country: "fr", priority: 3, active: false, lat: 48.1173, lng: -1.6778 },
  { id: "tours", name: "Tours", country: "fr", priority: 3, active: false, lat: 47.3941, lng: 0.6848 },
  { id: "angers", name: "Angers", country: "fr", priority: 3, active: false, lat: 47.4784, lng: -0.5632 },
  { id: "dijon", name: "Dijon", country: "fr", priority: 3, active: false, lat: 47.322, lng: 5.0415 },
  { id: "paris", name: "Paris", country: "fr", priority: 3, active: false, lat: 48.8566, lng: 2.3522 },
  { id: "bruxelles", name: "Bruxelles", country: "be", priority: 3, active: false, lat: 50.8503, lng: 4.3517 },
  { id: "liege", name: "Liège", country: "be", priority: 3, active: false, lat: 50.6326, lng: 5.5797 },
  { id: "luxembourg", name: "Luxembourg", country: "lu", priority: 3, active: false, lat: 49.6116, lng: 6.1319 },
  { id: "geneve", name: "Genève", country: "ch", priority: 3, active: false, lat: 46.2044, lng: 6.1432 },
  { id: "lausanne", name: "Lausanne", country: "ch", priority: 3, active: false, lat: 46.5197, lng: 6.6323 },
];

const partner = { fr: "Le comptoir du point", en: "The counter at this spot" };

export const PLACES: Place[] = [
  { id: "miroir", city: "bordeaux", name: { fr: "Miroir d'eau", en: "Water Mirror" }, area: "Bordeaux", lat: 44.8412, lng: -0.5698, prize: { fr: "Un café", en: "A coffee" }, partner },
  { id: "capucins", city: "bordeaux", name: { fr: "Marché des Capucins", en: "Capucins market" }, area: "Bordeaux", lat: 44.8301, lng: -0.5667, prize: { fr: "Une viennoiserie", en: "A pastry" }, partner },
  { id: "peyberland", city: "bordeaux", name: { fr: "Place Pey-Berland", en: "Pey-Berland square" }, area: "Bordeaux", lat: 44.8376, lng: -0.5781, prize: { fr: "Un café", en: "A coffee" }, partner },
  { id: "cloche", city: "bordeaux", name: { fr: "Grosse Cloche", en: "Grosse Cloche" }, area: "Bordeaux", lat: 44.8356, lng: -0.5712, prize: { fr: "Un dessert", en: "A dessert" }, partner },
  { id: "jardin", city: "bordeaux", name: { fr: "Jardin public", en: "Public garden" }, area: "Bordeaux", lat: 44.8482, lng: -0.5786, prize: { fr: "Une boisson", en: "A drink" }, partner },
  { id: "chartrons", city: "bordeaux", name: { fr: "Quai des Chartrons", en: "Chartrons quay" }, area: "Bordeaux", lat: 44.8534, lng: -0.5688, prize: { fr: "Un café", en: "A coffee" }, partner },
  { id: "merignac", city: "bordeaux", name: { fr: "Centre de Mérignac", en: "Mérignac centre" }, area: "Mérignac", lat: 44.8378, lng: -0.6437, prize: { fr: "Une viennoiserie", en: "A pastry" }, partner },
  { id: "pessac", city: "bordeaux", name: { fr: "Centre de Pessac", en: "Pessac centre" }, area: "Pessac", lat: 44.8067, lng: -0.6308, prize: { fr: "Un café", en: "A coffee" }, partner },
  { id: "arc-port", city: "arcachon", name: { fr: "Jetée d'Eyrac", en: "Eyrac pier" }, area: "Arcachon", lat: 44.6618, lng: -1.1555, prize: { fr: "Une glace", en: "An ice cream" }, partner },
  { id: "arc-ville", city: "arcachon", name: { fr: "Ville d'été", en: "Summer town" }, area: "Arcachon", lat: 44.6582, lng: -1.1702, prize: { fr: "Un café", en: "A coffee" }, partner },
  { id: "lib-port", city: "libourne", name: { fr: "Port de l'Isle", en: "Isle river port" }, area: "Libourne", lat: 44.9148, lng: -0.2422, prize: { fr: "Un café", en: "A coffee" }, partner },
  { id: "lib-place", city: "libourne", name: { fr: "Place Abel Surchamp", en: "Abel Surchamp square" }, area: "Libourne", lat: 44.9162, lng: -0.2448, prize: { fr: "Une viennoiserie", en: "A pastry" }, partner },
  { id: "lr-port", city: "la-rochelle", name: { fr: "Vieux-Port", en: "Old port" }, area: "La Rochelle", lat: 46.1563, lng: -1.1528, prize: { fr: "Un café", en: "A coffee" }, partner },
  { id: "lr-chaine", city: "la-rochelle", name: { fr: "Tour de la Chaîne", en: "Chain tower" }, area: "La Rochelle", lat: 46.1556, lng: -1.1536, prize: { fr: "Une glace", en: "An ice cream" }, partner },
  { id: "tlse-capitole", city: "toulouse", name: { fr: "Place du Capitole", en: "Capitole square" }, area: "Toulouse", lat: 43.6044, lng: 1.4436, prize: { fr: "Un café", en: "A coffee" }, partner },
  { id: "bay-reduit", city: "bayonne", name: { fr: "Réduit", en: "The Réduit" }, area: "Bayonne", lat: 43.492, lng: -1.4755, prize: { fr: "Un café", en: "A coffee" }, partner },
  { id: "bia-grande", city: "biarritz", name: { fr: "Grande Plage", en: "Grande Plage" }, area: "Biarritz", lat: 43.4836, lng: -1.558, prize: { fr: "Une glace", en: "An ice cream" }, partner },
  { id: "nant-bouffay", city: "nantes", name: { fr: "Bouffay", en: "Bouffay" }, area: "Nantes", lat: 47.2156, lng: -1.5534, prize: { fr: "Un café", en: "A coffee" }, partner },
  { id: "lyon-bellecour", city: "lyon", name: { fr: "Place Bellecour", en: "Bellecour" }, area: "Lyon", lat: 45.7578, lng: 4.832, prize: { fr: "Un café", en: "A coffee" }, partner },
  { id: "lille-grande", city: "lille", name: { fr: "Grand-Place", en: "Grand Place" }, area: "Lille", lat: 50.637, lng: 3.0636, prize: { fr: "Une gaufre", en: "A waffle" }, partner },
  { id: "mrs-port", city: "marseille", name: { fr: "Vieux-Port", en: "Old port" }, area: "Marseille", lat: 43.2951, lng: 5.374, prize: { fr: "Un café", en: "A coffee" }, partner },
  { id: "nice-prom", city: "nice", name: { fr: "Promenade des Anglais", en: "Promenade des Anglais" }, area: "Nice", lat: 43.695, lng: 7.255, prize: { fr: "Une glace", en: "An ice cream" }, partner },
  { id: "mtp-comedie", city: "montpellier", name: { fr: "Place de la Comédie", en: "Comédie square" }, area: "Montpellier", lat: 43.6084, lng: 3.8796, prize: { fr: "Un café", en: "A coffee" }, partner },
  { id: "sxb-cathedrale", city: "strasbourg", name: { fr: "Cathédrale", en: "Cathedral" }, area: "Strasbourg", lat: 48.5818, lng: 7.7509, prize: { fr: "Un café", en: "A coffee" }, partner },
  { id: "rns-mairie", city: "rennes", name: { fr: "Place de la Mairie", en: "Town hall square" }, area: "Rennes", lat: 48.1116, lng: -1.6802, prize: { fr: "Un café", en: "A coffee" }, partner },
  { id: "tours-plumerau", city: "tours", name: { fr: "Place Plumereau", en: "Plumereau square" }, area: "Tours", lat: 47.3943, lng: 0.6822, prize: { fr: "Un café", en: "A coffee" }, partner },
  { id: "ang-chateau", city: "angers", name: { fr: "Château", en: "Castle" }, area: "Angers", lat: 47.47, lng: -0.56, prize: { fr: "Un café", en: "A coffee" }, partner },
  { id: "dij-liberation", city: "dijon", name: { fr: "Place de la Libération", en: "Liberation square" }, area: "Dijon", lat: 47.3216, lng: 5.0415, prize: { fr: "Un café", en: "A coffee" }, partner },
  { id: "par-hoteldeville", city: "paris", name: { fr: "Hôtel de Ville", en: "City hall" }, area: "Paris", lat: 48.8566, lng: 2.3522, prize: { fr: "Un café", en: "A coffee" }, partner },
  { id: "bxl-grandplace", city: "bruxelles", name: { fr: "Grand-Place", en: "Grand Place" }, area: "Bruxelles", lat: 50.8467, lng: 4.3525, prize: { fr: "Une gaufre", en: "A waffle" }, partner },
  { id: "liege-place", city: "liege", name: { fr: "Place Saint-Lambert", en: "Saint-Lambert square" }, area: "Liège", lat: 50.645, lng: 5.5734, prize: { fr: "Un café", en: "A coffee" }, partner },
  { id: "lux-knuedler", city: "luxembourg", name: { fr: "Place d'Armes", en: "Place d'Armes" }, area: "Luxembourg", lat: 49.611, lng: 6.1296, prize: { fr: "Un café", en: "A coffee" }, partner },
  { id: "gva-jet", city: "geneve", name: { fr: "Jet d'eau", en: "Jet d'eau" }, area: "Genève", lat: 46.2074, lng: 6.1559, prize: { fr: "Un café", en: "A coffee" }, partner },
  { id: "lau-cathedrale", city: "lausanne", name: { fr: "Cathédrale", en: "Cathedral" }, area: "Lausanne", lat: 46.522, lng: 6.635, prize: { fr: "Un café", en: "A coffee" }, partner },
];

function q(id: string, city: string, prompt: { fr: string; en: string }, choices: { fr: string; en: string }[], answer: number): Trivia {
  return { id, city, prompt, choices, answer };
}

export const TRIVIA: Trivia[] = [
  q("bx1", "bordeaux", { fr: "Le miroir d'eau fait face à quel bâtiment ?", en: "The water mirror faces which building?" }, [
    { fr: "La Bourse", en: "The Bourse" },
    { fr: "La gare Saint-Jean", en: "Saint-Jean station" },
    { fr: "Le stade", en: "The stadium" },
  ], 0),
  q("bx2", "bordeaux", { fr: "La Grosse Cloche était une ancienne…", en: "The Grosse Cloche was once a…" }, [
    { fr: "Porte de la ville", en: "City gate" },
    { fr: "Gare", en: "Station" },
    { fr: "Phare", en: "Lighthouse" },
  ], 0),
  q("bx3", "bordeaux", { fr: "La cathédrale Saint-André donne sur quelle place ?", en: "Saint-André cathedral opens onto which square?" }, [
    { fr: "Pey-Berland", en: "Pey-Berland" },
    { fr: "des Quinconces", en: "Quinconces" },
    { fr: "Gambetta", en: "Gambetta" },
  ], 0),
  q("bx4", "bordeaux", { fr: "Après Bordeaux, la Garonne file vers quel océan ?", en: "After Bordeaux, the Garonne runs toward which ocean?" }, [
    { fr: "Atlantique", en: "Atlantic" },
    { fr: "Méditerranée", en: "Mediterranean" },
    { fr: "Manche", en: "English Channel" },
  ], 0),
  q("bx5", "bordeaux", { fr: "Le marché des Capucins est surtout…", en: "The Capucins market is mainly…" }, [
    { fr: "Un marché couvert", en: "A covered market" },
    { fr: "Un stade", en: "A stadium" },
    { fr: "Une gare", en: "A station" },
  ], 0),
  q("bx6", "bordeaux", { fr: "L'aéroport de Bordeaux est sur quelle commune ?", en: "Bordeaux airport sits in which town?" }, [
    { fr: "Mérignac", en: "Mérignac" },
    { fr: "Arcachon", en: "Arcachon" },
    { fr: "Libourne", en: "Libourne" },
  ], 0),
  q("bx7", "bordeaux", { fr: "Pessac donne son nom à quelle appellation ?", en: "Pessac gives its name to which wine area?" }, [
    { fr: "Pessac-Léognan", en: "Pessac-Léognan" },
    { fr: "Champagne", en: "Champagne" },
    { fr: "Chablis", en: "Chablis" },
  ], 0),
  q("bx8", "bordeaux", { fr: "Le quai des Chartrons longe…", en: "The Chartrons quay runs along…" }, [
    { fr: "La Garonne", en: "The Garonne" },
    { fr: "La Seine", en: "The Seine" },
    { fr: "Le Rhône", en: "The Rhône" },
  ], 0),
  q("ar1", "arcachon", { fr: "Arcachon est posée sur…", en: "Arcachon sits on…" }, [
    { fr: "Un bassin", en: "A bay" },
    { fr: "Un lac de montagne", en: "A mountain lake" },
    { fr: "La Loire", en: "The Loire" },
  ], 0),
  q("ar2", "arcachon", { fr: "Les cabanes tchanquées sont…", en: "The stilt huts are…" }, [
    { fr: "Sur le bassin", en: "On the bay" },
    { fr: "Dans une grotte", en: "In a cave" },
    { fr: "Sur la Loire", en: "On the Loire" },
  ], 0),
  q("ar3", "arcachon", { fr: "La dune du Pilat domine le sud du bassin. Elle est…", en: "The Pilat dune towers over the south of the bay. It is…" }, [
    { fr: "Une dune de sable", en: "A sand dune" },
    { fr: "Un volcan", en: "A volcano" },
    { fr: "Un barrage", en: "A dam" },
  ], 0),
  q("ar4", "arcachon", { fr: "Arcachon est dans quel département ?", en: "Arcachon is in which area?" }, [
    { fr: "La Gironde", en: "Gironde" },
    { fr: "Le Finistère", en: "Finistère" },
    { fr: "Le Var", en: "Var" },
  ], 0),
  q("li1", "libourne", { fr: "Libourne est au confluent de l'Isle et de…", en: "Libourne sits where the Isle meets the…" }, [
    { fr: "Dordogne", en: "Dordogne" },
    { fr: "Seine", en: "Seine" },
    { fr: "Rhône", en: "Rhône" },
  ], 0),
  q("li2", "libourne", { fr: "Quelle cité médiévale est tout près ?", en: "Which medieval town is right nearby?" }, [
    { fr: "Saint-Émilion", en: "Saint-Émilion" },
    { fr: "Carcassonne", en: "Carcassonne" },
    { fr: "Honfleur", en: "Honfleur" },
  ], 0),
  q("li3", "libourne", { fr: "Libourne est une ville de…", en: "Libourne is a town in…" }, [
    { fr: "Gironde", en: "Gironde" },
    { fr: "Savoie", en: "Savoie" },
    { fr: "Alsace", en: "Alsace" },
  ], 0),
  q("lr1", "la-rochelle", { fr: "Le Vieux-Port est gardé par des…", en: "The old port is watched by…" }, [
    { fr: "Tours", en: "Towers" },
    { fr: "Volcans", en: "Volcanoes" },
    { fr: "Pistes de ski", en: "Ski slopes" },
  ], 0),
  q("lr2", "la-rochelle", { fr: "La Rochelle donne sur…", en: "La Rochelle faces the…" }, [
    { fr: "Atlantique", en: "Atlantic" },
    { fr: "Méditerranée", en: "Mediterranean" },
    { fr: "Lac Léman", en: "Lake Geneva" },
  ], 0),
  q("lr3", "la-rochelle", { fr: "La Rochelle est en…", en: "La Rochelle is in…" }, [
    { fr: "Charente-Maritime", en: "Charente-Maritime" },
    { fr: "Alpes", en: "The Alps" },
    { fr: "Corse", en: "Corsica" },
  ], 0),
  q("to1", "toulouse", { fr: "On surnomme Toulouse…", en: "Toulouse is nicknamed…" }, [
    { fr: "La ville rose", en: "The pink city" },
    { fr: "La ville bleue", en: "The blue city" },
    { fr: "La ville noire", en: "The black city" },
  ], 0),
  q("to2", "toulouse", { fr: "La place centrale s'appelle…", en: "The main square is called…" }, [
    { fr: "Le Capitole", en: "The Capitole" },
    { fr: "La Concorde", en: "Concorde" },
    { fr: "Bellecour", en: "Bellecour" },
  ], 0),
  q("ba1", "bayonne", { fr: "Bayonne est au confluent de la Nive et de…", en: "Bayonne sits where the Nive meets the…" }, [
    { fr: "Adour", en: "Adour" },
    { fr: "Seine", en: "Seine" },
    { fr: "Rhône", en: "Rhône" },
  ], 0),
  q("ba2", "bayonne", { fr: "Bayonne est célèbre pour son…", en: "Bayonne is famous for its…" }, [
    { fr: "Jambon", en: "Ham" },
    { fr: "Ski", en: "Skiing" },
    { fr: "Port spatial", en: "Spaceport" },
  ], 0),
  q("bi1", "biarritz", { fr: "Biarritz est surtout une ville de…", en: "Biarritz is above all a town of…" }, [
    { fr: "Surf et de plage", en: "Surf and beach" },
    { fr: "Montagne", en: "Mountains" },
    { fr: "Canaux", en: "Canals" },
  ], 0),
  q("bi2", "biarritz", { fr: "Le rocher de la Vierge est…", en: "The Rocher de la Vierge is…" }, [
    { fr: "Un rocher dans l'océan", en: "A rock in the ocean" },
    { fr: "Une gare", en: "A station" },
    { fr: "Un pont sur la Seine", en: "A bridge on the Seine" },
  ], 0),
  q("na1", "nantes", { fr: "Nantes est traversée par…", en: "Nantes is crossed by the…" }, [
    { fr: "Loire", en: "Loire" },
    { fr: "Rhône", en: "Rhône" },
    { fr: "Garonne", en: "Garonne" },
  ], 0),
  q("na2", "nantes", { fr: "Les Machines de l'île sont…", en: "The Machines of the Isle are…" }, [
    { fr: "Un atelier de machines géantes", en: "A workshop of giant machines" },
    { fr: "Un aéroport", en: "An airport" },
    { fr: "Une mine", en: "A mine" },
  ], 0),
  q("ly1", "lyon", { fr: "Lyon est au confluent du Rhône et de…", en: "Lyon sits where the Rhône meets the…" }, [
    { fr: "Saône", en: "Saône" },
    { fr: "Seine", en: "Seine" },
    { fr: "Loire", en: "Loire" },
  ], 0),
  q("ly2", "lyon", { fr: "Fourvière domine la ville. C'est…", en: "Fourvière looks over the city. It is…" }, [
    { fr: "Une colline et une basilique", en: "A hill and a basilica" },
    { fr: "Un port de pêche", en: "A fishing port" },
    { fr: "Une dune", en: "A dune" },
  ], 0),
  q("ll1", "lille", { fr: "La Grand-Place de Lille est aussi appelée…", en: "Lille's main square is also called…" }, [
    { fr: "Place du Général-de-Gaulle", en: "Place du Général-de-Gaulle" },
    { fr: "Place Bellecour", en: "Place Bellecour" },
    { fr: "Place Vendôme", en: "Place Vendôme" },
  ], 0),
  q("ll2", "lille", { fr: "Lille est tout près de…", en: "Lille is right next to…" }, [
    { fr: "La Belgique", en: "Belgium" },
    { fr: "L'Espagne", en: "Spain" },
    { fr: "L'Italie", en: "Italy" },
  ], 0),
  q("ma1", "marseille", { fr: "Notre-Dame de la Garde veille sur…", en: "Notre-Dame de la Garde watches over…" }, [
    { fr: "Le Vieux-Port", en: "The old port" },
    { fr: "La Loire", en: "The Loire" },
    { fr: "Les Alpes", en: "The Alps" },
  ], 0),
  q("ma2", "marseille", { fr: "Marseille est sur…", en: "Marseille is on the…" }, [
    { fr: "Méditerranée", en: "Mediterranean" },
    { fr: "Manche", en: "English Channel" },
    { fr: "Lac Léman", en: "Lake Geneva" },
  ], 0),
  q("ni1", "nice", { fr: "La Promenade des Anglais longe…", en: "The Promenade des Anglais runs along…" }, [
    { fr: "La baie des Anges", en: "The Baie des Anges" },
    { fr: "La Seine", en: "The Seine" },
    { fr: "Le Rhin", en: "The Rhine" },
  ], 0),
  q("ni2", "nice", { fr: "Nice est en…", en: "Nice is in…" }, [
    { fr: "Côte d'Azur", en: "The French Riviera" },
    { fr: "Bretagne", en: "Brittany" },
    { fr: "Alsace", en: "Alsace" },
  ], 0),
  q("mo1", "montpellier", { fr: "La place de la Comédie est au centre de…", en: "Place de la Comédie is the heart of…" }, [
    { fr: "Montpellier", en: "Montpellier" },
    { fr: "Lille", en: "Lille" },
    { fr: "Brest", en: "Brest" },
  ], 0),
  q("mo2", "montpellier", { fr: "Montpellier est proche de…", en: "Montpellier is close to the…" }, [
    { fr: "Méditerranée", en: "Mediterranean" },
    { fr: "Manche", en: "English Channel" },
    { fr: "Mer du Nord", en: "North Sea" },
  ], 0),
  q("st1", "strasbourg", { fr: "La cathédrale de Strasbourg est au bord de…", en: "Strasbourg cathedral stands by the…" }, [
    { fr: "L'Ill", en: "The Ill" },
    { fr: "La Loire", en: "The Loire" },
    { fr: "La Garonne", en: "The Garonne" },
  ], 0),
  q("st2", "strasbourg", { fr: "Strasbourg est au bord du…", en: "Strasbourg sits on the edge of…" }, [
    { fr: "Rhin", en: "The Rhine" },
    { fr: "Rhône", en: "The Rhône" },
    { fr: "Tage", en: "The Tagus" },
  ], 0),
  q("re1", "rennes", { fr: "Le Parlement de Bretagne est à…", en: "The Parliament of Brittany is in…" }, [
    { fr: "Rennes", en: "Rennes" },
    { fr: "Marseille", en: "Marseille" },
    { fr: "Nice", en: "Nice" },
  ], 0),
  q("re2", "rennes", { fr: "Rennes est la capitale de…", en: "Rennes is the capital of…" }, [
    { fr: "La Bretagne", en: "Brittany" },
    { fr: "L'Alsace", en: "Alsace" },
    { fr: "La Corse", en: "Corsica" },
  ], 0),
  q("tu1", "tours", { fr: "Tours est une ville de la…", en: "Tours is a city on the…" }, [
    { fr: "Loire", en: "Loire" },
    { fr: "Meuse", en: "Meuse" },
    { fr: "Durance", en: "Durance" },
  ], 0),
  q("tu2", "tours", { fr: "La place Plumereau est dans le…", en: "Place Plumereau is in the…" }, [
    { fr: "Vieux Tours", en: "Old Tours" },
    { fr: "Port de pêche", en: "Fishing port" },
    { fr: "Désert", en: "Desert" },
  ], 0),
  q("an1", "angers", { fr: "Le château d'Angers domine…", en: "The castle of Angers overlooks the…" }, [
    { fr: "Maine", en: "Maine" },
    { fr: "Seine", en: "Seine" },
    { fr: "Rhône", en: "Rhône" },
  ], 0),
  q("an2", "angers", { fr: "Angers est en…", en: "Angers is in…" }, [
    { fr: "Anjou", en: "Anjou" },
    { fr: "Savoie", en: "Savoie" },
    { fr: "Corse", en: "Corsica" },
  ], 0),
  q("di1", "dijon", { fr: "Le palais des ducs est à…", en: "The palace of the dukes is in…" }, [
    { fr: "Dijon", en: "Dijon" },
    { fr: "Brest", en: "Brest" },
    { fr: "Ajaccio", en: "Ajaccio" },
  ], 0),
  q("di2", "dijon", { fr: "Dijon est la ville de la moutarde et de la…", en: "Dijon is the city of mustard and…" }, [
    { fr: "Bourgogne", en: "Burgundy" },
    { fr: "Bretagne", en: "Brittany" },
    { fr: "Normandie seule", en: "Normandy only" },
  ], 0),
  q("pa1", "paris", { fr: "L'Hôtel de Ville de Paris est au bord de…", en: "Paris city hall stands by the…" }, [
    { fr: "Seine", en: "Seine" },
    { fr: "Garonne", en: "Garonne" },
    { fr: "Rhône", en: "Rhône" },
  ], 0),
  q("pa2", "paris", { fr: "Notre-Dame est sur…", en: "Notre-Dame stands on…" }, [
    { fr: "L'île de la Cité", en: "Île de la Cité" },
    { fr: "Une dune", en: "A dune" },
    { fr: "Le Vieux-Port de Marseille", en: "Marseille's old port" },
  ], 0),
  q("bxu1", "bruxelles", { fr: "La Grand-Place de Bruxelles est célèbre pour ses…", en: "Brussels' Grand Place is famous for its…" }, [
    { fr: "Maisons dorées", en: "Gilded houses" },
    { fr: "Pistes de ski", en: "Ski slopes" },
    { fr: "Dunes", en: "Dunes" },
  ], 0),
  q("bxu2", "bruxelles", { fr: "Bruxelles est la capitale de…", en: "Brussels is the capital of…" }, [
    { fr: "La Belgique", en: "Belgium" },
    { fr: "La Suisse", en: "Switzerland" },
    { fr: "L'Espagne", en: "Spain" },
  ], 0),
  q("lie1", "liege", { fr: "Liège est au bord de…", en: "Liège stands on the…" }, [
    { fr: "Meuse", en: "Meuse" },
    { fr: "Garonne", en: "Garonne" },
    { fr: "Tamise", en: "Thames" },
  ], 0),
  q("lie2", "liege", { fr: "Liège est en…", en: "Liège is in…" }, [
    { fr: "Belgique", en: "Belgium" },
    { fr: "Portugal", en: "Portugal" },
    { fr: "Irlande", en: "Ireland" },
  ], 0),
  q("lux1", "luxembourg", { fr: "La ville de Luxembourg est bâtie au-dessus de…", en: "Luxembourg City is built above…" }, [
    { fr: "Vallées et casemates", en: "Valleys and casemates" },
    { fr: "Une dune", en: "A dune" },
    { fr: "Un volcan", en: "A volcano" },
  ], 0),
  q("lux2", "luxembourg", { fr: "Luxembourg est un…", en: "Luxembourg is a…" }, [
    { fr: "Pays", en: "Country" },
    { fr: "Quartier de Lyon", en: "District of Lyon" },
    { fr: "Lac", en: "Lake" },
  ], 0),
  q("ge1", "geneve", { fr: "Le jet d'eau se dresse sur…", en: "The jet d'eau rises from…" }, [
    { fr: "Le lac Léman", en: "Lake Geneva" },
    { fr: "La Loire", en: "The Loire" },
    { fr: "La Garonne", en: "The Garonne" },
  ], 0),
  q("ge2", "geneve", { fr: "Genève est en…", en: "Geneva is in…" }, [
    { fr: "Suisse", en: "Switzerland" },
    { fr: "Belgique", en: "Belgium" },
    { fr: "Portugal", en: "Portugal" },
  ], 0),
  q("la1", "lausanne", { fr: "Lausanne descend vers…", en: "Lausanne slopes down toward…" }, [
    { fr: "Le lac Léman", en: "Lake Geneva" },
    { fr: "L'océan Atlantique", en: "The Atlantic" },
    { fr: "La Manche", en: "The Channel" },
  ], 0),
  q("la2", "lausanne", { fr: "La cathédrale de Lausanne domine…", en: "Lausanne cathedral overlooks…" }, [
    { fr: "La ville", en: "The city" },
    { fr: "Le désert", en: "The desert" },
    { fr: "Un port de pêche", en: "A fishing port" },
  ], 0),
];

export function cityById(id: string) {
  return CITIES.find((city) => city.id === id) ?? CITIES[0];
}

export function placesFor(cityId: string) {
  return PLACES.filter((place) => place.city === cityId);
}

export function questionsFor(cityId: string) {
  return TRIVIA.filter((item) => item.city === cityId);
}

export function distanceKm(aLat: number, aLng: number, bLat: number, bLng: number) {
  const rad = Math.PI / 180;
  const dLat = (bLat - aLat) * rad;
  const dLng = (bLng - aLng) * rad;
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(aLat * rad) * Math.cos(bLat * rad) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}
