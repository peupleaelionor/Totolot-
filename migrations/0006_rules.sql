-- Game rules. The front calls these functions. It never grades a question itself.

create or replace function totolot_distance_m(lat1 double precision, lng1 double precision, lat2 double precision, lng2 double precision)
returns double precision
language sql
immutable
as $$
  select 6371000 * 2 * asin(sqrt(
    power(sin(radians(lat2 - lat1) / 2), 2)
    + cos(radians(lat1)) * cos(radians(lat2)) * power(sin(radians(lng2 - lng1) / 2), 2)
  ));
$$;

create or replace function totolot_code()
returns text
language plpgsql
as $$
declare
  alphabet text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  out text := '';
  i integer;
begin
  for i in 1..8 loop
    out := out || substr(alphabet, 1 + floor(random() * length(alphabet))::integer, 1);
  end loop;
  return out;
end;
$$;

create or replace function totolot_ensure_user(p_user text, p_handle text)
returns void
language plpgsql
as $$
begin
  insert into users (id, handle)
  values (p_user, left(coalesce(nullif(trim(p_handle), ''), 'Joueur'), 16))
  on conflict (id) do update set handle = excluded.handle;
end;
$$;

create or replace function totolot_draw(p_user text, p_place text, p_lat double precision, p_lng double precision, p_count integer default 1)
returns jsonb
language plpgsql
as $$
declare
  place places%rowtype;
  city cities%rowtype;
  picked jsonb;
  qid text;
begin
  if p_count not in (1, 2) then
    return jsonb_build_object('ok', false, 'reason', 'count');
  end if;
  select * into place from places where id = p_place and active;
  if not found then
    return jsonb_build_object('ok', false, 'reason', 'place');
  end if;
  select * into city from cities where id = place.city_id and active;
  if not found then
    return jsonb_build_object('ok', false, 'reason', 'city');
  end if;
  if totolot_distance_m(p_lat, p_lng, place.lat, place.lng) > place.radius_m then
    return jsonb_build_object('ok', false, 'reason', 'too_far');
  end if;
  perform totolot_ensure_user(p_user, 'Joueur');

  with pool as (
    select q.id, q.prompt, q.difficulty, q.theme_id,
      coalesce(s.seen_at, '-infinity'::timestamptz) as seen_at
    from questions q
    left join question_seen s on s.question_id = q.id and s.user_id = p_user
    where q.city_id = city.id and q.active and q.locale = 'fr'
      and (s.seen_at is null or s.seen_at < now() - interval '30 days')
  ),
  fallback as (
    select q.id, q.prompt, q.difficulty, q.theme_id, s.seen_at
    from questions q
    join question_seen s on s.question_id = q.id and s.user_id = p_user
    where q.city_id = city.id and q.active and q.locale = 'fr'
  ),
  source as (
    select * from pool
    union all
    select * from fallback
    where (select count(*) from pool) < p_count
  ),
  chosen as (
    select distinct on (id) id, prompt, difficulty, theme_id, seen_at
    from source
    order by id, seen_at
  )
  select coalesce(jsonb_agg(jsonb_build_object(
    'id', c.id,
    'prompt', c.prompt,
    'difficulty', c.difficulty,
    'choices', (
      select jsonb_agg(jsonb_build_object('id', ch.id, 'label', ch.label) order by random())
      from question_choices ch
      where ch.question_id = c.id
    )
  )), '[]'::jsonb)
  into picked
  from (
    select * from chosen order by seen_at, random() limit p_count
  ) c;

  for qid in select value->>'id' from jsonb_array_elements(picked)
  loop
    insert into question_seen (user_id, question_id)
    values (p_user, qid)
    on conflict (user_id, question_id) do update set seen_at = now();
  end loop;

  return jsonb_build_object('ok', true, 'place_id', place.id, 'questions', picked);
end;
$$;

create or replace function totolot_submit(
  p_user text,
  p_place text,
  p_lat double precision,
  p_lng double precision,
  p_answers jsonb,
  p_handle text default 'Joueur'
)
returns jsonb
language plpgsql
as $$
declare
  place places%rowtype;
  city cities%rowtype;
  today date;
  item record;
  correct boolean;
  all_correct boolean := true;
  answer_count integer := 0;
  round_id text := gen_random_uuid()::text;
  prize prizes%rowtype;
  ticket text;
  wins integer;
  streak_count integer;
begin
  select * into place from places where id = p_place and active;
  if not found then
    return jsonb_build_object('ok', false, 'reason', 'place');
  end if;
  select * into city from cities where id = place.city_id and active;
  if not found then
    return jsonb_build_object('ok', false, 'reason', 'city');
  end if;
  if totolot_distance_m(p_lat, p_lng, place.lat, place.lng) > place.radius_m then
    return jsonb_build_object('ok', false, 'reason', 'too_far');
  end if;
  if jsonb_typeof(p_answers) <> 'array' or jsonb_array_length(p_answers) not in (1, 2) then
    return jsonb_build_object('ok', false, 'reason', 'answers');
  end if;
  perform totolot_ensure_user(p_user, p_handle);

  insert into rounds (id, user_id, place_id, won) values (round_id, p_user, place.id, false);

  for item in
    select * from jsonb_to_recordset(p_answers) as x(question_id text, choice_id text)
  loop
    answer_count := answer_count + 1;
    select ch.is_correct into correct
    from question_choices ch
    join questions q on q.id = ch.question_id
    where ch.id = item.choice_id and ch.question_id = item.question_id and q.city_id = city.id;
    if correct is null then
      return jsonb_build_object('ok', false, 'reason', 'choice');
    end if;
    insert into round_answers (round_id, question_id, choice_id, correct)
    values (round_id, item.question_id, item.choice_id, correct);
    if not correct then
      all_correct := false;
    end if;
  end loop;

  if not all_correct then
    return jsonb_build_object('ok', true, 'won', false, 'reason', 'wrong');
  end if;

  update rounds set won = true where id = round_id;
  today := (now() at time zone city.timezone)::date;

  insert into streaks (user_id, count, last_day) values (p_user, 1, today)
  on conflict (user_id) do update set
    count = case
      when streaks.last_day = today then streaks.count
      when streaks.last_day = today - 1 then streaks.count + 1
      else 1
    end,
    last_day = today
  returning count into streak_count;

  if streak_count >= 7 then
    insert into user_badges (user_id, badge_id) values (p_user, 'tenace') on conflict do nothing;
  end if;

  select count(*) into wins from rounds where user_id = p_user and won;
  if wins >= 10 then
    insert into user_badges (user_id, badge_id) values (p_user, 'juste') on conflict do nothing;
  end if;

  if exists (
    select 1 from redemptions
    where user_id = p_user and place_id = place.id and status in ('issued', 'redeemed')
      and (issued_at at time zone city.timezone)::date = today
  ) then
    return jsonb_build_object('ok', true, 'won', true, 'reason', 'already', 'explanation', (
      select q.explanation from questions q
      join round_answers a on a.question_id = q.id
      where a.round_id = round_id
      limit 1
    ));
  end if;

  insert into scores (user_id, city_id, points) values (p_user, city.id, 10)
  on conflict (user_id, city_id) do update set points = scores.points + 10;

  select * into prize from prizes
  where active and stock > 0 and city_id = city.id and (place_id = place.id or place_id is null)
  order by case when place_id = place.id then 0 else 1 end, stock desc
  limit 1
  for update;

  if not found then
    return jsonb_build_object('ok', true, 'won', true, 'reason', 'no_stock');
  end if;

  update prizes set stock = stock - 1 where id = prize.id;
  loop
    ticket := totolot_code();
    exit when not exists (select 1 from redemptions r where r.code = ticket);
  end loop;
  insert into redemptions (code, user_id, prize_id, place_id, partner_id)
  values (ticket, p_user, prize.id, place.id, prize.partner_id);

  insert into user_badges (user_id, badge_id)
  values (p_user, 'explorateur-' || city.id)
  on conflict do nothing;

  return jsonb_build_object(
    'ok', true,
    'won', true,
    'code', ticket,
    'prize', prize.title,
    'conditions', prize.conditions,
    'streak', streak_count
  );
end;
$$;

create or replace function totolot_redeem(p_code text, p_partner text)
returns jsonb
language plpgsql
as $$
declare
  row redemptions%rowtype;
  title text;
begin
  select * into row from redemptions where code = upper(trim(p_code)) for update;
  if not found then
    return jsonb_build_object('ok', false, 'reason', 'missing');
  end if;
  if row.status = 'redeemed' then
    return jsonb_build_object('ok', false, 'reason', 'used');
  end if;
  if row.status <> 'issued' then
    return jsonb_build_object('ok', false, 'reason', row.status);
  end if;
  if row.partner_id <> p_partner then
    return jsonb_build_object('ok', false, 'reason', 'partner');
  end if;
  update redemptions
  set status = 'redeemed', redeemed_at = now(), partner_id = p_partner
  where code = row.code;
  select prizes.title into title from prizes where id = row.prize_id;
  return jsonb_build_object('ok', true, 'prize', title, 'status', 'redeemed');
end;
$$;

create or replace function totolot_activate_city(p_city text, p_active boolean)
returns jsonb
language plpgsql
as $$
begin
  update cities set active = p_active where id = p_city;
  if not found then
    return jsonb_build_object('ok', false, 'reason', 'city');
  end if;
  return jsonb_build_object('ok', true, 'city', p_city, 'active', p_active);
end;
$$;

create or replace function totolot_add_question(
  p_id text,
  p_city text,
  p_theme text,
  p_difficulty text,
  p_prompt text,
  p_explanation text,
  p_choices jsonb
)
returns jsonb
language plpgsql
as $$
declare
  item record;
  correct_count integer := 0;
  n integer;
begin
  if p_difficulty not in ('facile', 'moyen', 'difficile') then
    return jsonb_build_object('ok', false, 'reason', 'difficulty');
  end if;
  n := jsonb_array_length(p_choices);
  if n not in (3, 4) then
    return jsonb_build_object('ok', false, 'reason', 'choices');
  end if;
  for item in select * from jsonb_to_recordset(p_choices) as x(label text, correct boolean)
  loop
    if item.correct then
      correct_count := correct_count + 1;
    end if;
  end loop;
  if correct_count <> 1 then
    return jsonb_build_object('ok', false, 'reason', 'one_answer');
  end if;
  insert into questions (id, stable_key, city_id, theme_id, difficulty, prompt, explanation)
  values (p_id, p_id, p_city, p_theme, p_difficulty, p_prompt, p_explanation);
  n := 0;
  for item in select * from jsonb_to_recordset(p_choices) as o(label text, correct boolean)
  loop
    n := n + 1;
    insert into question_choices (id, question_id, label, is_correct, position)
    values (p_id || '-' || n::text, p_id, item.label, item.correct, n);
  end loop;
  return jsonb_build_object('ok', true, 'id', p_id);
end;
$$;

create or replace function totolot_add_prize(
  p_id text,
  p_partner text,
  p_city text,
  p_place text,
  p_title text,
  p_kind text,
  p_stock integer,
  p_value_cents integer,
  p_conditions text
)
returns jsonb
language plpgsql
as $$
begin
  if p_kind not in ('bon', 'produit', 'experience') or p_stock < 0 then
    return jsonb_build_object('ok', false, 'reason', 'prize');
  end if;
  insert into prizes (id, partner_id, city_id, place_id, title, kind, stock, value_cents, conditions)
  values (p_id, p_partner, p_city, nullif(p_place, ''), p_title, p_kind, p_stock, p_value_cents, p_conditions);
  return jsonb_build_object('ok', true, 'id', p_id);
end;
$$;

revoke all on function totolot_activate_city(text, boolean) from public;
revoke all on function totolot_add_question(text, text, text, text, text, text, jsonb) from public;
revoke all on function totolot_add_prize(text, text, text, text, text, text, integer, integer, text) from public;
revoke all on function totolot_redeem(text, text) from public;

