create table if not exists town_asks (
  slug text primary key,
  asks integer not null default 0
);

create table if not exists town_votes (
  slug text not null,
  token text not null,
  primary key (slug, token)
);
