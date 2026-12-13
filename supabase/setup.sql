-- Daily couples quiz: storage.
-- Paste this whole file into Supabase → SQL Editor → New query → Run.
-- Safe to run again.
--
-- The site's public key can't touch the table directly. It can only call the
-- two functions below, and only for a room whose code it knows (the `room`
-- in js/config.js). Each person can answer each day once; answers can't be
-- edited or deleted from the site.

create table if not exists public.quiz_answers (
  room       text        not null check (length(room) >= 16),
  day        date        not null,
  player     text        not null check (player in ('her', 'him')),
  picks      int[]       not null check (cardinality(picks) between 1 and 20),
  qs         text[]      not null check (cardinality(qs) = cardinality(picks)),
  created_at timestamptz not null default now(),
  primary key (room, day, player)
);

alter table public.quiz_answers enable row level security;
-- No policies on purpose: direct table access is closed to the public key.
revoke all on public.quiz_answers from anon, authenticated;

-- Everything saved for one room.
create or replace function public.quiz_answers_for(p_room text)
returns table (day date, player text, picks int[], qs text[])
language sql stable security definer
set search_path = public
as $$
  select day, player, picks, qs
  from quiz_answers
  where room = p_room and length(p_room) >= 16
  order by day desc
  limit 2000;
$$;

-- Save one person's answers for one day. A second attempt is ignored.
-- Only days within a couple of days of now are accepted (time zones), so
-- nobody can quietly backfill a streak.
create or replace function public.quiz_answer(
  p_room text, p_day date, p_player text, p_picks int[], p_qs text[]
)
returns void
language sql security definer
set search_path = public
as $$
  insert into quiz_answers (room, day, player, picks, qs)
  select p_room, p_day, p_player, p_picks, p_qs
  where p_day between current_date - 2 and current_date + 2
  on conflict do nothing;
$$;

revoke all on function public.quiz_answers_for(text) from public;
revoke all on function public.quiz_answer(text, date, text, int[], text[]) from public;
grant execute on function public.quiz_answers_for(text) to anon;
grant execute on function public.quiz_answer(text, date, text, int[], text[]) to anon;
