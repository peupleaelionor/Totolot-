create table if not exists duels (
  code text primary key,
  treasure_id text not null,
  host_correct boolean not null,
  guest_correct boolean,
  created_at timestamptz not null default now()
);
