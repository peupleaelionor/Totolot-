export type Spot = { name: string; fact: string };

export type PlaceDossier = {
  id: string;
  hook: string;
  facts: string[];
  around: Spot[];
  towns: Spot[];
};

export const dossiers: Record<string, PlaceDossier> = {
  bordeaux: {
    id: "bordeaux",
    hook: "Une statue casse ses chaînes, tout en haut d’une colonne.",
    facts: [
      "La place des Quinconces est une des plus grandes places d’Europe.",
      "Le monument aux Girondins a été construit de 1894 à 1902. Il rappelle des députés tués pendant la Révolution.",
      "Tout en haut, une statue de bronze : la Liberté casse ses chaînes. L’ensemble culmine à 54 mètres.",
      "Deux fontaines entourent la colonne. Leurs bronzes ont été enlevés pendant la Seconde Guerre mondiale, puis remis en 1983.",
      "Le monument est classé Monument historique depuis 2011.",
    ],
    around: [
      { name: "Miroir d’eau", fact: "Juste au sud, devant la place de la Bourse, au bord de la Garonne." },
      { name: "Grand Théâtre", fact: "À deux pas, place de la Comédie." },
      { name: "Chartrons", fact: "Au nord. C’était le quartier des marchands de vin." },
      { name: "Montaigne et Montesquieu", fact: "Leurs statues sont sur la place, côté centre-ville." },
    ],
    towns: [
      { name: "Mérignac", fact: "L’aéroport de Bordeaux est ici." },
      { name: "Pessac", fact: "La cité Frugès : des maisons dessinées par Le Corbusier, à l’Unesco." },
      { name: "Talence", fact: "Collée au sud de Bordeaux." },
      { name: "Bègles", fact: "Entre Bordeaux et la Garonne, au sud." },
      { name: "Cenon", fact: "Rive droite, en face du centre." },
      { name: "Lormont", fact: "Rive droite aussi, un peu plus au nord." },
      { name: "Bassens", fact: "Le port, toujours sur la rive droite." },
      { name: "Ambès", fact: "Là où la Dordogne rejoint la Garonne." },
    ],
  },
  paris: {
    id: "paris",
    hook: "Une vraie île, au milieu du fleuve.",
    facts: [
      "L’île de la Cité est une île naturelle de la Seine. C’est le vieux cœur de Paris.",
      "Notre-Dame, la Sainte-Chapelle et la Conciergerie sont sur cette île.",
      "Le Pont Neuf porte mal son nom : c’est le plus vieux pont de Paris encore debout. Le chantier a commencé en 1578.",
      "La Seine sépare la rive droite et la rive gauche. Les ponts les relient.",
    ],
    around: [
      { name: "Île Saint-Louis", fact: "L’île d’à côté, plus petite et plus calme." },
      { name: "Le Marais", fact: "Rive droite, juste au nord de l’île." },
      { name: "Quartier latin", fact: "Rive gauche. La Sorbonne est là." },
      { name: "Hôtel de Ville", fact: "En face de l’île, sur la rive droite." },
    ],
    towns: [
      { name: "Boulogne-Billancourt", fact: "À l’ouest, le long de la Seine." },
      { name: "Saint-Denis", fact: "Au nord. La basilique abrite des tombeaux de rois." },
      { name: "Montreuil", fact: "À l’est, collée à Paris." },
      { name: "Vincennes", fact: "Le château est au bout du bois, à l’est." },
      { name: "Issy-les-Moulineaux", fact: "Au sud-ouest, rive gauche." },
      { name: "Nanterre", fact: "À l’ouest, au-delà du bois de Boulogne." },
    ],
  },
  lyon: {
    id: "lyon",
    hook: "Un passage qui traverse les immeubles.",
    facts: [
      "Une traboule est un passage qui relie deux rues en traversant des immeubles. Le mot vient du latin « trans-ambulare » : passer à travers.",
      "Lyon en compte environ 500. Près de 200 sont dans le Vieux-Lyon. Beaucoup s’ouvrent de 7 h à 19 h.",
      "Ce sont des maisons. On passe sans crier et sans courir.",
      "Le Vieux-Lyon, la colline de Fourvière, les pentes de la Croix-Rousse et une partie de la Presqu’île sont à l’Unesco depuis 1998.",
      "Deux fleuves se rejoignent au sud de la Presqu’île : le Rhône et la Saône.",
    ],
    around: [
      { name: "Croix-Rousse", fact: "La « colline qui travaille ». Les canuts, ouvriers de la soie, y habitaient." },
      { name: "Fourvière", fact: "La « colline qui prie », avec la basilique au-dessus de la Saône." },
      { name: "Presqu’île", fact: "La bande de terre entre les deux fleuves. Terreaux, Bellecour." },
      { name: "Confluence", fact: "Tout au sud, là où les deux fleuves n’en font plus qu’un." },
    ],
    towns: [
      { name: "Villeurbanne", fact: "Collée à Lyon, à l’est. Le campus de la Doua est là." },
      { name: "Caluire-et-Cuire", fact: "Au nord, entre Saône et Rhône." },
      { name: "Vénissieux", fact: "Au sud-est." },
      { name: "Oullins", fact: "Au sud, rive droite de la Saône avant la confluence." },
      { name: "Bron", fact: "À l’est. L’aéroport de Lyon-Bron est de ce côté." },
    ],
  },
  marseille: {
    id: "marseille",
    hook: "Une bonne mère en or, au-dessus de la ville.",
    facts: [
      "Les Marseillais l’appellent la Bonne Mère.",
      "Une chapelle est là depuis 1214. L’église actuelle a été commencée en 1853 et consacrée en 1864.",
      "L’architecte Henri-Jacques Espérandieu a choisi un style néo-byzantin : bandes de pierre claire et sombre, mosaïques.",
      "La statue dorée de la Vierge à l’enfant mesure environ 11 mètres. Elle a été posée en 1870.",
      "Du parvis, on voit la ville, les collines et la mer.",
    ],
    around: [
      { name: "Vieux-Port", fact: "En bas de la colline. Le port historique." },
      { name: "Le Panier", fact: "Le plus vieux quartier, au nord du Vieux-Port." },
      { name: "MuCEM", fact: "Au bout du port, ouvert en 2013, dans le fort Saint-Jean." },
      { name: "Vallon des Auffes", fact: "Un petit port de pêcheurs, sur la corniche, au sud." },
      { name: "Château d’If", fact: "Sur une île, en face. On le voit par beau temps." },
    ],
    towns: [
      { name: "Aubagne", fact: "À l’est. Ville de Pagnol, au pied du Garlaban." },
      { name: "Aix-en-Provence", fact: "Au nord. Une autre ville, à une trentaine de minutes." },
      { name: "La Ciotat", fact: "À l’est, sur la côte. Les chantiers navals et les calanques." },
      { name: "Cassis", fact: "Entre Marseille et La Ciotat. Le cap Canaille est juste à côté." },
      { name: "Martigues", fact: "À l’ouest, au bord de l’étang de Berre." },
    ],
  },
  strasbourg: {
    id: "strasbourg",
    hook: "Des maisons qui montrent leur squelette de bois.",
    facts: [
      "La Petite France est l’ancien quartier des tanneurs, des meuniers et des pêcheurs.",
      "L’Ill s’y sépare en plusieurs bras. Les maisons à colombages datent surtout des XVIe et XVIIe siècles.",
      "La Maison des Tanneurs date de 1572. Les peaux séchaient dans les greniers ouverts.",
      "Les Ponts Couverts n’ont plus de toit depuis le XVIIIe siècle. Le nom est resté. Il y a quatre tours.",
      "Le barrage Vauban, juste à côté, date des années 1680. La Grande Île est à l’Unesco depuis 1988.",
    ],
    around: [
      { name: "Cathédrale", fact: "Au centre de la Grande Île. Une seule flèche." },
      { name: "Place Kléber", fact: "La grande place du centre, au nord de la Petite France." },
      { name: "Neustadt", fact: "Le quartier construit quand Strasbourg était allemande, à la fin du XIXe siècle. Lui aussi à l’Unesco." },
      { name: "Krutenau", fact: "À l’est de la Grande Île, ancien quartier de bateliers." },
    ],
    towns: [
      { name: "Schiltigheim", fact: "Au nord. On l’appelle parfois la ville de la bière." },
      { name: "Kehl", fact: "De l’autre côté du Rhin, en Allemagne. Le tram y va." },
      { name: "Illkirch-Graffenstaden", fact: "Au sud, le long de l’Ill." },
      { name: "Ostwald", fact: "Au sud-ouest, entre le canal et la ville." },
      { name: "Oberhausbergen", fact: "À l’ouest, sur les collines." },
    ],
  },
};

export function dossierOf(id: string) {
  return dossiers[id];
}
