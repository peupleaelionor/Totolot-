-- Totolot domain. Cities, questions, prizes and wins live here.
-- A new city or country is a row, not a code change.
-- The client never receives the correct choice.

create table if not exists countries (
  code text primary key,
  name text not null
);

create table if not exists cities (
  id text primary key,
  country_code text not null references countries (code),
  name text not null,
  lat double precision not null,
  lng double precision not null,
  timezone text not null default 'Europe/Paris',
  priority integer not null default 3,
  active boolean not null default false,
  radius_default_m integer not null default 80
);

create table if not exists places (
  id text primary key,
  city_id text not null references cities (id),
  name text not null,
  lat double precision not null,
  lng double precision not null,
  radius_m integer not null default 80,
  active boolean not null default true
);

create table if not exists partners (
  id text primary key,
  city_id text not null references cities (id),
  name text not null,
  address text not null default '',
  active boolean not null default true
);

create table if not exists prizes (
  id text primary key,
  partner_id text not null references partners (id),
  city_id text not null references cities (id),
  place_id text references places (id),
  title text not null,
  kind text not null check (kind in ('bon', 'produit', 'experience')),
  stock integer not null check (stock >= 0),
  value_cents integer not null check (value_cents >= 0),
  conditions text not null default '',
  active boolean not null default true
);

create table if not exists themes (
  id text primary key,
  name text not null
);

create table if not exists questions (
  id text primary key,
  stable_key text not null,
  locale text not null default 'fr',
  city_id text references cities (id),
  theme_id text not null references themes (id),
  difficulty text not null check (difficulty in ('facile', 'moyen', 'difficile')),
  prompt text not null,
  explanation text not null,
  active boolean not null default true,
  unique (stable_key, locale)
);

create table if not exists question_choices (
  id text primary key,
  question_id text not null references questions (id) on delete cascade,
  label text not null,
  is_correct boolean not null default false,
  position integer not null
);

create unique index if not exists question_one_correct
  on question_choices (question_id)
  where is_correct;

create table if not exists users (
  id text primary key,
  handle text not null,
  locale text not null default 'fr',
  created_at timestamptz not null default now()
);

create table if not exists question_seen (
  user_id text not null references users (id),
  question_id text not null references questions (id),
  seen_at timestamptz not null default now(),
  primary key (user_id, question_id)
);

create table if not exists rounds (
  id text primary key,
  user_id text not null references users (id),
  place_id text not null references places (id),
  won boolean not null,
  created_at timestamptz not null default now()
);

create table if not exists round_answers (
  round_id text not null references rounds (id) on delete cascade,
  question_id text not null references questions (id),
  choice_id text not null references question_choices (id),
  correct boolean not null
);

create table if not exists redemptions (
  code text primary key,
  user_id text not null references users (id),
  prize_id text not null references prizes (id),
  place_id text not null references places (id),
  status text not null default 'issued' check (status in ('issued', 'redeemed', 'expired', 'void')),
  issued_at timestamptz not null default now(),
  redeemed_at timestamptz,
  partner_id text references partners (id)
);

create table if not exists streaks (
  user_id text primary key references users (id),
  count integer not null default 0,
  last_day date
);

create table if not exists scores (
  user_id text not null references users (id),
  city_id text not null references cities (id),
  points integer not null default 0,
  primary key (user_id, city_id)
);

create table if not exists badges (
  id text primary key,
  city_id text references cities (id),
  code text not null,
  name text not null,
  rule text not null
);

create table if not exists user_badges (
  user_id text not null references users (id),
  badge_id text not null references badges (id),
  earned_at timestamptz not null default now(),
  primary key (user_id, badge_id)
);

create index if not exists places_city_idx on places (city_id);
create index if not exists questions_city_idx on questions (city_id, difficulty) where active;
create index if not exists prizes_place_idx on prizes (place_id) where active and stock > 0;
create index if not exists scores_city_idx on scores (city_id, points desc);

insert into countries (code, name) values
  ('FR', 'France'),
  ('BE', 'Belgique'),
  ('LU', 'Luxembourg'),
  ('CH', 'Suisse'),
  ('DE', 'Allemagne'),
  ('ES', 'Espagne'),
  ('IT', 'Italie'),
  ('PT', 'Portugal'),
  ('MA', 'Maroc'),
  ('SN', 'Sénégal'),
  ('CI', 'Côte d''Ivoire'),
  ('TN', 'Tunisie')
on conflict (code) do nothing;

insert into cities (id, country_code, name, lat, lng, timezone, priority, active) values
  ('bordeaux', 'FR', 'Bordeaux', 44.8378, -0.5792, 'Europe/Paris', 1, true),
  ('arcachon', 'FR', 'Arcachon', 44.6588, -1.1686, 'Europe/Paris', 1, false),
  ('libourne', 'FR', 'Libourne', 44.9167, -0.2436, 'Europe/Paris', 1, false),
  ('la-rochelle', 'FR', 'La Rochelle', 46.1603, -1.1511, 'Europe/Paris', 1, false),
  ('toulouse', 'FR', 'Toulouse', 43.6045, 1.4440, 'Europe/Paris', 2, false),
  ('bayonne', 'FR', 'Bayonne', 43.4929, -1.4748, 'Europe/Paris', 2, false),
  ('biarritz', 'FR', 'Biarritz', 43.4832, -1.5586, 'Europe/Paris', 2, false),
  ('nantes', 'FR', 'Nantes', 47.2184, -1.5536, 'Europe/Paris', 2, false),
  ('lyon', 'FR', 'Lyon', 45.7640, 4.8357, 'Europe/Paris', 2, false),
  ('lille', 'FR', 'Lille', 50.6292, 3.0573, 'Europe/Paris', 2, false),
  ('marseille', 'FR', 'Marseille', 43.2965, 5.3698, 'Europe/Paris', 3, false),
  ('nice', 'FR', 'Nice', 43.7102, 7.2620, 'Europe/Paris', 3, false),
  ('montpellier', 'FR', 'Montpellier', 43.6108, 3.8767, 'Europe/Paris', 3, false),
  ('strasbourg', 'FR', 'Strasbourg', 48.5734, 7.7521, 'Europe/Paris', 3, false),
  ('rennes', 'FR', 'Rennes', 48.1173, -1.6778, 'Europe/Paris', 3, false),
  ('tours', 'FR', 'Tours', 47.3941, 0.6848, 'Europe/Paris', 3, false),
  ('angers', 'FR', 'Angers', 47.4784, -0.5632, 'Europe/Paris', 3, false),
  ('dijon', 'FR', 'Dijon', 47.3220, 5.0415, 'Europe/Paris', 3, false),
  ('paris', 'FR', 'Paris', 48.8566, 2.3522, 'Europe/Paris', 3, false),
  ('bruxelles', 'BE', 'Bruxelles', 50.8503, 4.3517, 'Europe/Brussels', 3, false),
  ('liege', 'BE', 'Liège', 50.6326, 5.5797, 'Europe/Brussels', 3, false),
  ('luxembourg', 'LU', 'Luxembourg', 49.6116, 6.1319, 'Europe/Luxembourg', 3, false),
  ('geneve', 'CH', 'Genève', 46.2044, 6.1432, 'Europe/Zurich', 3, false),
  ('lausanne', 'CH', 'Lausanne', 46.5197, 6.6323, 'Europe/Zurich', 3, false)
on conflict (id) do nothing;

insert into places (id, city_id, name, lat, lng, radius_m) values
  ('miroir', 'bordeaux', 'Miroir d''eau', 44.8412, -0.5698, 120),
  ('capucins', 'bordeaux', 'Marché des Capucins', 44.8301, -0.5667, 80),
  ('peyberland', 'bordeaux', 'Place Pey-Berland', 44.8376, -0.5781, 100),
  ('cloche', 'bordeaux', 'Grosse Cloche', 44.8356, -0.5712, 60),
  ('jardin', 'bordeaux', 'Jardin public', 44.8482, -0.5786, 120),
  ('chartrons', 'bordeaux', 'Quai des Chartrons', 44.8534, -0.5688, 100),
  ('merignac', 'bordeaux', 'Centre de Mérignac', 44.8378, -0.6437, 100),
  ('pessac', 'bordeaux', 'Centre de Pessac', 44.8067, -0.6308, 100)
on conflict (id) do nothing;

insert into themes (id, name) values
  ('lieu', 'Lieu'),
  ('histoire', 'Histoire'),
  ('eau', 'Eau'),
  ('table', 'Table'),
  ('culture', 'Culture')
on conflict (id) do nothing;

insert into badges (id, city_id, code, name, rule) values
  ('tenace', null, 'tenace', 'Tenace', 'Série de 7 jours'),
  ('juste', null, 'juste', 'Juste', 'Dix manches gagnées')
on conflict (id) do nothing;

insert into badges (id, city_id, code, name, rule)
select 'explorateur-' || id, id, 'explorateur', 'Explorateur de ' || name, 'Premier lot dans cette ville'
from cities
on conflict (id) do nothing;

insert into questions (id, stable_key, locale, city_id, theme_id, difficulty, prompt, explanation) values
  ('bx-bourse', 'bx-bourse', 'fr', 'bordeaux', 'lieu', 'facile', 'Le miroir d''eau fait face à quel bâtiment ?', 'La place de la Bourse ferme le miroir d''eau.'),
  ('bx-cloche', 'bx-cloche', 'fr', 'bordeaux', 'histoire', 'moyen', 'La Grosse Cloche était, à l''origine, quoi ?', 'C''est l''ancienne porte Saint-Éloi, dans le mur de la ville.'),
  ('bx-pont', 'bx-pont', 'fr', 'bordeaux', 'histoire', 'difficile', 'En quelle année le pont de pierre a-t-il été inauguré ?', 'Inauguré le 1er mai 1822. Premier pont fixe de Bordeaux.'),
  ('bx-capucins', 'bx-capucins', 'fr', 'bordeaux', 'table', 'facile', 'Le marché des Capucins est surtout connu comme quoi ?', 'C''est le grand marché couvert de Bordeaux.'),
  ('bx-garonne', 'bx-garonne', 'fr', 'bordeaux', 'eau', 'facile', 'Après Bordeaux, la Garonne rejoint quel océan ?', 'Elle gagne l''estuaire de la Gironde, puis l''Atlantique.'),
  ('bx-merignac', 'bx-merignac', 'fr', 'bordeaux', 'lieu', 'facile', 'L''aéroport de Bordeaux est sur quelle commune ?', 'L''aéroport est à Mérignac, dans la métropole.'),
  ('ar-bassin', 'ar-bassin', 'fr', 'arcachon', 'eau', 'moyen', 'Arcachon est construite au bord de quoi ?', 'Le bassin d''Arcachon s''ouvre sur l''Atlantique.'),
  ('ar-cabanes', 'ar-cabanes', 'fr', 'arcachon', 'lieu', 'difficile', 'À quoi servaient d''abord les cabanes tchanquées ?', 'Ce sont les huttes des gardiens de parcs à huîtres.'),
  ('li-fleuves', 'li-fleuves', 'fr', 'libourne', 'eau', 'moyen', 'Libourne est au confluent de l''Isle et de quelle rivière ?', 'L''Isle rejoint la Dordogne à Libourne.'),
  ('li-voisine', 'li-voisine', 'fr', 'libourne', 'culture', 'moyen', 'Quelle cité médiévale est tout près de Libourne ?', 'Saint-Émilion est à une dizaine de kilomètres.'),
  ('lr-tours', 'lr-tours', 'fr', 'la-rochelle', 'lieu', 'facile', 'Qu''est-ce qui garde l''entrée du Vieux-Port de La Rochelle ?', 'La tour Saint-Nicolas et la tour de la Chaîne ferment le port.'),
  ('to-rose', 'to-rose', 'fr', 'toulouse', 'culture', 'facile', 'Pourquoi surnomme-t-on Toulouse la ville rose ?', 'La brique de ses façades donne cette couleur.'),
  ('ly-fleuves', 'ly-fleuves', 'fr', 'lyon', 'eau', 'moyen', 'Lyon est au confluent du Rhône et de quelle rivière ?', 'Le Rhône et la Saône se rejoignent à la pointe de la Presqu''île.'),
  ('ll-place', 'll-place', 'fr', 'lille', 'lieu', 'moyen', 'Quel est le nom officiel de la Grand-Place de Lille ?', 'Elle s''appelle place du Général-de-Gaulle.'),
  ('st-ill', 'st-ill', 'fr', 'strasbourg', 'eau', 'moyen', 'La cathédrale de Strasbourg s''élève au bord de quelle rivière ?', 'L''Ill entoure la Grande Île. Le Rhin passe plus à l''est.')
on conflict (id) do nothing;

insert into question_choices (id, question_id, label, is_correct, position) values
  ('bx-bourse-a', 'bx-bourse', 'La Bourse', true, 1),
  ('bx-bourse-b', 'bx-bourse', 'La gare Saint-Jean', false, 2),
  ('bx-bourse-c', 'bx-bourse', 'Le Grand Théâtre', false, 3),
  ('bx-bourse-d', 'bx-bourse', 'La Cité du Vin', false, 4),
  ('bx-cloche-a', 'bx-cloche', 'Une porte de la ville', true, 1),
  ('bx-cloche-b', 'bx-cloche', 'Une gare', false, 2),
  ('bx-cloche-c', 'bx-cloche', 'Un phare', false, 3),
  ('bx-cloche-d', 'bx-cloche', 'Un pont', false, 4),
  ('bx-pont-a', 'bx-pont', '1822', true, 1),
  ('bx-pont-b', 'bx-pont', '1789', false, 2),
  ('bx-pont-c', 'bx-pont', '1852', false, 3),
  ('bx-pont-d', 'bx-pont', '1900', false, 4),
  ('bx-capucins-a', 'bx-capucins', 'Un marché couvert', true, 1),
  ('bx-capucins-b', 'bx-capucins', 'Un stade', false, 2),
  ('bx-capucins-c', 'bx-capucins', 'Une université', false, 3),
  ('bx-capucins-d', 'bx-capucins', 'Une gare', false, 4),
  ('bx-garonne-a', 'bx-garonne', 'L''Atlantique', true, 1),
  ('bx-garonne-b', 'bx-garonne', 'La Méditerranée', false, 2),
  ('bx-garonne-c', 'bx-garonne', 'La Manche', false, 3),
  ('bx-garonne-d', 'bx-garonne', 'La mer du Nord', false, 4),
  ('bx-merignac-a', 'bx-merignac', 'Mérignac', true, 1),
  ('bx-merignac-b', 'bx-merignac', 'Pessac', false, 2),
  ('bx-merignac-c', 'bx-merignac', 'Arcachon', false, 3),
  ('bx-merignac-d', 'bx-merignac', 'Libourne', false, 4),
  ('ar-bassin-a', 'ar-bassin', 'Un bassin', true, 1),
  ('ar-bassin-b', 'ar-bassin', 'Un lac de montagne', false, 2),
  ('ar-bassin-c', 'ar-bassin', 'La Loire', false, 3),
  ('ar-bassin-d', 'ar-bassin', 'Le Rhône', false, 4),
  ('ar-cabanes-a', 'ar-cabanes', 'Veiller un parc à huîtres', true, 1),
  ('ar-cabanes-b', 'ar-cabanes', 'Stocker le vin', false, 2),
  ('ar-cabanes-c', 'ar-cabanes', 'Guider les trains', false, 3),
  ('ar-cabanes-d', 'ar-cabanes', 'Abriter un phare', false, 4),
  ('li-fleuves-a', 'li-fleuves', 'La Dordogne', true, 1),
  ('li-fleuves-b', 'li-fleuves', 'La Seine', false, 2),
  ('li-fleuves-c', 'li-fleuves', 'Le Rhin', false, 3),
  ('li-fleuves-d', 'li-fleuves', 'L''Adour', false, 4),
  ('li-voisine-a', 'li-voisine', 'Saint-Émilion', true, 1),
  ('li-voisine-b', 'li-voisine', 'Carcassonne', false, 2),
  ('li-voisine-c', 'li-voisine', 'Sarlat', false, 3),
  ('li-voisine-d', 'li-voisine', 'Honfleur', false, 4),
  ('lr-tours-a', 'lr-tours', 'Des tours', true, 1),
  ('lr-tours-b', 'lr-tours', 'Des dunes', false, 2),
  ('lr-tours-c', 'lr-tours', 'Des remontées', false, 3),
  ('lr-tours-d', 'lr-tours', 'Des écluses', false, 4),
  ('to-rose-a', 'to-rose', 'Pour la brique de ses façades', true, 1),
  ('to-rose-b', 'to-rose', 'Pour son vin rosé', false, 2),
  ('to-rose-c', 'to-rose', 'Pour ses toits en cuivre', false, 3),
  ('to-rose-d', 'to-rose', 'Pour un granit rose', false, 4),
  ('ly-fleuves-a', 'ly-fleuves', 'La Saône', true, 1),
  ('ly-fleuves-b', 'ly-fleuves', 'La Loire', false, 2),
  ('ly-fleuves-c', 'ly-fleuves', 'L''Isère', false, 3),
  ('ly-fleuves-d', 'ly-fleuves', 'La Garonne', false, 4),
  ('ll-place-a', 'll-place', 'Place du Général-de-Gaulle', true, 1),
  ('ll-place-b', 'll-place', 'Place Bellecour', false, 2),
  ('ll-place-c', 'll-place', 'Place Vendôme', false, 3),
  ('ll-place-d', 'll-place', 'Place du Capitole', false, 4),
  ('st-ill-a', 'st-ill', 'L''Ill', true, 1),
  ('st-ill-b', 'st-ill', 'La Loire', false, 2),
  ('st-ill-c', 'st-ill', 'La Seine', false, 3),
  ('st-ill-d', 'st-ill', 'Le Rhône', false, 4)
on conflict (id) do nothing;
