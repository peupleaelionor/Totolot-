-- Exemple de lot. Ne pas charger en production tant que le commerçant n'a pas signé.
-- Le nom est volontairement marqué EXEMPLE.

insert into partners (id, city_id, name, address) values
  ('exemple-miroir', 'bordeaux', 'EXEMPLE — Comptoir du miroir', 'Place de la Bourse, Bordeaux')
on conflict (id) do nothing;

select totolot_add_prize(
  'exemple-cafe-miroir',
  'exemple-miroir',
  'bordeaux',
  'miroir',
  'Un café',
  'produit',
  40,
  250,
  'Un par personne. Retrait le jour même. Montrer le code au comptoir.'
);
