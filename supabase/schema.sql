-- GridUp — Supabase schema and Row Level Security
-- Run this once in the Supabase SQL editor (or `supabase db push`).
-- The app works without Supabase; this is only needed for real accounts,
-- storage uploads and shared data.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------- profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  name text not null default 'GridUp member',
  username text not null,
  university text default '',
  bio text default '',
  avatar_url text,
  points integer not null default 0,
  created_at timestamptz not null default now(),
  unique (username)
);

alter table public.profiles enable row level security;

create policy "Profiles are public"
  on public.profiles for select using (true);

create policy "Users insert their own profile"
  on public.profiles for insert with check (auth.uid() = id);

create policy "Users update their own profile"
  on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

-- Automatically create a profile when a user signs up.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, name, username, university)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data->>'university', '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ------------------------------------------------------------------- posts
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles(id) on delete cascade,
  caption text default '',
  media_url text,
  media_type text check (media_type in ('image', 'video', 'text')),
  challenge_id text,
  tags text[] not null default '{}',
  created_at timestamptz not null default now()
);

create index if not exists posts_created_at_idx on public.posts (created_at desc);

alter table public.posts enable row level security;

create policy "Posts are public"
  on public.posts for select using (true);

create policy "Signed-in users create their own posts"
  on public.posts for insert to authenticated with check (auth.uid() = author_id);

create policy "Authors update their own posts"
  on public.posts for update to authenticated using (auth.uid() = author_id);

create policy "Authors delete their own posts"
  on public.posts for delete to authenticated using (auth.uid() = author_id);

-- ------------------------------------------------------------- post_likes
create table if not exists public.post_likes (
  post_id uuid not null references public.posts(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

alter table public.post_likes enable row level security;

create policy "Likes are public"
  on public.post_likes for select using (true);

create policy "Users like as themselves"
  on public.post_likes for insert to authenticated with check (auth.uid() = user_id);

create policy "Users remove their own likes"
  on public.post_likes for delete to authenticated using (auth.uid() = user_id);

-- ---------------------------------------------------------------- comments
create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  author_id uuid not null references public.profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 280),
  created_at timestamptz not null default now()
);

alter table public.comments enable row level security;

create policy "Comments are public"
  on public.comments for select using (true);

create policy "Signed-in users comment as themselves"
  on public.comments for insert to authenticated with check (auth.uid() = author_id);

create policy "Authors delete their own comments"
  on public.comments for delete to authenticated using (auth.uid() = author_id);

-- ----------------------------------------------------------------- follows
create table if not exists public.follows (
  follower_id uuid not null references public.profiles(id) on delete cascade,
  following_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (follower_id, following_id),
  check (follower_id <> following_id)
);

alter table public.follows enable row level security;

create policy "Follows are public"
  on public.follows for select using (true);

create policy "Users follow as themselves"
  on public.follows for insert to authenticated with check (auth.uid() = follower_id);

create policy "Users unfollow as themselves"
  on public.follows for delete to authenticated using (auth.uid() = follower_id);

-- --------------------------------------------------- challenge_completions
create table if not exists public.challenge_completions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  challenge_id text not null,
  points integer not null default 0 check (points >= 0 and points <= 500),
  caption text default '',
  proof_url text,
  created_at timestamptz not null default now(),
  unique (user_id, challenge_id)
);

alter table public.challenge_completions enable row level security;

create policy "Completions are public"
  on public.challenge_completions for select using (true);

create policy "Users complete challenges as themselves"
  on public.challenge_completions for insert to authenticated with check (auth.uid() = user_id);

create policy "Users update their own completion proof"
  on public.challenge_completions for update to authenticated using (auth.uid() = user_id);

-- ------------------------------------------------------------ notifications
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  type text not null,
  body text not null,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.notifications enable row level security;

create policy "Users read their own notifications"
  on public.notifications for select to authenticated using (auth.uid() = user_id);

create policy "Users update their own notifications"
  on public.notifications for update to authenticated using (auth.uid() = user_id);

-- ---------------------------------------------------------------- storage
-- Public bucket for post media and challenge proof. Public read is needed
-- because these files are shown in the public feed.
insert into storage.buckets (id, name, public)
values ('gridup-media', 'gridup-media', true)
on conflict (id) do nothing;

create policy "Public read for GridUp media"
  on storage.objects for select
  using (bucket_id = 'gridup-media');

create policy "Signed-in users upload GridUp media"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'gridup-media'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "Signed-in users manage their own media"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'gridup-media'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
