import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";

/** [id, place, question, options, answer, hint, fact] */
const bank = {
  lormont: [
    ["lormont-prince", "Château", "Le château au-dessus de la Garonne est surnommé le château du…", ["Prince Noir", "Roi Soleil", "Grand Théâtre", "Miroir d’eau"], 0, "Un prince anglais du XIVe siècle.", "Édouard de Woodstock, le Prince Noir."],
    ["lormont-1060", "Origine", "Un premier château est bâti ici vers…", ["1060", "1453", "1789", "2010"], 0, "Guillaume VIII, duc d’Aquitaine.", "Vers 1060."],
    ["lormont-alienor", "XIIe siècle", "Quelle duchesse d’Aquitaine y aurait séjourné ?", ["Aliénor", "Joséphine", "Catherine de Médicis", "Anne d’Autriche"], 0, "Elle épouse Louis VII, puis Henri II.", "Aliénor d’Aquitaine."],
    ["lormont-1453", "1453", "En 1453, dans ce château, on négocie…", ["La fin de la guerre de Cent Ans", "Le tramway", "La Cité du Vin", "Le pont de Cubzac"], 0, "La Guyenne redevient française.", "La fin de la guerre de Cent Ans."],
    ["lormont-roche", "1626", "La reconstruction de 1626 est menée par l’architecte…", ["Henri Roche", "Gustave Eiffel", "Haussmann", "Le Corbusier"], 0, "Pour les archevêques de Bordeaux.", "Henri Roche."],
    ["lormont-1789", "Révolution", "En 1789, le château devient…", ["Propriété nationale", "Une gare", "Un stade", "Un phare"], 0, "Il ne reste pas aux archevêques.", "Bien national."],
    ["lormont-cours", "Aujourd’hui", "Aujourd’hui, le château abrite notamment…", ["Le Cours Florent", "L’aéroport", "Le CAPC", "La mairie de Paris"], 0, "Une école de théâtre, et un restaurant dans le parc.", "Le Cours Florent."],
    ["lormont-fleuve", "Vue", "Depuis le château, le fleuve en bas est…", ["La Garonne", "La Seine", "Le Rhône", "Le Rhin"], 0, "Bordeaux est en face, rive gauche.", "La Garonne."],
    ["lormont-rive", "Rive", "Lormont, par rapport au centre de Bordeaux, est…", ["Sur la rive droite", "Dans le Médoc", "À Arcachon", "Sur l’île de Patiras"], 0, "On y va par le pont.", "Rive droite."],
    ["lormont-archevques", "Autre nom", "Le château est aussi appelé château des…", ["Archevêques", "Canuts", "Tanneurs", "Marins de la Joliette"], 0, "Ils l’ont possédé après la guerre de Cent Ans.", "Les archevêques de Bordeaux."],
  ],
  cenon: [
    ["cenon-rocher", "Parc Palmer", "La grande salle de concert s’appelle…", ["Le Rocher de Palmer", "Le Krakatoa", "La Rock School", "Le Grand Théâtre"], 0, "Dans le parc, face à Bordeaux.", "Le Rocher de Palmer."],
    ["cenon-tschumi", "Architecte", "Le Rocher de Palmer a été dessiné par…", ["Bernard Tschumi", "Gustave Eiffel", "Victor Louis", "Paul Abadie"], 0, "Un architecte franco-suisse.", "Bernard Tschumi."],
    ["cenon-2010", "Ouverture", "Le Rocher a été inauguré en…", ["2010", "1988", "1965", "1889"], 0, "Le chantier a commencé en 2008.", "En 2010."],
    ["cenon-vignes", "Parc", "Le parc Palmer réunit d’anciens…", ["Domaines viticoles", "Ports de pêche", "Forts de Vauban", "Gares"], 0, "Palmer, Tranchère, Lestrille.", "D’anciens domaines de vigne."],
    ["cenon-tours", "Quartier", "Les tours d’immeubles de Palmer ont été démolies en…", ["1988", "1453", "2010", "1060"], 0, "Avant la salle de spectacle.", "En 1988."],
    ["cenon-utopia", "Cinéma", "Le cinéma installé dans l’ancien château s’appelle…", ["Utopia", "UGC des Quinconces", "Gaumont", "Pathé"], 0, "Cinéma d’art et d’essai.", "L’Utopia."],
    ["cenon-rive", "Rive", "Cenon est…", ["Sur la rive droite", "Dans le Médoc", "À Andernos", "Sur la dune du Pilat"], 0, "Collé à Lormont et à Floirac.", "Rive droite."],
    ["cenon-places", "Salle", "La grande salle du Rocher compte environ…", ["1 200 places", "200 places", "12 000 places", "40 places"], 0, "Il y a aussi une salle plus petite.", "Environ 1 200 places."],
    ["cenon-balcon", "Vue", "Le parc regarde…", ["La Garonne et Bordeaux", "La Méditerranée", "Les Pyrénées", "Le Rhin"], 0, "Un balcon sur la rive gauche.", "Bordeaux, de l’autre côté de l’eau."],
    ["cenon-festival", "Avant la salle", "Le festival qui a préparé le projet s’appelait festival des…", ["Hauts de Garonne", "Chartrons", "Canuts", "Calanques"], 0, "Des musiques qu’on n’entendait pas partout en ville.", "Les Hauts de Garonne."],
  ],
  bassens: [
    ["bassens-pierre", "Vieux bourg", "L’église du vieux bourg s’appelle…", ["Saint-Pierre", "Notre-Dame de la Garde", "Saint-André", "Sacré-Cœur"], 0, "En haut du plateau.", "Saint-Pierre."],
    ["bassens-1925", "Protection", "L’ancien clocher est inscrit Monument historique depuis…", ["1925", "2011", "1060", "2010"], 0, "La tour est plus vieille que le porche.", "Depuis 1925."],
    ["bassens-abadie", "Clocher neuf", "Le clocher-porche du XIXe siècle est de…", ["Paul Abadie", "Gustave Eiffel", "Bernard Tschumi", "Victor Louis"], 0, "Le même architecte que le Sacré-Cœur de Paris.", "Paul Abadie."],
    ["bassens-port", "Aujourd’hui", "Bassens est surtout connu pour…", ["Son port", "Ses calanques", "Sa station de ski", "Son funiculaire"], 0, "En bas, le long de la Garonne.", "Le port."],
    ["bassens-viiie", "Sous l’église", "Le site de l’église est occupé au moins depuis le…", ["VIIIe siècle", "XXe siècle", "Année 2010", "Second Empire seulement"], 0, "Des sépultures très anciennes.", "Le VIIIe siècle."],
    ["bassens-ou", "Place", "Bassens est…", ["Au nord de Bordeaux, rive droite", "Dans le Médoc", "À Arcachon", "À Langon"], 0, "Après Lormont, avant Ambès.", "Rive droite, au nord."],
    ["bassens-beauval", "Château", "Le château de Beauval date surtout des…", ["XVIIIe et XIXe siècles", "Années 1960", "Temps romains seuls", "Années 2010"], 0, "Sur le plateau.", "XVIIIe et XIXe siècles."],
    ["bassens-manon", "Maison", "Le château d’Antichan a été habité par…", ["Manon Cormier", "Aliénor", "Le Prince Noir", "Vauban"], 0, "Avocate, féministe, résistante.", "Manon Cormier."],
    ["bassens-plateau", "Site", "L’église Saint-Pierre est…", ["En haut du coteau", "Sur un quai du port", "Dans une calanque", "Sur la dune"], 0, "Les vieilles routes y arrivent.", "Sur le plateau."],
    ["bassens-garonne", "Fleuve", "En bas de Bassens coule…", ["La Garonne", "La Seine", "Le Rhône", "L’Ill"], 0, "Le port est sur ce fleuve.", "La Garonne."],
  ],
  ambares: [
    ["ambares-templiers", "Lagrave", "La chapelle médiévale de Lagrave est liée aux…", ["Templiers", "Canuts", "Marins de la Joliette", "Frères Lumière"], 0, "Rue de la Vierge.", "Les Templiers."],
    ["ambares-grave", "Nom", "« Lagrave » vient d’un sol…", ["Dur et caillouteux", "De lave", "De neige", "De sable des Landes"], 0, "Les rives de la Dordogne.", "La grave, un sol de cailloux."],
    ["ambares-1818", "Commune", "Lagrave est rattachée à Ambarès en…", ["1818", "1453", "1060", "2010"], 0, "Les deux noms n’en font plus qu’un.", "En 1818."],
    ["ambares-deux", "Entre deux eaux", "Ambarès-et-Lagrave est entre…", ["La Garonne et la Dordogne", "La Seine et la Marne", "Le Rhône et la Saône", "L’Ill et le Rhin"], 0, "Au nord de Bordeaux.", "Entre les deux fleuves."],
    ["ambares-montferrand", "Moyen Âge", "Le territoire dépendait de la baronnie de…", ["Montferrand", "Paris", "Blaye seule", "Médoc"], 0, "Le château de Montferrand regardait la Garonne.", "Montferrand."],
    ["ambares-jacques", "Chemin", "La tradition place la chapelle sur un chemin de…", ["Saint-Jacques", "La soie", "La lavande", "Le sel de Guérande"], 0, "Vers Compostelle.", "Saint-Jacques."],
    ["ambares-1759", "Séisme", "La chapelle est abîmée par un tremblement de terre en…", ["1759", "1889", "1944", "2008"], 0, "Elle est désacralisée plus tard, en 1784.", "En 1759."],
    ["ambares-hospitaliers", "Après le Temple", "Après les Templiers, la chapelle passe aux…", ["Hospitaliers", "Canuts", "Tanneurs", "Marins phocéens"], 0, "Elle devient Notre-Dame de La Grave.", "Les Hospitaliers."],
    ["ambares-xiie", "Nef", "La nef encore visible date probablement du…", ["XIIe siècle", "XXIe siècle", "Second Empire seulement", "Année 2010"], 0, "Le reste a beaucoup bougé.", "Le XIIe siècle."],
    ["ambares-vie", "Paroisse", "Une paroisse Saint-Pierre-en-Barès est citée dès le…", ["VIe siècle", "XXe siècle", "Année 1789 seulement", "Année 2003"], 0, "Bien avant la mairie actuelle.", "Le VIe siècle."],
  ],
  ambes: [
    ["ambes-bec", "Confluent", "La Dordogne rejoint la Garonne au bec d’…", ["Ambès", "Arcachon", "Royan", "Pauillac"], 0, "Ce n’est pas Ambarès, la commune d’à côté.", "Ambès."],
    ["ambes-gironde", "Après", "Après ce bec, le fleuve s’appelle…", ["La Gironde", "La Garonne", "L’Adour", "La Charente"], 0, "Jusqu’à l’océan.", "La Gironde."],
    ["ambes-dordogne", "Village", "Le village d’Ambès est au bord de…", ["La Dordogne", "La Seine", "Le lac de Cazaux", "L’océan"], 0, "Les prés et les marais sont autour.", "La Dordogne."],
    ["ambes-1770", "Naissance", "Le village groupé se forme vraiment vers…", ["1770", "1060", "2013", "1889"], 0, "Avec la paroisse Notre-Dame.", "Vers 1770."],
    ["ambes-notre-dame", "Église", "L’église du village est dédiée à…", ["Notre-Dame", "La Bonne Mère", "Saint-André de Bordeaux", "Sacré-Cœur"], 0, "Une chapelle devenue église paroissiale.", "Notre-Dame."],
    ["ambes-marais", "Paysage", "Autour du bourg, on voit surtout…", ["Des marais", "La dune du Pilat", "Des calanques", "Des gratte-ciel"], 0, "Des prairies sur d’anciens marais.", "Des marais."],
    ["ambes-raffinerie", "XXe siècle", "Ambès a accueilli une…", ["Raffinerie", "Station de ski", "Criée de thon", "Mine de charbon"], 0, "Avec une cité pour les salariés.", "Une raffinerie."],
    ["ambes-edf", "Énergie", "Il y a aussi eu une centrale…", ["Thermique", "De ski", "De marée au Mont-Saint-Michel", "Solaire du Sahara"], 0, "EDF, au XXe siècle.", "Une centrale thermique."],
    ["ambes-peyrats", "Embarcadères", "Les anciens pontons sur la Dordogne s’appelaient des…", ["Peyrats", "Traboules", "Calanques", "Métros"], 0, "On montait dans le bateau depuis la berge.", "Des peyrats."],
    ["ambes-deux-noms", "Ne pas confondre", "Ambarès et Ambès sont…", ["Deux communes", "Le même village", "Un quartier de Paris", "Sur la rive gauche"], 0, "L’une est entre les fleuves, l’autre est le bec.", "Deux communes différentes."],
  ],
  blaye: [
    ["blaye-vauban", "Citadelle", "La citadelle de Blaye a été conçue par…", ["Vauban", "Eiffel", "Le Corbusier", "Haussmann"], 0, "Sous Louis XIV.", "Vauban."],
    ["blaye-dates", "Chantier", "Elle est construite surtout entre…", ["1685 et 1689", "1889 et 1900", "2010 et 2012", "1060 et 1070"], 0, "Quatre ans, à la fin du XVIIe siècle.", "1685-1689."],
    ["blaye-unesco", "UNESCO", "Le verrou de l’estuaire est classé depuis…", ["2008", "1988", "1999", "2016"], 0, "Avec d’autres forts de Vauban.", "2008."],
    ["blaye-medoc", "Le verrou", "Avec Blaye et le fort Pâté, le troisième fort est…", ["Le fort Médoc", "Le château d’If", "Le fort Boyard", "Fourvière"], 0, "Sur l’autre rive.", "Le fort Médoc."],
    ["blaye-bordeaux", "But", "Ces forts devaient protéger…", ["Bordeaux", "Paris", "Lyon", "Marseille"], 0, "Empêcher les bateaux de remonter.", "Bordeaux."],
    ["blaye-largeur", "Estuaire", "La Gironde, ici, est large d’environ…", ["3 km", "300 m", "30 km", "300 km"], 0, "Trop large pour les canons d’un seul bord.", "Environ 3 kilomètres."],
    ["blaye-rudel", "Dans les murs", "Dans la citadelle, il reste le château des…", ["Rudel", "Papes", "Doges", "Canuts"], 0, "Une forteresse médiévale, plus vieille que Vauban.", "Les Rudel."],
    ["blaye-rive", "Rive", "Blaye est…", ["Rive droite de la Gironde", "Dans le Médoc", "À Arcachon", "Sur l’île d’Oléron"], 0, "Le fort Médoc est en face.", "Rive droite."],
    ["blaye-louis", "Roi", "Le roi qui commande les travaux est…", ["Louis XIV", "Napoléon", "François Ier", "Charlemagne"], 0, "Le Roi-Soleil.", "Louis XIV."],
    ["blaye-pate", "Îlot", "Le fort Pâté est…", ["Au milieu de l’estuaire", "Place des Quinconces", "À Mérignac", "Dans le Panier"], 0, "Un îlot entre les deux rives.", "Au milieu de la Gironde."],
  ],
  bourg: [
    ["bourg-dordogne", "Fleuve", "Bourg regarde surtout…", ["La Dordogne", "La Seine", "Le Rhône", "L’Ill"], 0, "Juste avant le bec d’Ambès.", "La Dordogne."],
    ["bourg-balcon", "Surnom", "On l’appelle le balcon de…", ["L’estuaire", "La Méditerranée", "Paris", "La montagne"], 0, "La vue porte loin sur l’eau.", "L’estuaire."],
    ["bourg-vin", "Verre", "L’appellation d’ici s’appelle…", ["Côtes de Bourg", "Champagne", "Chablis", "Muscadet"], 0, "Des coteaux au-dessus de l’eau.", "Les Côtes de Bourg."],
    ["bourg-route", "Route", "Entre Bordeaux et Blaye, on passe par…", ["Bourg", "Bayonne", "Limoges", "Nantes"], 0, "La route de l’estuaire.", "Bourg."],
    ["bourg-citadelle", "Haut", "Le bourg haut a…", ["Une citadelle", "Un aéroport international", "Une station de ski", "Un funiculaire de Fourvière"], 0, "Au-dessus des quais.", "Une citadelle."],
    ["bourg-grottes", "Falaise", "Dans la roche, on a creusé…", ["Des maisons", "Un métro", "Une raffinerie", "Un stade"], 0, "Des habitations troglodytes.", "Des maisons dans la falaise."],
    ["bourg-anglais", "Cent Ans", "Comme le reste de la Guyenne, Bourg a longtemps été…", ["Anglais", "Suédois", "Ottoman", "Russe"], 0, "Jusqu’au XVe siècle.", "Anglais."],
    ["bourg-ambes", "En aval", "En descendant l’eau, on arrive au bec d’…", ["Ambès", "Andernos", "Hendaye", "Collioure"], 0, "Là où les deux fleuves n’en font plus qu’un.", "Ambès."],
    ["bourg-calcaire", "Roche", "L’éperon de Bourg est en…", ["Calcaire", "Granit rose", "Brique toulousaine", "Basalte"], 0, "D’où les caves et les maisons creusées.", "Calcaire."],
    ["bourg-rive", "Côté", "Bourg est sur la rive…", ["Droite", "Gauche, dans le Médoc", "D’Arcachon", "De la Seine"], 0, "Même côté que Blaye et Lormont.", "Rive droite."],
  ],
  cubzac: [
    ["cubzac-eiffel", "Pont", "Le grand pont métallique sur la Dordogne est de…", ["Gustave Eiffel", "Vauban", "Victor Louis", "Le Corbusier"], 0, "Le même nom que la tour de Paris.", "Gustave Eiffel."],
    ["cubzac-fleuve", "Eau", "Ce pont enjambe…", ["La Dordogne", "La Seine", "Le Rhin", "La Loire"], 0, "Pas encore la Garonne.", "La Dordogne."],
    ["cubzac-nom", "Nom", "La commune s’appelle Saint-André-de-…", ["Cubzac", "Blaye", "Ré", "Médoc"], 0, "« Les Ponts » est juste à côté.", "Cubzac."],
    ["cubzac-siecle", "Époque", "Le pont routier métallique date du…", ["XIXe siècle", "XIe siècle", "XXIe siècle", "Ier siècle"], 0, "1883.", "Le XIXe siècle."],
    ["cubzac-nord", "Direction", "Il ouvre la route vers…", ["Le nord et la Saintonge", "L’Espagne par Hendaye", "L’Italie", "Le Pays basque"], 0, "Vers Blaye, Saintes, Rochefort.", "Le nord."],
    ["cubzac-libourne", "Voisine", "La ville plus grande, à l’est, est…", ["Libourne", "Bayonne", "Pau", "Tarbes"], 0, "Au confluent de l’Isle et de la Dordogne.", "Libourne."],
    ["cubzac-a10", "Autoroute", "L’autoroute du coin est…", ["L’A10", "L’A7", "L’A1", "L’A8"], 0, "Paris-Bordeaux.", "L’A10."],
    ["cubzac-plusieurs", "Trois", "À Cubzac, on croise la Dordogne en…", ["Route, fer et autoroute", "Téléphérique seulement", "Bac à voile", "Métro"], 0, "Trois ouvrages, trois époques.", "Route, train et autoroute."],
    ["cubzac-ou", "Place", "Saint-André-de-Cubzac est…", ["Au nord de Bordeaux", "Au sud, vers Langon", "À Arcachon", "Dans le haut Médoc"], 0, "Après Ambarès, avant le Blayais.", "Au nord."],
    ["cubzac-vallée", "Paysage", "Autour du pont, c’est…", ["La vallée et les coteaux", "La haute montagne", "La calanque", "La dune"], 0, "L’eau large, les peupliers, les vignes.", "Une vallée."],
  ],
  creon: [
    ["creon-bastide", "Type", "Créon est…", ["Une bastide", "Un port de mer", "Une station de ski", "Une île"], 0, "Une ville neuve du Moyen Âge.", "Une bastide."],
    ["creon-arcades", "Place", "La place est entourée d’…", ["Arcades", "Gratte-ciel", "Dunes", "Remparts de 20 m"], 0, "On tourne sous les couverts.", "Des arcades."],
    ["creon-entre", "Pays", "Créon est dans…", ["L’Entre-deux-Mers", "Le Médoc", "Le Pays basque", "L’Armagnac"], 0, "À l’est de Bordeaux.", "L’Entre-deux-Mers."],
    ["creon-marche", "Pourquoi", "Une bastide était d’abord faite pour…", ["Le marché", "La pêche au thon", "La mine", "Le ski"], 0, "La place servait à ça.", "Le marché."],
    ["creon-est", "Direction", "Créon est à l’est de…", ["Bordeaux", "Biarritz", "Lille", "Strasbourg"], 0, "Une demi-heure, pas plus.", "Bordeaux."],
    ["creon-vin", "Autour", "Les vignes du coin sont celles de…", ["L’Entre-deux-Mers", "La Champagne", "L’Alsace", "Le Jura"], 0, "Entre les deux fleuves.", "L’Entre-deux-Mers."],
    ["creon-forme", "Plan", "La place d’une bastide est souvent…", ["Carrée ou rectangulaire", "En étoile comme La Défense", "Ronde comme un cirque", "Sans forme"], 0, "Un damier de rues autour.", "Carrée."],
    ["creon-deux-mers", "Le nom du pays", "« Entre-deux-Mers » veut dire entre…", ["Garonne et Dordogne", "Seine et Marne", "Rhône et Saône", "Deux océans"], 0, "« Mers » au sens ancien de fleuves.", "La Garonne et la Dordogne."],
    ["creon-taille", "Taille", "Créon est…", ["Un bourg", "La plus grande ville de France", "Un quartier de Lyon", "Une île de la Gironde"], 0, "On en fait le tour à pied.", "Un bourg."],
    ["creon-voisins", "Autour", "Tout près, il y a d’autres bastides, comme…", ["Sauveterre-de-Guyenne", "Honfleur", "Èze", "Yvoire"], 0, "Même idée : une place, des arcades, un marché.", "Sauveterre-de-Guyenne."],
  ],
  castillon: [
    ["castillon-1453", "Date", "La bataille de Castillon a lieu en…", ["1453", "1789", "1870", "1914"], 0, "Le dernier grand choc de la guerre de Cent Ans.", "1453."],
    ["castillon-fin", "Ce que ça termine", "Cette bataille finit…", ["La guerre de Cent Ans en Guyenne", "La Révolution", "La guerre de 14", "Le Second Empire"], 0, "Bordeaux redevient française.", "La guerre de Cent Ans, ici."],
    ["castillon-fleuve", "Fleuve", "Castillon est sur…", ["La Dordogne", "La Seine", "Le Rhône", "Le Rhin"], 0, "En amont de Libourne.", "La Dordogne."],
    ["castillon-nom", "Le nom", "« La Bataille », dans le nom de la commune, rappelle…", ["1453", "Un match de rugby", "Un pont d’Eiffel", "Une fête foraine"], 0, "Ce n’est pas une image.", "La bataille de 1453."],
    ["castillon-francais", "Après", "Après 1453, Bordeaux redevient…", ["Française", "Anglaise pour toujours", "Espagnole", "Portugaise"], 0, "La Guyenne change de roi.", "Française."],
    ["castillon-est", "Route", "Depuis Bordeaux, Castillon est vers…", ["L’est", "L’océan", "L’Espagne", "La Bretagne"], 0, "La vallée de la Dordogne.", "L’est."],
    ["castillon-canon", "Arme", "Castillon est célèbre parce que…", ["L’artillerie y décide la bataille", "Le métro y est né", "L’aviation y commence", "Le tram y est inventé"], 0, "Les canons de Jean Bureau.", "Les canons."],
    ["castillon-talbot", "Chef", "Le chef anglais tué ici s’appelle John…", ["Talbot", "Nelson", "Wellington", "Churchill"], 0, "Comte de Shrewsbury.", "John Talbot."],
    ["castillon-vignes", "Aujourd’hui", "Le paysage autour est surtout…", ["La vigne", "La dune", "Le port de conteneurs", "La haute montagne"], 0, "Des coteaux de part et d’autre de l’eau.", "La vigne."],
    ["castillon-libourne", "Voisine", "En redescendant la Dordogne, la ville d’avant est…", ["Libourne", "Marseille", "Lyon", "Lille"], 0, "Libourne, puis Bordeaux.", "Libourne."],
  ],
  "saint-emilion": [
    ["emilion-unesco", "UNESCO", "Saint-Émilion est classé depuis…", ["1999", "1889", "1453", "2016"], 0, "La juridiction, pas seulement une bouteille.", "1999."],
    ["emilion-roc", "Église", "L’église majeure est…", ["Creusée dans le roc", "En verre", "Un gratte-ciel", "Un phare"], 0, "Une seule pierre, évidée.", "Creusée dans le calcaire."],
    ["emilion-vin", "Réputation", "Le village est célèbre d’abord pour…", ["Son vin", "Son port de pêche", "Sa plage", "Son ski"], 0, "Les noms de châteaux sont sur les bouteilles du monde entier.", "Le vin."],
    ["emilion-jurade", "Fête", "La confrérie du vin s’appelle la…", ["Jurade", "Guilde des tanneurs", "Compagnie du Pont Neuf", "Commanderie du Rhin"], 0, "Robe rouge, au sommet de la Tour du Roy.", "La Jurade."],
    ["emilion-viiie", "Ermite", "L’ermite Émilion serait arrivé au…", ["VIIIe siècle", "XXe siècle", "Année 2010", "Année 1889"], 0, "Le village porte son nom.", "Au VIIIe siècle."],
    ["emilion-tour", "Tour", "La tour qui domine les toits s’appelle la tour du…", ["Roy", "Prince Noir", "Eiffel", "Pey-Berland"], 0, "On voit les toits et les vignes.", "La tour du Roy."],
    ["emilion-pierre", "Pierre", "Les maisons sont en…", ["Calcaire blond", "Brique rose", "Granit breton", "Colombages alsaciens"], 0, "La même pierre que l’église monolithe.", "Calcaire."],
    ["emilion-est", "Place", "Saint-Émilion est…", ["À l’est de Bordeaux", "Dans le Médoc", "Dans les Landes", "Au Pays basque"], 0, "Pas au bord de la Garonne.", "À l’est."],
    ["emilion-libourne", "Voisine", "La ville d’à côté, plus grande, est…", ["Libourne", "Marseille", "Lyon", "Lille"], 0, "Un quart d’heure.", "Libourne."],
    ["emilion-place", "Cœur", "La place du village s’ouvre devant…", ["L’église monolithe", "La tour Eiffel", "Le MuCEM", "Le Rocher de Palmer"], 0, "On descend vers le porche creusé.", "L’église monolithe."],
  ],
};

const names = {
  lormont: ["Lormont", "Le château du Prince Noir", 44.8792, -0.5215],
  cenon: ["Cenon", "Le Rocher de Palmer", 44.8628, -0.5242],
  bassens: ["Bassens", "L’église du plateau", 44.9035, -0.5165],
  ambares: ["Ambarès-et-Lagrave", "La chapelle des Templiers", 44.929, -0.486],
  ambes: ["Ambès", "Le bec des deux fleuves", 45.011, -0.532],
  blaye: ["Blaye", "La citadelle de Vauban", 45.1286, -0.6618],
  bourg: ["Bourg", "Le balcon de l’estuaire", 45.0395, -0.5565],
  cubzac: ["Saint-André-de-Cubzac", "Le pont d’Eiffel", 44.993, -0.447],
  creon: ["Créon", "La bastide aux arcades", 44.774, -0.348],
  castillon: ["Castillon-la-Bataille", "La fin de la guerre de Cent Ans", 44.852, -0.043],
  "saint-emilion": ["Saint-Émilion", "L’église dans le roc", 44.8944, -0.1556],
};

for (const [city, rows] of Object.entries(bank)) {
  if (rows.length < 10) {
    console.error(city, rows.length);
    process.exit(1);
  }
}

const riddles = [];
const answers = {};
const seals = {};
for (const [cityId, rows] of Object.entries(bank)) {
  answers[cityId] = 0;
  seals[cityId] = createHash("sha256").update(`${cityId}:0`).digest("hex");
  for (const [id, place, question, options, answer, hint, fact] of rows) {
    answers[id] = answer;
    seals[id] = createHash("sha256").update(`${id}:${answer}`).digest("hex");
    riddles.push({ id, cityId, place, question, options, hint, fact });
  }
}

writeFileSync(
  "src/lib/edition/around.ts",
  `import type { CityRiddle } from "@/lib/edition/riddles";

export const aroundRiddles: CityRiddle[] = ${JSON.stringify(riddles, null, 2)};
`,
);
writeFileSync(
  "src/lib/edition/around-answers.ts",
  `export const aroundAnswers: Record<string, number> = ${JSON.stringify(answers, null, 2)};\n`,
);
writeFileSync("/tmp/around-seals.json", JSON.stringify(seals));
writeFileSync(
  "/tmp/around-catalog.json",
  JSON.stringify(
    Object.entries(names).map(([id, [city, title, latitude, longitude]]) => ({
      id,
      city,
      title,
      region: "Autour de Bordeaux",
      rarity: "Rare",
      question: bank[id][0][2],
      options: bank[id][0][3],
      latitude,
      longitude,
      place: bank[id][0][1],
      hint: bank[id][0][5],
      story: bank[id][0][6],
    })),
    null,
    2,
  ),
);
console.log("around", riddles.length);
