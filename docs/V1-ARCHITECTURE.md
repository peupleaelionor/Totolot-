# Totolot V1 — architecture et premier prototype

Document de référence pour l’équipe. Il suit le prompt maître, sans réécrire ce qui est déjà en ligne.

## Décision de stack

On ne migre pas vers Next.js. Le site en production est déjà une PWA web sur TanStack Start, TypeScript, Tailwind, Zod, Leaflet et Vercel. Réécrire le socle retarderait le jouable sans rien apporter au joueur.

| Besoin du prompt | Choix V1 |
|---|---|
| Web app installable | TanStack Start, déjà servi sur Vercel |
| Carte | Leaflet + OpenStreetMap maintenant. MapLibre au sprint carte « proximité » |
| Validation | Zod + fonctions serveur. La bonne réponse ne part pas dans le navigateur |
| Données joueur du prototype | Cet appareil, puis Supabase (auth, PostgreSQL, storage) dès que le coffre doit suivre la personne |
| ORM | Drizzle est déjà dans le dépôt pour les lots |
| Animation | CSS. Pas de librairie tant que l’ouverture de coffre tient en une scène |
| Offline | Sprint 2. Le récit déjà gagné reste lisible hors ligne parce qu’il est sur l’appareil |

Hors V1 jouable, et assumé : guildes, défis, duo, saisons, énergie, audio, back-office, EN, Sentry, Umami. Les prévoir dans le modèle, ne pas les afficher.

## Ce que le prototype fait

Cinq aventures. Bordeaux en est une complète, les quatre autres sont volontairment courtes.

Bordeaux, dans l’ordre :

1. Observation. Quatre réponses. Le serveur dit seulement si c’est juste. Un fragment entre au journal.
2. Lieu. Moins de 450 m du monument aux Girondins. Sinon la distance s’affiche, et le coffre ne s’ouvre pas. Le fragment déjà gagné reste.
3. Trace. Une photo, réduite, visible dans le journal, jamais publiée.
4. Coffre. Titre : Observateur des Quinconces.

Paris, Lyon, Marseille, Strasbourg : énigme, puis coffre. Qualité plutôt que cinq parcours faux.

Le joueur peut quitter après le premier fragment. Le journal et le profil s’en souviennent sur cet appareil.

## Modèle

À garder quand Supabase arrivera. Les noms sont ceux des tables.

- `users` — compte, pseudo, titre actuel
- `adventures` — ville, région, rareté, difficulté, saison, dates
- `steps` — ordre, type (`observe`, `place`, `trace`, `chest`), contenu, rayon, média
- `step_answers` — réservé au serveur
- `progress` — utilisateur, aventure, étape en cours, terminée le
- `fragments` — texte, date, photo
- `collectibles` — coffre, rareté, titre décerné

Plus tard, sans casser ce noyau : `guilds`, `challenges`, `seasons`.

Le fichier qui fait foi aujourd’hui est `src/lib/edition/adventure.ts`. La persistance est `src/lib/edition/progress.ts`.

## Design

Le système visuel de l’édition reste celui en place : fond noir bleuté, or, serif pour le récit, sans-serif pour l’interface. Un écran, une action. Pas de recherche, pas de second menu, pas de jauge d’énergie tant qu’elle n’a pas de sens.

## Roadmap

Deux personnes. Les durées incluent le contenu, pas seulement le code.

| Sprint | Durée | Livrable |
|---|---|---|
| 0. Fondations | 1 semaine | Auth Supabase, profil, tables ci-dessus, admin minimal |
| 1. Cœur | 2 semaines | Cette aventure branchée au compte, carte « près de moi », photo stockée, ouverture de coffre |
| 2. Rétention | 2 semaines | Titres par ville, hors-ligne des aventures déjà ouvertes, jauge simple |
| 3. Social | 2 semaines | Un défi par lien, guilde à un seul objectif |
| 4. Lancement | 2 semaines | 15 à 20 aventures relues, Bordeaux et quatre villes, mesure du retour J+1 et J+7 |

Le prototype de l’étape 1 du sprint 1 est dans le site : ouvrir Bordeaux et jouer la première étape, même loin du monument.

## Robots, sans back-office lourd

Le maître des énigmes est sur `/maitre`. Il écrit trois variantes à partir du lieu, de la ville, de la bonne réponse et du détail vu. Il n’invente pas le monument. Les mauvaises réponses sont marquées comme à relire. Une validation humaine reste sur l’appareil.

Le chroniqueur écrit le journal à l’ouverture du coffre : première personne, entre 80 et 140 mots, à partir des fragments réellement gagnés. C’est ce texte que le journal affiche.

Hors ligne, une fois l’application ouverte, la bonne réponse se vérifie par un sceau dans l’appareil. En ligne, le serveur reste la référence. Le cache du service worker ne s’enregistre qu’en production, pour ne pas gêner le développement.

On ne passe pas à Next.js. Le socle déjà en ligne fait le même travail, et une réécriture n’ajoute pas une aventure.

## Passeport et duel

La France reste le seul pays jouable. Le passeport (`/passeport`) range le reste par continent, pays, ville : Europe de l’Ouest, Afrique (Maroc, Sénégal, Côte d’Ivoire, Afrique du Sud, Égypte), Amériques (Québec d’abord). Aucune énigme n’est inventée pour ces villes. Gorée est marquée mémoire : ce n’est pas un jeu. Un tampon apparaît quand un coffre du pays est ouvert. Le cadre du passeport et du duel se lit en français, anglais, espagnol et portugais. Les phrases de lieu restent en français tant qu’elles n’ont pas été relues.

Le duel (`/duel`) est asynchrone, sur une énigme déjà écrite. Les deux joueurs reçoivent le fragment, juste ou non. Si les deux ont juste, c’est une égalité. On ne départage pas à la vitesse. Le code vit dans la table `duels`.

L’or est `#C9A227`. Le rouge sombre ne sert qu’au tampon, au pin déjà découvert, et au bord du bouton.


