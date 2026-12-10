create table if not exists public.player_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  progress jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.player_progress enable row level security;
grant select, insert, update on public.player_progress to authenticated;
drop policy if exists "Players read their own progress" on public.player_progress;
create policy "Players read their own progress" on public.player_progress for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "Players create their own progress" on public.player_progress;
create policy "Players create their own progress" on public.player_progress for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "Players update their own progress" on public.player_progress;
create policy "Players update their own progress" on public.player_progress for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

create table if not exists public.leaderboard_scores (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  player_name text not null check (char_length(player_name) between 2 and 20),
  game_id text not null check (game_id in ('sprint','stack','melody','catch')),
  score integer not null check (score between 0 and 10),
  elapsed_seconds numeric(7,2) not null check (elapsed_seconds between 0 and 180),
  won boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists leaderboard_scores_top_idx on public.leaderboard_scores (game_id, score desc, elapsed_seconds asc, created_at asc);
alter table public.leaderboard_scores enable row level security;
grant select on public.leaderboard_scores to anon, authenticated;
revoke insert, update, delete on public.leaderboard_scores from anon, authenticated;
drop policy if exists "Anyone can view game scores" on public.leaderboard_scores;
create policy "Anyone can view game scores" on public.leaderboard_scores for select to anon, authenticated using (true);
