# Totolot — dossier technique

Ce dossier fait foi. Le front (Lovable ou un autre) affiche. Il ne décide pas.

## Lettre au développeur

Objet : Construction de Totolot — architecture, vision et exigences

Bonjour,

Totolot marie trois choses, et rien d’autre :

1. Le quiz. Des questions justes, locales, une seule bonne réponse.
2. Le déplacement. Un point sur la carte, un rayon, la ville réelle.
3. Le lot. Un vrai produit, un bon ou une expérience, uniquement si la manche est gagnée.

Le joueur marche. Il ouvre un point. Il répond à une ou deux questions. S’il a tout juste, et seulement alors, un code unique sort. Le partenaire le valide. Personne ne gagne depuis son canapé.

Exigences :

- La France est dans la base dès le premier jour. Un pays de plus est un enregistrement, pas une modification du code.
- La bonne réponse ne quitte jamais le serveur.
- Le stock est tenu. Le code est à usage unique. Le mauvais partenaire ne peut pas le valider.
- Bordeaux est ouverte. Les autres villes sont prêtes et éteintes.
- Série, points, badges et classement local sont calculés au moment du gain, pas inventés par l’écran.

Le schéma et les fonctions sont dans `migrations/0005_domain.sql` et `migrations/0006_rules.sql`. Ils ont été exécutés : trop loin, manche gagnée, mauvaise réponse, mauvais partenaire, code déjà utilisé, ville activée, question refusée si deux réponses sont marquées justes.

Merci pour la rigueur.

## 1. Règle unique

Une manche est gagnée seulement si les trois conditions sont vraies en même temps :

1. La ville est active, le point est actif, le joueur est dans le rayon.
2. Chaque réponse envoyée est la bonne. Une seule faute et il n’y a pas de lot.
3. Un lot actif a encore du stock, et ce joueur n’a pas déjà pris un lot à ce point aujourd’hui.

Sinon le serveur répond sans code. Les raisons possibles : `too_far`, `city`, `wrong`, `already`, `no_stock`.

Le téléphone envoie sa position. Un trucage du GPS reste possible. Le rayon écarte le jeu à distance. Il ne remplace pas un contrôle sur place au moment du retrait.

## 2. Architecture

```text
Téléphone
  → serveur (seul à connaître la bonne réponse)
    → Postgres
      totolot_draw
      totolot_submit
      totolot_redeem
      totolot_add_question
      totolot_add_prize
      totolot_activate_city
```

Le front ne contient pas de corrigé. Il appelle `totolot_draw`, affiche les libellés, renvoie les identifiants choisis à `totolot_submit`.

Quatre fonctions d’écriture (`redeem`, `add_question`, `add_prize`, `activate_city`) ne sont pas accordées au rôle public. Seule la connexion du serveur les appelle.

## 3. Tables

| Table | Rôle |
|---|---|
| `countries` | Pays. `FR` d’abord, puis `BE`, `LU`, `CH`, et déjà `MA`, `SN`, `CI`, `TN`. |
| `cities` | Ville, centre, fuseau, priorité, `active`. |
| `places` | Point. Latitude, longitude, `radius_m`. |
| `partners` | Commerçant d’une ville. |
| `prizes` | Lot. Stock, valeur en centimes, conditions, point ou ville. |
| `themes` | `lieu`, `histoire`, `eau`, `table`, `culture`. |
| `questions` | Énoncé, difficulté, explication, ville, langue. |
| `question_choices` | 3 ou 4 réponses. Une seule `is_correct`. |
| `users` | Joueur. L’identifiant pourra être celui de Supabase. |
| `question_seen` | Dernière fois qu’une question a été servie à ce joueur. |
| `rounds` / `round_answers` | La manche et le détail, justes ou faux. |
| `redemptions` | Le code. `issued`, `redeemed`, `expired`, `void`. |
| `streaks` | Série, en date locale de la ville. |
| `scores` | Points par joueur et par ville. |
| `badges` / `user_badges` | Explorateur de la ville, Tenace (7 jours), Juste (10 manches). |

Une question peut exister en plusieurs langues : même `stable_key`, `locale` différente.

## 4. Questions

Format d’une question :

| Champ | Règle |
|---|---|
| `prompt` | Une phrase. Une seule réponse défendable. |
| `choices` | 3 ou 4. Une seule `correct: true`. |
| `explanation` | Une phrase. Le fait, pas un cours. |
| `difficulty` | `facile`, `moyen` ou `difficile`. |
| `theme_id` | Un des cinq thèmes. |
| `city_id` | La ville. Vide seulement pour une question nationale, plus tard. |

Difficulté :

- Facile : un lieu que l’on voit en arrivant.
- Moyen : un fait local qu’un visiteur peut apprendre.
- Difficile : une précision vérifiable, jamais une devinette.

Tirage, fonction `totolot_draw(user, place, lat, lng, 1 ou 2)` :

1. Ville éteinte ou joueur hors rayon : refus, aucune question.
2. On écarte les questions vues depuis moins de 30 jours.
3. Si la réserve est trop courte, les plus anciennes reviennent.
4. On en sert 1 ou 2. Les réponses partent mélangées, sans le booléen juste.
5. La question est marquée vue au moment où elle est servie. Recharger la page ne la redonne pas.

Le corrigé de départ est déjà en base : 15 questions, 4 réponses, Bordeaux en tête, puis Arcachon, Libourne, La Rochelle, Toulouse, Lyon, Lille, Strasbourg.

Exemples :

- Facile, Bordeaux. « Le miroir d’eau fait face à quel bâtiment ? » La Bourse. La place de la Bourse ferme le miroir d’eau.
- Moyen, Bordeaux. « La Grosse Cloche était, à l’origine, quoi ? » Une porte de la ville. L’ancienne porte Saint-Éloi.
- Difficile, Bordeaux. « En quelle année le pont de pierre a-t-il été inauguré ? » 1822. Le 1er mai 1822.
- Difficile, Arcachon. « À quoi servaient d’abord les cabanes tchanquées ? » Veiller un parc à huîtres.

Pour en ajouter une :

```sql
select totolot_add_question(
  'ar-gironde', 'arcachon', 'lieu', 'facile',
  'Arcachon est dans quel département ?',
  'La Gironde.',
  '[{"label":"La Gironde","correct":true},{"label":"Le Var","correct":false},{"label":"Le Finistère","correct":false}]'
);
```

Deux bonnes réponses : la fonction refuse (`one_answer`).

Règles de rédaction :

- Deux réponses également acceptables : on jette la question.
- Pas de date dont on n’est pas sûr.
- La mauvaise réponse est plausible.
- L’explication tient en une phrase.
- On vérifie la commune. La dune du Pilat borde le bassin. Elle n’est pas dans Arcachon.

## 5. Lots

Un lot a un partenaire, une ville, parfois un point, un type (`bon`, `produit`, `experience`), un stock, une valeur en centimes et des conditions.

`totolot_submit` choisit d’abord un lot du point, sinon un lot de la ville. Il baisse le stock dans la même opération que la création du code. Le code fait 8 signes, sans O, 0, I ni 1.

`totolot_redeem(code, partner)` ne passe que si le code est `issued` et que le partenaire est celui du lot. Un autre comptoir reçoit `partner`. Un second passage reçoit `used`.

S’il n’y a plus de stock, la manche compte quand même : les points et la série tombent, mais aucun code ne sort (`no_stock`). On ne promet pas un lot qu’on n’a plus.

Le fichier `docs/seed.exemple.sql` montre un café au miroir d’eau. Le partenaire s’appelle `EXEMPLE — Comptoir du miroir`. On ne le charge pas en production tant qu’un commerçant n’a pas signé.

Ajouter un lot :

```sql
select totolot_add_prize(
  'cafe-capucins', 'partenaire-reel', 'bordeaux', 'capucins',
  'Une viennoiserie', 'produit', 30, 180,
  'Une par personne. Le jour même. Montrer le code.'
);
```

## 6. Carte

Huit points sont ouverts à Bordeaux : Miroir d’eau (120 m), Capucins (80 m), Pey-Berland (100 m), Grosse Cloche (60 m), Jardin public (120 m), Chartrons (100 m), Mérignac (100 m), Pessac (100 m).

La distance est calculée sur le serveur (`totolot_distance_m`). Le rayon du point gagne sur celui de la ville.

Activer une ville :

```sql
select totolot_activate_city('arcachon', true);
```

Sans point, sans question et sans lot, une ville active ne donne encore rien. On l’allume quand les trois sont là.

## 7. Rétention

Au moment d’une manche gagnée, dans le fuseau de la ville :

- Même jour : la série ne bouge pas.
- La veille : elle avance d’un jour.
- Un trou : elle revient à 1.
- 7 jours : badge Tenace.
- 10 manches gagnées : badge Juste.
- Premier lot de la ville : badge Explorateur de cette ville.
- +10 points sur le classement de la ville.

Classement :

```sql
select handle, points
from scores
join users on users.id = scores.user_id
where city_id = 'bordeaux'
order by points desc, handle
limit 20;
```

## 8. Ouvrir une ville, puis un pays

Aucune de ces étapes ne demande un déploiement.

1. Le pays existe déjà, ou bien : `insert into countries (code, name) values ('MA', 'Maroc');`
2. `insert into cities ... active = false`.
3. Les points, avec un rayon.
4. Au moins 12 questions, les trois difficultés, via `totolot_add_question`.
5. Le partenaire réel, puis ses lots.
6. `totolot_activate_city`.

Même geste pour la Belgique, le Luxembourg, la Suisse, puis le Maroc ou le Sénégal. Les pays sont déjà des lignes. Les villes non.

Priorité déjà posée : Bordeaux ouverte. Arcachon, Libourne et La Rochelle prêtes. Ensuite Toulouse, Bayonne, Biarritz, Nantes, Lyon, Lille. Le reste de la France, Bruxelles, Liège, Luxembourg, Genève et Lausanne sont dans la table, éteints.

## 9. Ce que le front appelle

| Moment | Appel | Ce qu’il reçoit |
|---|---|---|
| Le joueur est sur le point | `totolot_draw` | Énoncés et libellés. Jamais `is_correct`. |
| Il valide | `totolot_submit` | `won`, et le code seulement s’il y a un lot. |
| Le comptoir | `totolot_redeem` | `redeemed`, `used` ou `partner`. |
| L’équipe | `totolot_add_question`, `totolot_add_prize`, `totolot_activate_city` | `ok` ou la raison du refus. |

Après une bonne réponse, l’écran peut montrer `explanation`. On ne l’envoie qu’une fois la manche jugée.

## 10. Prototype actuel

L’application déjà en ligne joue Bordeaux depuis `src/lib/app/world.ts`, avec un code à 6 signes dans la table `claims`. C’est le prototype.

La cible est ce dossier. Le front suivant branche `totolot_draw` et `totolot_submit`, et retire le corrigé du téléphone.

| Prototype | Cible |
|---|---|
| `world.ts` | `cities`, `places`, `questions` |
| `claims` | `redemptions` |
| `city_scores` | `scores` |
| série dans le téléphone | `streaks` |
| jeton local | `users.id` |

## 11. Outils ouverts

Le schéma est du Postgres ordinaire. Il tient sur Supabase, sur Neon, ou sur le Postgres déjà branché ici.

| Besoin | Outil | Pourquoi |
|---|---|---|
| Base, comptes, fichiers | [Supabase](https://github.com/supabase/supabase) | Postgres, auth, temps réel. Les fonctions de ce dossier deviennent des RPC. |
| Alternative à héberger soi-même | [Appwrite](https://github.com/appwrite/appwrite) | Même rôle, serveur à soi. |
| Carte | [MapLibre](https://github.com/maplibre/maplibre-gl-js) | Carte libre, monde entier. |
| Carte légère | [Leaflet](https://github.com/Leaflet/Leaflet) | Déjà utilisé par le prototype. |
| Questions mondiales, en appoint | [Open Trivia DB](https://opentdb.com/) | Réserve générale. Les questions de ville restent écrites ici. On n’importe pas une question fausse. |
| QR | [qrcode](https://github.com/soldair/node-qrcode) | Déjà dans le prototype. Le QR porte le code, pas le lot. |
| Notifications | [Novu](https://github.com/novuhq/novu) | Quand un vrai besoin d’alerte existe. Pas avant. |
| Back-office | [Refine](https://github.com/refinedev/refine) | Écrans sur les tables, une fois Supabase en place. |
| Téléphone, si application native | [Flutter](https://github.com/flutter/flutter) | Un seul code, la géolocalisation du téléphone. |

Priorité : Postgres (Supabase ou celui déjà en place), Leaflet ou MapLibre, et les fonctions de ce dossier. Pas d’autre brique tant que ces appels ne sont pas branchés.
