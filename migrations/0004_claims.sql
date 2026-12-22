create table if not exists claims (
  code text primary key,
  voter text not null,
  place_id text not null,
  city text not null,
  prize text not null,
  status text not null default 'ready',
  created_at timestamptz not null default now(),
  unique (voter, place_id)
);

create table if not exists city_scores (
  voter text not null,
  city text not null,
  handle text not null,
  points integer not null default 0,
  primary key (voter, city)
);
