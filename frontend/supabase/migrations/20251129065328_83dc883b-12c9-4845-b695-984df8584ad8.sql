-- Create profiles table
create table public.profiles (
  id uuid not null references auth.users on delete cascade,
  username text unique not null,
  avatar_url text,
  bio text,
  favorite_game text,
  rank text default 'Bronze',
  level integer default 1,
  total_matches integer default 0,
  wins integer default 0,
  losses integer default 0,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now(),
  primary key (id)
);

-- Create player_stats table for detailed statistics
create table public.player_stats (
  id uuid not null default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  game_name text not null,
  kills integer default 0,
  deaths integer default 0,
  assists integer default 0,
  win_rate decimal default 0,
  matches_played integer default 0,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now(),
  primary key (id),
  unique (user_id, game_name)
);

-- Create match_history table
create table public.match_history (
  id uuid not null default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  game_name text not null,
  tournament_name text,
  result text not null check (result in ('win', 'loss', 'draw')),
  kills integer default 0,
  deaths integer default 0,
  assists integer default 0,
  match_date timestamp with time zone not null default now(),
  created_at timestamp with time zone not null default now(),
  primary key (id)
);

-- Enable Row Level Security
alter table public.profiles enable row level security;
alter table public.player_stats enable row level security;
alter table public.match_history enable row level security;

-- RLS Policies for profiles
create policy "Public profiles are viewable by everyone"
on public.profiles for select
using (true);

create policy "Users can insert their own profile"
on public.profiles for insert
with check (auth.uid() = id);

create policy "Users can update their own profile"
on public.profiles for update
using (auth.uid() = id);

-- RLS Policies for player_stats
create policy "Stats are viewable by everyone"
on public.player_stats for select
using (true);

create policy "Users can insert their own stats"
on public.player_stats for insert
with check (auth.uid() = user_id);

create policy "Users can update their own stats"
on public.player_stats for update
using (auth.uid() = user_id);

-- RLS Policies for match_history
create policy "Match history is viewable by everyone"
on public.match_history for select
using (true);

create policy "Users can insert their own match history"
on public.match_history for insert
with check (auth.uid() = user_id);

create policy "Users can update their own match history"
on public.match_history for update
using (auth.uid() = user_id);

create policy "Users can delete their own match history"
on public.match_history for delete
using (auth.uid() = user_id);

-- Function to update updated_at timestamp
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Triggers for updated_at
create trigger update_profiles_updated_at
  before update on public.profiles
  for each row
  execute function public.handle_updated_at();

create trigger update_player_stats_updated_at
  before update on public.player_stats
  for each row
  execute function public.handle_updated_at();

-- Function to handle new user creation
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, username, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1)),
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$;

-- Trigger to automatically create profile on user signup
create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();