-- Phase 0 draft: schema + row-level security for the three account types.
-- NOT wired into the reader yet (phase 2). Run it in the Supabase SQL editor
-- once you create the project, then review the policies before going live.

create type public.app_role as enum ('master', 'player', 'spectator');

create table public.profiles (
  id           uuid primary key references auth.users (id) on delete cascade,
  display_name text not null,
  role         public.app_role not null default 'spectator',
  created_at   timestamptz not null default now()
);

-- Every new auth user starts as a spectator; only a master can promote them.
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1)));
  return new;
end $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Role of the current caller; security definer avoids recursive RLS on profiles.
create function public.current_app_role() returns public.app_role
language sql stable security definer set search_path = '' as $$
  select role from public.profiles where id = auth.uid()
$$;

create table public.notes (
  id          uuid primary key default gen_random_uuid(),
  path        text not null unique,               -- vault-relative, no extension
  title       text not null,
  frontmatter jsonb not null default '{}',
  body        text not null default '',
  -- dm: master only | players: any signed-in user | public: anyone
  visibility  text not null default 'players' check (visibility in ('dm', 'players', 'public')),
  owner_id    uuid references public.profiles (id) on delete set null, -- set on PG sheets
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table public.note_revisions (
  id          uuid primary key default gen_random_uuid(),
  note_id     uuid references public.notes (id) on delete cascade, -- null = proposal for a new page
  proposed_path text,
  author_id   uuid not null references public.profiles (id),
  body        text not null,
  frontmatter jsonb not null default '{}',
  message     text not null default '',
  status      text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at  timestamptz not null default now(),
  reviewed_by uuid references public.profiles (id),
  reviewed_at timestamptz
);

create table public.comments (
  id         uuid primary key default gen_random_uuid(),
  note_id    uuid not null references public.notes (id) on delete cascade,
  parent_id  uuid references public.comments (id) on delete cascade,
  author_id  uuid not null references public.profiles (id),
  body       text not null check (length(body) between 1 and 4000),
  created_at timestamptz not null default now()
);

alter table public.profiles       enable row level security;
alter table public.notes          enable row level security;
alter table public.note_revisions enable row level security;
alter table public.comments       enable row level security;

-- profiles: everyone signed in can read names; only masters change roles.
create policy profiles_read   on public.profiles for select to authenticated using (true);
create policy profiles_master on public.profiles for update to authenticated
  using (public.current_app_role() = 'master') with check (public.current_app_role() = 'master');

-- notes
create policy notes_read on public.notes for select using (
  visibility = 'public'
  or (visibility = 'players' and auth.uid() is not null)
  or public.current_app_role() = 'master'
);
create policy notes_master_write on public.notes for all to authenticated
  using (public.current_app_role() = 'master') with check (public.current_app_role() = 'master');
-- a player edits only the sheets they own, and cannot hand them to someone else
create policy notes_owner_update on public.notes for update to authenticated
  using (public.current_app_role() = 'player' and owner_id = auth.uid())
  with check (public.current_app_role() = 'player' and owner_id = auth.uid());

-- revisions (proposals): players/masters create pending ones; masters review.
create policy revisions_read on public.note_revisions for select to authenticated
  using (author_id = auth.uid() or public.current_app_role() = 'master');
create policy revisions_insert on public.note_revisions for insert to authenticated
  with check (
    public.current_app_role() in ('player', 'master')
    and author_id = auth.uid() and status = 'pending'
  );
create policy revisions_review on public.note_revisions for update to authenticated
  using (public.current_app_role() = 'master') with check (public.current_app_role() = 'master');

-- comments: visible wherever the note is visible; players/masters write.
create policy comments_read on public.comments for select
  using (exists (select 1 from public.notes n where n.id = note_id));
create policy comments_insert on public.comments for insert to authenticated
  with check (public.current_app_role() in ('player', 'master') and author_id = auth.uid());
create policy comments_delete on public.comments for delete to authenticated
  using (author_id = auth.uid() or public.current_app_role() = 'master');
