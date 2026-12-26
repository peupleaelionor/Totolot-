import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";

/** [id, place, question, options, answer, hint, fact] */
const bank = {
  bordeaux: [
    ["bdx-garonne", "Quais", "Quel fleuve passe devant les Quinconces ?", ["La Garonne", "La Dordogne", "La Loire", "Le Lot"], 0, "Les façades du XVIIIe siècle le regardent.", "Bordeaux est au bord de la Garonne."],
    ["bdx-pont-pierre", "Pont de pierre", "Combien d’arches a le pont de pierre ?", ["7", "12", "17", "21"], 2, "Autant que de lettres dans « Napoléon Bonaparte ».", "Le pont de pierre a 17 arches."],
    ["bdx-theatre", "Grand Théâtre", "Qui a conçu le Grand Théâtre ?", ["Victor Louis", "Victor Hugo", "Gustave Eiffel", "Haussmann"], 0, "La salle est tout près de la Comédie.", "Victor Louis a conçu le Grand Théâtre."],
    ["bdx-bourse", "Place de la Bourse", "La place de la Bourse date surtout de quel siècle ?", ["XVIe", "XVIIe", "XVIIIe", "XXe"], 2, "Les façades se reflètent dans le miroir d’eau.", "La place de la Bourse est du XVIIIe siècle."],
    ["bdx-miroir", "Miroir d’eau", "Le miroir d’eau a été inauguré vers quelle année ?", ["1998", "2006", "2013", "2019"], 1, "Il est en face de la Bourse.", "Le miroir d’eau date de 2006."],
    ["bdx-chartrons", "Chartrons", "Les Chartrons étaient le quartier de quel métier ?", ["Les négociants en vin", "Les pêcheurs", "Les tisserands", "Les verriers"], 0, "Au nord des Quinconces, le long du fleuve.", "Les Chartrons, c’était le vin."],
    ["bdx-cite-vin", "Cité du Vin", "La Cité du Vin a ouvert en quelle année ?", ["2008", "2012", "2016", "2020"], 2, "Le bâtiment est au bord de la Garonne, vers les bassins.", "La Cité du Vin a ouvert en 2016."],
    ["bdx-andre", "Cathédrale", "Quelle est la cathédrale de Bordeaux ?", ["Saint-André", "Saint-Michel", "Saint-Seurin", "Saint-Pierre"], 0, "Sa tour-clocher est à côté, séparée.", "La cathédrale s’appelle Saint-André."],
    ["bdx-pey", "Pey-Berland", "Comment s’appelle la tour isolée à côté de la cathédrale ?", ["Pey-Berland", "Saint-Michel", "Cailhau", "Grosse Cloche"], 0, "On peut y monter. Elle ne touche pas l’église.", "C’est la tour Pey-Berland."],
    ["bdx-capc", "CAPC", "Le CAPC, dans l’ancien entrepôt, est un musée de quoi ?", ["De la marine", "D’art contemporain", "Du vin", "De la préhistoire"], 1, "Le bâtiment servait au commerce colonial.", "Le CAPC montre l’art contemporain."],
    ["bdx-base", "Bassins à flot", "La base sous-marine a été construite pendant quelle guerre ?", ["1914", "1870", "1939-1945", "Algérie"], 2, "C’est un énorme bloc de béton, au nord.", "La base date de la Seconde Guerre mondiale."],
    ["bdx-catherine", "Sainte-Catherine", "La rue Sainte-Catherine est surtout connue comme…", ["Rue commerçante piétonne", "Autoroute urbaine", "Quai de déchargement", "Piste cyclable"], 0, "Elle relie la Victoire à la Comédie.", "Sainte-Catherine est une grande rue piétonne."],
    ["bdx-rohan", "Palais Rohan", "À Bordeaux, le palais Rohan sert aujourd’hui de…", ["Hôtel de ville", "Gare", "Stade", "Prison"], 0, "Il est juste à côté de la cathédrale.", "Le palais Rohan est l’hôtel de ville."],
    ["bdx-ambes", "Bec d’Ambès", "La Garonne et la Dordogne se rejoignent vers…", ["Ambès", "Arcachon", "Libourne", "Langon"], 0, "Après, le fleuve s’appelle la Gironde.", "Elles se rejoignent au bec d’Ambès."],
    ["bdx-tram", "Tramway", "Le tramway moderne de Bordeaux a rouvert vers…", ["1985", "1995", "2003", "2015"], 2, "Il traverse le centre sans ligne électrique au-dessus.", "Le tram est revenu en 2003."],
    ["bdx-chaban", "Bacalan", "Le pont Jacques-Chaban-Delmas est un pont…", ["Levant", "Suspendu en bois", "Couvert", "Romain"], 0, "Il s’ouvre pour laisser passer les bateaux.", "C’est un pont levant, ouvert en 2013."],
    ["bdx-darwin", "Darwin", "Darwin occupe d’anciens bâtiments de…", ["La caserne Niel", "La cathédrale", "L’aéroport", "Le stade"], 0, "Rive droite, face aux bassins.", "Darwin est dans l’ancienne caserne Niel."],
    ["bdx-capucins", "Capucins", "Le marché des Capucins est surtout un marché…", ["Alimentaire", "Aux voitures", "Aux timbres", "De nuit uniquement"], 0, "On l’appelle souvent le ventre de Bordeaux.", "Les Capucins, c’est le grand marché."],
    ["bdx-michel", "Saint-Michel", "La flèche la plus isolée du quartier Saint-Michel s’appelle…", ["La flèche Saint-Michel", "Pey-Berland", "La Grosse Cloche", "Cailhau"], 0, "Elle est à part de l’église, comme un clocher déposé à côté.", "C’est la flèche Saint-Michel."],
    ["bdx-victoire", "Victoire", "La place de la Victoire est surtout connue pour…", ["Les étudiants et la porte d’Aquitaine", "Le port de pêche", "L’aéroport", "Les dunes"], 0, "L’université est juste à côté.", "La Victoire, c’est la porte et les étudiants."],
    ["bdx-54", "Girondins", "Le monument aux Girondins culmine à environ…", ["18 m", "34 m", "54 m", "100 m"], 2, "La statue tout en haut casse ses chaînes.", "L’ensemble atteint environ 54 mètres."],
    ["bdx-mh", "Girondins", "Le monument aux Girondins est classé Monument historique depuis…", ["1902", "1945", "1983", "2011"], 3, "Les bronzes des fontaines ont été remis bien avant.", "Le classement date de 2011."],
    ["bdx-statues", "Quinconces", "Quels deux écrivains ont leur statue aux Quinconces ?", ["Montaigne et Montesquieu", "Voltaire et Rousseau", "Hugo et Zola", "Rabelais et Montaigne"], 0, "Côté centre-ville, pas côté fleuve.", "Montaigne et Montesquieu."],
    ["bdx-fruges", "Pessac", "La cité Frugès, à Pessac, a été dessinée par…", ["Le Corbusier", "Eiffel", "Haussmann", "Viollet-le-Duc"], 0, "Ce sont des maisons, pas une tour.", "Le Corbusier a dessiné la cité Frugès."],
    ["bdx-aeroport", "Mérignac", "L’aéroport de Bordeaux est sur la commune de…", ["Mérignac", "Arcachon", "Libourne", "Langon"], 0, "À l’ouest de la ville.", "L’aéroport est à Mérignac."],
    ["bdx-medoc", "Médoc", "Le Médoc, pour le vin, est sur quelle rive ?", ["La rive gauche de la Gironde", "La rive droite", "L’océan", "La Dordogne seule"], 0, "Pauillac et Margaux sont de ce côté.", "Le Médoc est en rive gauche."],
    ["bdx-gironde", "Estuaire", "Après Ambès, le fleuve commun s’appelle…", ["La Gironde", "La Garonne", "L’Adour", "La Charente"], 0, "C’est l’estuaire, jusqu’à l’océan.", "Il s’appelle la Gironde."],
    ["bdx-droit", "Rive droite", "La rive droite en face du centre, c’est plutôt…", ["La Bastide", "Le Médoc", "Le Bassin", "Les Landes"], 0, "On y va par le pont de pierre.", "En face, c’est la Bastide."],
    ["bdx-ubb", "Sport", "Le club de rugby de la ville s’appelle…", ["Union Bordeaux Bègles", "Les Girondins uniquement", "Le Stade Bordelais seul aujourd’hui comme seul pro", "Le Racing"], 0, "Le maillot est souvent bordeaux.", "L’UBB, Union Bordeaux Bègles."],
    ["bdx-cannele", "Gourmandise", "La petite pâtisserie au rhum et à la vanille, emblème de la ville, s’appelle…", ["Le canelé", "Le macaron", "La madeleine", "Le calisson"], 0, "On le voit dans toutes les vitrines du centre.", "C’est le canelé."],
  ],
  paris: [
    ["par-seine", "Île de la Cité", "Quel fleuve entoure l’île de la Cité ?", ["La Loire", "La Seine", "La Marne", "L’Oise"], 1, "Les bouquinistes sont sur ses quais.", "C’est la Seine."],
    ["par-nd-roses", "Notre-Dame", "Combien de grandes rosaces a Notre-Dame ?", ["1", "2", "3", "5"], 2, "Ouest, nord et sud.", "Il y en a trois."],
    ["par-pont-neuf", "Pont Neuf", "Quel est le plus vieux pont de Paris encore en service ?", ["Pont Marie", "Pont Neuf", "Pont des Arts", "Pont Alexandre III"], 1, "Son nom trompe.", "C’est le Pont Neuf."],
    ["par-vendome", "Vendôme", "Le bronze de la colonne Vendôme vient de quelle bataille ?", ["Austerlitz", "Waterloo", "Iéna", "Wagram"], 0, "1805.", "Les canons d’Austerlitz."],
    ["par-chapelle", "Sainte-Chapelle", "La Sainte-Chapelle a été voulue par quel roi ?", ["Saint Louis", "Henri IV", "Louis XIV", "François Ier"], 0, "Elle est dans l’enceinte du Palais de justice.", "Saint Louis, Louis IX."],
    ["par-conciergerie", "Conciergerie", "Quelle reine a été enfermée à la Conciergerie ?", ["Marie-Antoinette", "Catherine de Médicis", "Anne d’Autriche", "Joséphine"], 0, "Le bâtiment est sur l’île, côté ouest.", "Marie-Antoinette."],
    ["par-louvre", "Louvre", "Avant d’être un musée, le Louvre était…", ["Un palais royal", "Une gare", "Un marché", "Un phare"], 0, "La pyramide est dans la cour.", "C’était un palais."],
    ["par-eiffel", "Tour Eiffel", "La tour Eiffel a été construite pour l’Exposition de…", ["1889", "1900", "1925", "1855"], 0, "Le centenaire de la Révolution.", "1889."],
    ["par-montmartre", "Montmartre", "La basilique blanche sur la butte s’appelle…", ["Sacré-Cœur", "Madeleine", "Saint-Sulpice", "Trinité"], 0, "On la voit de loin, au nord.", "Le Sacré-Cœur."],
    ["par-pantheon", "Panthéon", "Le Panthéon, sur la montagne Sainte-Geneviève, abrite…", ["Des tombeaux de grandes figures", "La Bourse", "Un aquarium", "Le Sénat"], 0, "Le dôme est au Quartier latin.", "Des tombeaux, dont Victor Hugo."],
    ["par-orsay", "Orsay", "Le musée d’Orsay est installé dans…", ["Une ancienne gare", "Une caserne", "Un château d’eau", "Un théâtre"], 0, "Le long de la Seine, rive gauche.", "C’était une gare."],
    ["par-pompidou", "Beaubourg", "Le Centre Pompidou montre surtout…", ["L’art moderne et contemporain", "Des dinosaures", "La marine", "Le vin"], 0, "Les tuyaux sont à l’extérieur.", "L’art du XXe siècle, et après."],
    ["par-lachaise", "Est", "Le grand cimetière de l’est s’appelle…", ["Père-Lachaise", "Montparnasse", "Passy", "Picpus"], 0, "Jim Morrison et Édith Piaf y sont.", "Le Père-Lachaise."],
    ["par-invalides", "Invalides", "Le tombeau de Napoléon est aux…", ["Invalides", "Tuileries", "À la Concorde", "Au Panthéon"], 0, "Sous le dôme doré.", "Aux Invalides."],
    ["par-concorde", "Concorde", "L’obélisque de la Concorde vient de…", ["Louxor, en Égypte", "Rome", "Athènes", "Istamboul"], 0, "Il est au centre de la place.", "Il vient de Louxor."],
    ["par-garnier", "Opéra", "L’opéra aux marches et au grand escalier s’appelle…", ["Opéra Garnier", "Opéra Bastille", "Châtelet", "Odéon"], 0, "Au bout de l’avenue de l’Opéra.", "L’Opéra Garnier."],
    ["par-marais", "Marais", "Le Marais est sur quelle rive ?", ["Rive droite", "Rive gauche", "Sur l’île", "À La Défense"], 0, "Juste au nord de l’île de la Cité.", "Rive droite."],
    ["par-latin", "Quartier latin", "La Sorbonne est dans quel quartier ?", ["Le Quartier latin", "Le Marais", "Batignolles", "Belleville"], 0, "Rive gauche, autour du boulevard Saint-Michel.", "Le Quartier latin."],
    ["par-catas", "Catacombes", "Les Catacombes de Paris sont…", ["D’anciennes carrières remplies d’ossements", "Un métro abandonné", "Une grotte naturelle", "Un égout visitable seulement"], 0, "L’entrée est dans le 14e.", "D’anciennes carrières."],
    ["par-etoile", "Étoile", "L’Arc de triomphe est au milieu de quelle place ?", ["Charles-de-Gaulle, l’Étoile", "La Concorde", "Vendôme", "La Nation"], 0, "Douze avenues en partent.", "La place de l’Étoile."],
    ["par-canal", "Canal", "Le canal qui traverse le 10e arrondissement s’appelle…", ["Saint-Martin", "Saint-Denis uniquement", "Ourcq uniquement", "La Bièvre"], 0, "Les écluses sont au milieu des cafés.", "Le canal Saint-Martin."],
    ["par-alexandre", "Grand Palais", "Le pont le plus décoré, entre les Invalides et les Champs-Élysées, s’appelle…", ["Alexandre III", "Pont Neuf", "Tolbiac", "Bir-Hakeim"], 0, "Les lampadaires sont dorés.", "Le pont Alexandre III."],
    ["par-defense", "La Défense", "Le grand cube ouvert de La Défense s’appelle…", ["La Grande Arche", "La Pyramide", "Le CNIT seulement", "Tour Montparnasse"], 0, "Dans l’axe de l’Arc de triomphe.", "La Grande Arche."],
    ["par-vincennes", "Est", "Le château au bout du bois de Vincennes était…", ["Une résidence royale", "Une gare", "Un moulin", "Un phare"], 0, "À l’est de Paris.", "Un château royal."],
    ["par-bastille", "Bastille", "La prison de la Bastille, aujourd’hui…", ["N’existe plus, une colonne est à sa place", "Est un musée intact", "Est une gare", "Est sous le Louvre"], 0, "La place est à l’est du Marais.", "La prison a été démolie."],
    ["par-bouquinistes", "Quais", "Les boîtes vertes des bouquinistes sont sur…", ["Les quais de la Seine", "Le périphérique", "Les toits", "Le canal de l’Ourcq seulement"], 0, "Ils vendent des livres d’occasion.", "Sur les quais."],
    ["par-metro", "Métro", "Le métro de Paris a ouvert pour l’Exposition de…", ["1900", "1889", "1937", "1968"], 0, "La ligne 1 est la plus ancienne.", "1900."],
    ["par-butte", "13e", "La Butte-aux-Cailles est un quartier…", ["Du 13e, sur une colline", "De Montmartre", "De La Défense", "Du bois de Boulogne"], 0, "Petites rues, côté rive gauche.", "Dans le 13e."],
    ["par-hotel-ville", "Hôtel de Ville", "L’Hôtel de Ville est sur quelle rive ?", ["Rive droite", "Rive gauche", "Île Saint-Louis", "Île aux Cygnes"], 0, "En face de l’île de la Cité.", "Rive droite."],
    ["par-saint-louis", "Îles", "L’île juste à l’est de la Cité s’appelle…", ["Île Saint-Louis", "Île de la Jatte", "Île Seguin", "Île aux Cygnes"], 0, "Plus calme, des hôtels particuliers.", "L’île Saint-Louis."],
  ],
  lyon: [
    ["lyo-traboule", "Vieux-Lyon", "Le passage qui traverse les immeubles s’appelle…", ["Une traboule", "Une écluse", "Une calanque", "Une bastide"], 0, "Du latin « passer à travers ».", "Une traboule."],
    ["lyo-fourviere", "Fourvière", "La basilique de Fourvière est dédiée à…", ["Saint Jean", "La Vierge Marie", "Saint Irénée", "Saint Pothin"], 1, "La colline qui prie.", "À la Vierge Marie."],
    ["lyo-bellecour", "Bellecour", "La grande place au centre de la Presqu’île s’appelle…", ["Terreaux", "Bellecour", "Carnot", "Guichard"], 1, "La statue de Louis XIV est au milieu.", "Bellecour."],
    ["lyo-fleuves", "Presqu’île", "Les deux fleuves de Lyon sont…", ["Rhône et Saône", "Rhône et Isère", "Saône et Loire", "Rhône et Ain"], 0, "Ils se rejoignent au sud.", "Le Rhône et la Saône."],
    ["lyo-unesco", "UNESCO", "Le centre historique de Lyon est à l’UNESCO depuis…", ["1988", "1998", "2008", "2018"], 1, "Vieux-Lyon, Fourvière, Croix-Rousse, Presqu’île.", "1998."],
    ["lyo-canuts", "Croix-Rousse", "Les canuts étaient des…", ["Ouvriers de la soie", "Mariniers", "Vignerons", "Mineurs"], 0, "Leurs ateliers avaient de hauts plafonds.", "Ils tissaient la soie."],
    ["lyo-collines", "Deux collines", "On dit de la Croix-Rousse qu’elle est la colline…", ["Qui travaille", "Qui prie", "Qui dort", "Qui brûle"], 0, "Fourvière, en face, prie.", "La colline qui travaille."],
    ["lyo-lumiere", "Monplaisir", "Les frères Lumière ont mis au point le cinématographe à…", ["Lyon", "Paris", "Nice", "Grenoble"], 0, "Leur usine était à Monplaisir.", "À Lyon."],
    ["lyo-guignol", "Guignol", "Guignol a été créé à Lyon par…", ["Laurent Mourguet", "Jean de La Fontaine", "Molière", "Offenbach"], 0, "La marionnette parle comme la ville.", "Laurent Mourguet."],
    ["lyo-lumieres-fete", "8 décembre", "La Fête des lumières a lieu autour du…", ["8 décembre", "14 juillet", "1er mai", "15 août"], 0, "Les fenêtres se couvrent de lumignons.", "Le 8 décembre."],
    ["lyo-bocuse", "Cuisine", "Le chef Paul Bocuse est associé à…", ["Lyon", "Marseille", "Lille", "Bordeaux"], 0, "Les halles portent son nom.", "À Lyon."],
    ["lyo-bouchon", "Tables", "Un « bouchon » lyonnais est…", ["Un petit restaurant", "Un bouchon de carafe seulement", "Un pont", "Une traboule fermée"], 0, "On y mange quenelle et cervelle de canut.", "Un restaurant."],
    ["lyo-terreaux", "Terreaux", "La fontaine de la place des Terreaux est de…", ["Bartholdi", "Eiffel", "Rodin seulement", "Maillol"], 0, "Il a aussi fait la Liberté à New York.", "Bartholdi."],
    ["lyo-tete-dor", "Tête d’Or", "Le grand parc au nord de la Presqu’île s’appelle…", ["Tête d’Or", "Gerland", "Blandan", "Sergent Blandan"], 0, "Il a un lac et un zoo.", "Le parc de la Tête d’Or."],
    ["lyo-confluence", "Confluence", "La Confluence est le quartier où…", ["Les deux fleuves se rejoignent", "La soie était teinte seulement", "Se trouve l’aéroport", "Commence la Croix-Rousse"], 0, "Tout au sud de la Presqu’île.", "Le Rhône rejoint la Saône."],
    ["lyo-hotel-dieu", "Quai", "L’Hôtel-Dieu, au bord du Rhône, était…", ["Un hôpital", "Une gare", "Un théâtre", "Une prison"], 0, "Le grand dôme se voit depuis les quais.", "Un hôpital."],
    ["lyo-saint-jean", "Vieux-Lyon", "La cathédrale du Vieux-Lyon s’appelle…", ["Saint-Jean", "Saint-Nizier", "Fourvière", "Saint-Paul"], 0, "La primatiale, au bas de la colline.", "Saint-Jean."],
    ["lyo-romain", "Fourvière", "Les théâtres romains sont sur la colline de…", ["Fourvière", "Croix-Rousse", "La Duchère", "Gerland"], 0, "On s’assoit dans les gradins face à la ville.", "Fourvière."],
    ["lyo-voraces", "Pentes", "La cour des Voraces est une grande cour de…", ["La Croix-Rousse", "Fourvière", "Villeurbanne", "Oullins"], 0, "L’escalier monumental est dans la cour.", "Sur les pentes de la Croix-Rousse."],
    ["lyo-mur", "Croix-Rousse", "Le mur peint des Canuts se trouve…", ["Boulevard des Canuts", "Place Bellecour", "Au musée des Confluences seulement", "Dans le métro A"], 0, "C’est une fresque immense.", "Sur le boulevard des Canuts."],
    ["lyo-funiculaire", "Colline", "Pour monter à Fourvière sans marcher, on prend…", ["Le funiculaire", "Le téléphérique urbain", "Le bateau-mouche", "Le tram-train"], 0, "Deux lignes partent de Saint-Jean.", "Le funiculaire."],
    ["lyo-praline", "Gourmandise", "La praline rose est une spécialité…", ["Lyonnaise", "Marseillaise", "Strasbourgeoise", "Bordelaise"], 0, "Amandes caramélisées, souvent roses.", "De Lyon."],
    ["lyo-halles", "Part-Dieu", "Les halles alimentaires du centre portent le nom de…", ["Paul Bocuse", "Guignol", "Lumières", "Rabelais"], 0, "Près de la Part-Dieu.", "Les Halles Paul Bocuse."],
    ["lyo-gratte-ciel", "Villeurbanne", "Le quartier des Gratte-ciel est à…", ["Villeurbanne", "Sainte-Foy", "Oullins", "Givors"], 0, "Collé à Lyon, à l’est.", "À Villeurbanne."],
    ["lyo-metro", "Métro", "Le métro de Lyon a ouvert à la fin des années…", ["1970", "1950", "1990", "2000"], 0, "La ligne A relie Perrache à Laurent Bonnevay.", "En 1978."],
    ["lyo-gerland", "Sud", "Le stade de Gerland a longtemps été celui de…", ["L’Olympique lyonnais", "L’OM", "Les Verts de Saint-Étienne seulement", "Le FCN"], 0, "Au sud, au bord du Rhône.", "L’OL y a joué des années."],
    ["lyo-confluences-musee", "Musée", "Le musée des Confluences ressemble à…", ["Un cristal posé sur l’eau", "Une cathédrale gothique", "Une traboule", "Un phare"], 0, "Là où les fleuves se mêlent.", "Un cristal, au sud."],
    ["lyo-vieux", "Vieux-Lyon", "Le Vieux-Lyon est surtout un quartier de la…", ["Renaissance", "Défense", "Reconstruction de 1950 seulement", "Gare"], 0, "Galeries, puits, escaliers à vis.", "De la Renaissance."],
    ["lyo-saone", "Quais", "Le Vieux-Lyon est au bord de…", ["La Saône", "Le Rhône uniquement", "La Loire", "L’Isère"], 0, "Fourvière est juste au-dessus.", "La Saône."],
    ["lyo-8dec", "Histoire", "La Fête des lumières rappelle un vœu fait pendant…", ["Une épidémie, au XIXe siècle", "La guerre de 14", "Les Jeux olympiques", "La Confluence"], 0, "Les habitants ont allumé des lumignons à leurs fenêtres.", "Un vœu après une menace sur la ville."],
  ],
  marseille: [
    ["mrs-bonne-mere", "Colline", "Le surnom de Notre-Dame de la Garde est…", ["La Bonne Mère", "La Major", "La Vieille Charité", "Le Panier"], 0, "La statue dorée se voit de la mer.", "La Bonne Mère."],
    ["mrs-forts", "Vieux-Port", "Les deux forts à l’entrée du Vieux-Port sont…", ["Saint-Jean et Saint-Nicolas", "Boyard et Carré", "If et Ratonneau seulement", "Joux et l’Écluse"], 0, "Un de chaque côté du goulet.", "Saint-Jean et Saint-Nicolas."],
    ["mrs-panier", "Panier", "Le plus vieux quartier de Marseille s’appelle…", ["Endoume", "Le Panier", "La Joliette", "Castellane"], 1, "Au nord du Vieux-Port.", "Le Panier."],
    ["mrs-mucem", "J4", "Le MuCEM a ouvert en…", ["2008", "2013", "2018", "2024"], 1, "À côté du fort Saint-Jean.", "En 2013."],
    ["mrs-if", "Îles", "Le château d’If est…", ["Sur une île, au large", "Sur la Canebière", "À Aix", "Dans le Panier"], 0, "On le voit par beau temps depuis la colline.", "Sur une île."],
    ["mrs-canebiere", "Centre", "La grande avenue qui part du Vieux-Port s’appelle…", ["La Canebière", "Le Prado", "La Corniche", "Le Vieux-Port lui-même"], 0, "Elle monte vers l’est.", "La Canebière."],
    ["mrs-corniche", "Sud", "La route au-dessus de la mer, au sud du port, s’appelle…", ["La Corniche", "La Canebière", "Le Jarret", "La Plaine"], 0, "Le Vallon des Auffes est en dessous.", "La Corniche."],
    ["mrs-auffes", "Corniche", "Le Vallon des Auffes est…", ["Un petit port", "Une gare", "Un stade", "Un marché couvert"], 0, "Des cabanons, un pont, des bateaux.", "Un petit port."],
    ["mrs-calanques", "Sud", "Les calanques, au sud de la ville, sont…", ["Des criques dans le calcaire", "Des dunes", "Des lacs", "Des canaux"], 0, "Sormiou, Morgiou, En-Vau.", "Des criques."],
    ["mrs-major", "Joliette", "La cathédrale aux dômes rayés s’appelle…", ["La Major", "Saint-Victor", "Les Réformés", "Longchamp"], 0, "Près du MuCEM, pas sur la colline.", "La Major."],
    ["mrs-victor", "Abbaye", "L’abbaye Saint-Victor est…", ["Au sud du Vieux-Port", "À Aix", "Sur l’île d’If", "À la Valentine"], 0, "Tours fortifiées, face aux bateaux.", "Au sud du port."],
    ["mrs-savon", "Savon", "Le savon de Marseille est traditionnellement cuit…", ["Dans un chaudron, à l’huile", "Au beurre", "Au lait seulement", "Sans huile"], 0, "Le cube vert est le plus connu.", "À l’huile, dans un chaudron."],
    ["mrs-bouillabaisse", "Cuisine", "La bouillabaisse est…", ["Une soupe de poissons", "Une tarte", "Un fromage", "Un pain"], 0, "On la sert avec de la rouille.", "Une soupe de poissons."],
    ["mrs-pastis", "Apéritif", "L’apéritif anisé emblématique s’appelle…", ["Le pastis", "Le cidre", "La chartreuse", "Le pineau"], 0, "On l’allonge d’eau, il blanchit.", "Le pastis."],
    ["mrs-om", "Football", "Le club de football de la ville s’appelle…", ["L’Olympique de Marseille", "L’OL", "Les Girondins", "Le RC Lens"], 0, "Le maillot est blanc et bleu.", "L’OM."],
    ["mrs-velodrome", "Stade", "Le stade de l’OM s’appelle…", ["Vélodrome", "Gerland", "Geoffroy-Guichard", "Chaban-Delmas"], 0, "Au sud, vers le Prado.", "Le Vélodrome."],
    ["mrs-radieuse", "Le Corbusier", "La Cité radieuse de Le Corbusier est à…", ["Marseille", "Nantes", "Lille", "Rouen"], 0, "Un immeuble-ville, boulevard Michelet.", "À Marseille."],
    ["mrs-massalia", "Origine", "Marseille a été fondée par des Grecs de…", ["Phocée", "Athènes seulement", "Sparte", "Rhodes"], 0, "Vers 600 avant notre ère. Le nom ancien est Massalia.", "Des Phocéens."],
    ["mrs-mistral", "Vent", "Le vent violent du nord, à Marseille, s’appelle…", ["Le mistral", "La tramontane", "Le sirocco", "Le foehn"], 0, "Il dégage le ciel.", "Le mistral."],
    ["mrs-1853", "Bonne Mère", "La basilique actuelle a été commencée en…", ["1214", "1853", "1914", "1968"], 1, "La première chapelle est bien plus ancienne.", "Les travaux actuels commencent en 1853."],
    ["mrs-statue", "Bonne Mère", "La statue dorée au sommet date surtout de…", ["1870", "1214", "2000", "1789"], 0, "Cuivre doré, Vierge à l’enfant.", "Vers 1870."],
    ["mrs-longchamp", "Palais", "Le palais Longchamp, avec ses cascades, est…", ["Un château d’eau devenu musées", "Une gare", "Un port", "Un stade"], 0, "Au bout du boulevard Longchamp.", "Un château d’eau, et des musées."],
    ["mrs-reformes", "Centre", "L’église aux deux flèches sur la Canebière s’appelle…", ["Les Réformés", "La Major", "Saint-Victor", "If"], 0, "On la voit en montant du port.", "Les Réformés."],
    ["mrs-joliette", "Docks", "La Joliette est un quartier de…", ["Docks et de port", "Calanques", "Collines intérieures", "Vignes"], 0, "Les Docks sont devenus des bureaux.", "Le port et les docks."],
    ["mrs-frioul", "Îles", "Les îles du Frioul sont…", ["En face de la ville", "Dans l’étang de Berre", "Sur le Rhône", "À Cassis seulement"], 0, "On y va en bateau depuis le Vieux-Port.", "Au large de Marseille."],
    ["mrs-estaque", "Nord", "L’Estaque est un quartier…", ["Du bord de mer, au nord-ouest", "Du Vieux-Port", "D’Aubagne", "De la Sainte-Baume"], 0, "Cézanne y a peint.", "Au nord-ouest, sur l’eau."],
    ["mrs-prado", "Sud", "Les plages du Prado sont…", ["Au sud de la ville", "Dans le Panier", "Sur la Canebière", "À Aix"], 0, "Elles ont été élargies avec les déblais du métro.", "Au sud."],
    ["mrs-petanque", "Jeu", "La pétanque se joue surtout…", ["Sur un terrain de terre, pieds tanqués", "Sur glace", "Dans une piscine", "À cheval"], 0, "Les boules métalliques, le cochonnet.", "Pieds tanqués, d’où le nom."],
    ["mrs-navette", "Bateau", "Le petit bateau qui traverse le Vieux-Port s’appelle…", ["Une navette", "Un tram", "Un funiculaire", "Un métro"], 0, "D’un quai à l’autre, en quelques minutes.", "Une navette."],
    ["mrs-marseillaise", "Hymne", "La Marseillaise a été écrite à…", ["Strasbourg", "Marseille", "Paris", "Lyon"], 0, "Des volontaires marseillais l’ont rendue célèbre en arrivant à Paris.", "Écrite à Strasbourg, portée par Marseille."],
  ],
  strasbourg: [
    ["sxb-colombage", "Petite France", "L’ossature de bois visible des maisons s’appelle…", ["Le colombage", "Le béton", "Le pilotis", "L’arcade"], 0, "On voit les poutres sur la façade.", "Le colombage."],
    ["sxb-fleche", "Cathédrale", "La flèche a été, très longtemps, la plus haute construction du monde. Environ combien de siècles ?", ["1", "2", "4", "8"], 2, "Du XVe siècle jusqu’au XIXe.", "Environ quatre siècles."],
    ["sxb-kammerzell", "Cathédrale", "La maison à colombages collée à la cathédrale s’appelle…", ["Pfister", "Kammerzell", "Des Têtes", "Gutenberg"], 1, "Elle est juste à côté du portail.", "La maison Kammerzell."],
    ["sxb-tanneurs", "Petite France", "La Petite France était le quartier des…", ["Tanneurs", "Canuts", "Marins de guerre", "Mineurs"], 0, "Les peaux séchaient sous les toits.", "Des tanneurs."],
    ["sxb-tanneurs-date", "Petite France", "La Maison des Tanneurs date de…", ["1572", "1872", "1920", "2004"], 0, "Les galeries ouvertes servaient au séchage.", "1572."],
    ["sxb-ponts", "Ponts couverts", "Les Ponts couverts ont encore leur toit ?", ["Non, depuis le XVIIIe siècle", "Oui, en tuiles neuves", "Oui, en verre", "Ils n’ont jamais existé"], 0, "Le nom est resté. Il y a quatre tours.", "Le toit a disparu."],
    ["sxb-vauban", "Barrage", "Le barrage juste à côté des Ponts couverts porte le nom de…", ["Vauban", "Eiffel", "Haussmann", "Baltard"], 0, "Il servait à noyer le sud de la ville en cas d’attaque.", "Vauban."],
    ["sxb-ill", "Eau", "La rivière qui se divise dans la Petite France s’appelle…", ["L’Ill", "Le Rhin", "La Bruche", "La Moselle"], 0, "Le Rhin est plus à l’est.", "L’Ill."],
    ["sxb-unesco", "Grande Île", "La Grande Île est à l’UNESCO depuis…", ["1988", "1998", "2008", "1972"], 0, "Tout le centre, entre les bras de l’Ill.", "1988."],
    ["sxb-neustadt", "Neustadt", "La Neustadt est le quartier construit…", ["Quand Strasbourg était allemande, fin XIXe", "Par Vauban seulement", "Dans les années 2000", "Au Moyen Âge"], 0, "L’université et le palais du Rhin en font partie.", "À l’époque allemande."],
    ["sxb-noel", "Marché", "Strasbourg est célèbre pour son marché de…", ["Noël", "Pâques seulement", "La soie", "La lavande"], 0, "Le Christkindelsmärik.", "Noël."],
    ["sxb-horloge", "Cathédrale", "Dans la cathédrale, la grande horloge animée est…", ["L’horloge astronomique", "Une gare", "Un carillon de pont", "Une clepsydre romaine"], 0, "Les personnages défilent à certaines heures.", "L’horloge astronomique."],
    ["sxb-gres", "Pierre", "La cathédrale est en grès…", ["Rose des Vosges", "Bleu de Normandie", "Noir de Lille", "Blanc de Paris"], 0, "La couleur change avec la lumière.", "Grès rose des Vosges."],
    ["sxb-parlement", "Europe", "Le Parlement européen siège notamment à…", ["Strasbourg", "Lyon", "Bordeaux", "Marseille"], 0, "Le bâtiment est au nord-est, quartier européen.", "À Strasbourg."],
    ["sxb-conseil", "Europe", "Le Conseil de l’Europe a son siège à…", ["Strasbourg", "Bruxelles uniquement", "Genève", "Luxembourg"], 0, "Ce n’est pas la même institution que l’Union européenne.", "À Strasbourg."],
    ["sxb-rohan", "Palais", "Le palais Rohan, à côté de la cathédrale, abrite…", ["Des musées", "La gare", "Le stade", "L’aéroport"], 0, "Arts décoratifs, beaux-arts, archéologie.", "Des musées."],
    ["sxb-kleber", "Centre", "La grande place du centre s’appelle…", ["Kléber", "Bellecour", "La Bourse", "Terreaux"], 0, "Au nord de la Petite France.", "La place Kléber."],
    ["sxb-kehl", "Rhin", "La ville allemande juste en face s’appelle…", ["Kehl", "Fribourg", "Karlsruhe", "Mayence"], 0, "Le tram y va.", "Kehl."],
    ["sxb-tram-kehl", "Tram", "On peut passer en Allemagne…", ["En tram", "Seulement en bateau à voile", "Seulement à pied l’hiver", "En métro aérien"], 0, "La ligne traverse le Rhin.", "En tram."],
    ["sxb-winstub", "Table", "Une winstub est…", ["Un bistrot alsacien", "Un pont", "Une cloche", "Une traboule"], 0, "On y mange chaud, souvent au vin.", "Un bistrot."],
    ["sxb-flammekueche", "Cuisine", "La tarte flambée s’appelle aussi…", ["Flammekueche", "Quiche lorraine", "Canelé", "Bouillabaisse"], 0, "Crème, oignons, lardons.", "La flammekueche."],
    ["sxb-marseillaise", "1792", "Rouget de Lisle a écrit La Marseillaise à…", ["Strasbourg", "Marseille", "Paris", "Lille"], 0, "Pour l’armée du Rhin. Marseille l’a ensuite popularisée.", "À Strasbourg."],
    ["sxb-gutenberg", "Imprimerie", "Gutenberg a travaillé à Strasbourg avant Mayence. La place à son nom est…", ["Place Gutenberg", "Place Kléber", "Place Broglie seulement", "Petite France"], 0, "Sa statue est devant une façade classique.", "Place Gutenberg."],
    ["sxb-orangerie", "Parc", "Le parc de l’Orangerie est…", ["Près des institutions européennes", "Dans la Petite France", "À Kehl", "Sur une colline des Vosges"], 0, "Un parc, un lac, un zoo.", "Près du quartier européen."],
    ["sxb-krutenau", "Quartier", "La Krutenau est un ancien quartier de…", ["Bateliers", "Mineurs", "Soie", "Vigne seulement"], 0, "À l’est de la Grande Île.", "De bateliers."],
    ["sxb-quatre-tours", "Ponts", "Les Ponts couverts comptent…", ["4 tours", "1 tour", "8 tours", "Aucune"], 0, "On les voit depuis le barrage Vauban.", "Quatre tours."],
    ["sxb-saint-thomas", "Église", "L’église Saint-Thomas est connue pour…", ["Le tombeau du maréchal de Saxe", "La flèche la plus haute du monde", "Un phare", "Un marché aux poissons"], 0, "Le monument est baroque, dans une église plus ancienne.", "Le tombeau de Maurice de Saxe."],
    ["sxb-petites-france-nom", "Nom", "« Petite France » vient notamment…", ["D’un hôpital pour les malades de la « française », la syphilis", "D’une copie de Paris", "Du Parlement", "De la Neustadt"], 0, "Le nom est plus sombre que les cartes postales.", "D’un hôpital, pas d’une miniature de Paris."],
    ["sxb-universite", "Neustadt", "Le palais universitaire et sa coupole sont dans…", ["La Neustadt", "La Petite France", "Kehl", "La Robertsau seulement"], 0, "On le voit au bout de l’avenue de la Liberté.", "Dans la Neustadt."],
    ["sxb-rhin", "Fleuve", "Le grand fleuve à l’est de Strasbourg, frontière, s’appelle…", ["Le Rhin", "L’Ill", "La Moselle", "Le Rhône"], 0, "Kehl est de l’autre côté.", "Le Rhin."],
  ],
};

for (const [city, rows] of Object.entries(bank)) {
  if (rows.length < 30) {
    console.error(city, rows.length);
    process.exit(1);
  }
  const ids = new Set(rows.map((row) => row[0]));
  if (ids.size !== rows.length) {
    console.error("duplicate", city);
    process.exit(1);
  }
}

const answers = {};
const seals = {};
const riddles = [];
for (const [cityId, rows] of Object.entries(bank)) {
  for (const [id, place, question, options, answer, hint, fact] of rows) {
    answers[id] = answer;
    seals[id] = createHash("sha256").update(`${id}:${answer}`).digest("hex");
    riddles.push({ id, cityId, place, question, options, hint, fact });
  }
}

const riddleFile = `export type CityRiddle = {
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

export const cityRiddles: CityRiddle[] = ${JSON.stringify(riddles, null, 2)};

export function riddlesFor(cityId: string) {
  return cityRiddles.filter((riddle) => riddle.cityId === cityId);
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
`;

writeFileSync("src/lib/edition/riddles.ts", riddleFile);
writeFileSync(
  "src/lib/edition/answers.server.ts",
  `export const extraAnswers: Record<string, number> = ${JSON.stringify(answers, null, 2)};\n`,
);
writeFileSync("/tmp/seals.json", JSON.stringify(seals));
console.log("riddles", riddles.length);
