-- RESET (destructive). Uncomment to wipe and recreate.
-- drop trigger if exists on_auth_user_created on auth.users;
-- drop function if exists public.handle_new_user();
-- drop table if exists public.applications cascade;
-- drop table if exists public.opportunities cascade;
-- drop table if exists public.profiles cascade;
-- delete from storage.objects where bucket_id = 'resumes';
-- delete from storage.buckets where id = 'resumes';

-- Enable uuid extension
create extension if not exists "uuid-ossp";

-- Profiles table
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  email text,
  full_name text,
  role text not null default 'talent' check (role in ('talent', 'ops')),
  resume_url text,
  created_at timestamptz not null default now()
);

alter table public.profiles add column if not exists email text;
alter table public.profiles add column if not exists full_name text;
alter table public.profiles add column if not exists resume_url text;
alter table public.profiles add column if not exists created_at timestamptz not null default now();

create unique index if not exists profiles_email_key on public.profiles (email);

alter table public.profiles enable row level security;

drop policy if exists "Profiles are viewable by owner" on public.profiles;
create policy "Profiles are viewable by owner"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "Profiles are insertable by owner" on public.profiles;

drop policy if exists "Ops can view profiles" on public.profiles;
create policy "Ops can view profiles"
  on public.profiles for select
  using (
    exists (
      select 1 from public.profiles
      where profiles.id = auth.uid() and profiles.role = 'ops'
    )
  );

drop policy if exists "Profiles are updatable by owner" on public.profiles;
create policy "Profiles are updatable by owner"
  on public.profiles for update
  using (auth.uid() = id);

-- Auto-create profile on signup with role allowlist/domain logic.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name', 'talent')
  on conflict (id) do update set
    email = excluded.email,
    full_name = excluded.full_name;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Opportunities table
create table if not exists public.opportunities (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text not null,
  pay_min integer,
  pay_max integer,
  pay_type text not null default 'hourly' check (pay_type in ('hourly', 'fixed')),
  commitment_type text not null default 'hourly' check (commitment_type in ('hourly', 'contract', 'project')),
  estimated_hours_min integer,
  estimated_hours_max integer,
  tags text[],
  highlight_tag text,
  status text not null default 'active' check (status in ('active', 'paused', 'closed')),
  visibility text not null default 'public' check (visibility in ('public', 'limited')),
  location text,
  role_type text,
  created_at timestamptz not null default now()
);

alter table public.opportunities enable row level security;

drop policy if exists "Active public opportunities viewable by all talents" on public.opportunities;
create policy "Active public opportunities viewable by all talents"
  on public.opportunities for select
  using (
    status = 'active'
    and visibility = 'public'
  );

drop policy if exists "Ops can manage opportunities" on public.opportunities;
create policy "Ops can manage opportunities"
  on public.opportunities for all
  using (
    exists (
      select 1 from public.profiles
      where profiles.id = auth.uid() and profiles.role = 'ops'
    )
  )
  with check (
    exists (
      select 1 from public.profiles
      where profiles.id = auth.uid() and profiles.role = 'ops'
    )
  );

-- Applications table
create table if not exists public.applications (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  opportunity_id uuid not null references public.opportunities(id) on delete cascade,
  status text not null default 'applied' check (
    status in ('applied', 'under_review', 'interview', 'accepted', 'rejected')
  ),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, opportunity_id)
);

alter table public.applications enable row level security;

drop policy if exists "Talents can view own applications" on public.applications;
create policy "Talents can view own applications"
  on public.applications for select
  using (auth.uid() = user_id);

drop policy if exists "Talents can apply to opportunities" on public.applications;
create policy "Talents can apply to opportunities"
  on public.applications for insert
  with check (
    auth.uid() = user_id
    and exists (
      select 1 from public.profiles
      where profiles.id = auth.uid() and profiles.role = 'talent'
    )
  );

drop policy if exists "Ops can view all applications" on public.applications;
create policy "Ops can view all applications"
  on public.applications for select
  using (
    exists (
      select 1 from public.profiles
      where profiles.id = auth.uid() and profiles.role = 'ops'
    )
  );

drop policy if exists "Ops can update application status" on public.applications;
create policy "Ops can update application status"
  on public.applications for update
  using (
    exists (
      select 1 from public.profiles
      where profiles.id = auth.uid() and profiles.role = 'ops'
    )
  );

-- Resume storage bucket
insert into storage.buckets (id, name, public)
values ('resumes', 'resumes', false)
on conflict (id) do nothing;

drop policy if exists "Resumes are readable by owner" on storage.objects;
create policy "Resumes are readable by owner"
  on storage.objects for select
  using (bucket_id = 'resumes' and auth.uid() = owner);

drop policy if exists "Resumes are insertable by owner" on storage.objects;
create policy "Resumes are insertable by owner"
  on storage.objects for insert
  with check (bucket_id = 'resumes' and auth.uid() = owner);
