create table if not exists posts (
  id serial primary key,
  token text not null,
  handle text not null,
  kind text not null,
  score integer not null,
  total integer not null,
  theme text not null,
  gain boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists posts_created_idx on posts (created_at desc);
