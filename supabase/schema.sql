create extension if not exists "pgcrypto";

do $$
begin
  if not exists (select 1 from pg_type where typname = 'user_role') then
    create type public.user_role as enum ('USER', 'WORKER', 'MANAGER', 'ADMIN');
  end if;

  if not exists (select 1 from pg_type where typname = 'job_status') then
    create type public.job_status as enum (
      'SUBMITTED',
      'UNDER_REVIEW',
      'ASSIGNED',
      'IN_PROGRESS',
      'COMPLETED',
      'CANCELLED'
    );
  end if;

  if not exists (select 1 from pg_type where typname = 'job_category') then
    create type public.job_category as enum (
      'WEBSITE',
      'APP',
      'COMPUTER_REPAIR',
      'DESIGN',
      'SOCIAL_MEDIA',
      'NETWORKING',
      'OTHER'
    );
  end if;

  if not exists (select 1 from pg_type where typname = 'worker_application_status') then
    create type public.worker_application_status as enum ('PENDING', 'APPROVED', 'REJECTED');
  end if;
end $$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  role public.user_role not null default 'USER',
  preferred_language text not null default 'en',
  created_at timestamptz not null default now()
);

create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  manager_id uuid references public.profiles(id) on delete set null,
  worker_id uuid references public.profiles(id) on delete set null,
  title text not null check (char_length(title) between 4 and 120),
  description text not null check (char_length(description) between 10 and 3000),
  category public.job_category not null default 'OTHER',
  location text not null default 'Batumi',
  contact_phone text,
  status public.job_status not null default 'SUBMITTED',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.job_images (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.jobs(id) on delete cascade,
  image_url text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.worker_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  skills text[] not null default '{}',
  experience text not null check (char_length(experience) between 20 and 3000),
  portfolio_url text,
  status public.worker_application_status not null default 'PENDING',
  reviewed_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id)
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.jobs(id) on delete cascade,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists jobs_set_updated_at on public.jobs;
create trigger jobs_set_updated_at
before update on public.jobs
for each row execute function public.set_updated_at();

drop trigger if exists worker_applications_set_updated_at on public.worker_applications;
create trigger worker_applications_set_updated_at
before update on public.worker_applications
for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', new.email))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

create or replace function public.is_staff()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
    and role in ('MANAGER', 'ADMIN')
  );
$$;

create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
    and role = 'ADMIN'
  );
$$;

alter table public.profiles enable row level security;
alter table public.jobs enable row level security;
alter table public.job_images enable row level security;
alter table public.worker_applications enable row level security;
alter table public.messages enable row level security;

drop policy if exists "profiles can read own profile" on public.profiles;
create policy "profiles can read own profile"
on public.profiles for select
using (id = auth.uid() or public.is_staff());

drop policy if exists "profiles can update own basic profile" on public.profiles;
create policy "profiles can update own basic profile"
on public.profiles for update
using (id = auth.uid())
with check (id = auth.uid() and role = (select role from public.profiles where id = auth.uid()));

drop policy if exists "admins can update roles" on public.profiles;
create policy "admins can update roles"
on public.profiles for update
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "users can create their own jobs" on public.jobs;
create policy "users can create their own jobs"
on public.jobs for insert
with check (user_id = auth.uid());

drop policy if exists "job participants can read jobs" on public.jobs;
create policy "job participants can read jobs"
on public.jobs for select
using (
  user_id = auth.uid()
  or worker_id = auth.uid()
  or manager_id = auth.uid()
  or public.is_staff()
);

drop policy if exists "staff can manage jobs" on public.jobs;
create policy "staff can manage jobs"
on public.jobs for update
using (public.is_staff())
with check (public.is_staff());

drop policy if exists "assigned workers can progress jobs" on public.jobs;
create policy "assigned workers can progress jobs"
on public.jobs for update
using (
  worker_id = auth.uid()
  and status in ('ASSIGNED', 'IN_PROGRESS')
)
with check (
  worker_id = auth.uid()
  and status in ('IN_PROGRESS', 'COMPLETED')
);

drop policy if exists "participants can read job images" on public.job_images;
create policy "participants can read job images"
on public.job_images for select
using (
  exists (
    select 1 from public.jobs
    where jobs.id = job_images.job_id
    and (
      jobs.user_id = auth.uid()
      or jobs.worker_id = auth.uid()
      or jobs.manager_id = auth.uid()
      or public.is_staff()
    )
  )
);

drop policy if exists "users can attach images to own jobs" on public.job_images;
create policy "users can attach images to own jobs"
on public.job_images for insert
with check (
  exists (
    select 1 from public.jobs
    where jobs.id = job_images.job_id
    and jobs.user_id = auth.uid()
  )
);

drop policy if exists "users can apply as workers" on public.worker_applications;
create policy "users can apply as workers"
on public.worker_applications for insert
with check (user_id = auth.uid());

drop policy if exists "applicants and staff can read applications" on public.worker_applications;
create policy "applicants and staff can read applications"
on public.worker_applications for select
using (user_id = auth.uid() or public.is_staff());

drop policy if exists "staff can review worker applications" on public.worker_applications;
create policy "staff can review worker applications"
on public.worker_applications for update
using (public.is_staff())
with check (public.is_staff());

drop policy if exists "job participants can read messages" on public.messages;
create policy "job participants can read messages"
on public.messages for select
using (
  exists (
    select 1 from public.jobs
    where jobs.id = messages.job_id
    and (
      jobs.user_id = auth.uid()
      or jobs.worker_id = auth.uid()
      or jobs.manager_id = auth.uid()
      or public.is_staff()
    )
  )
);

drop policy if exists "assigned participants can send messages" on public.messages;
create policy "assigned participants can send messages"
on public.messages for insert
with check (
  sender_id = auth.uid()
  and exists (
    select 1 from public.jobs
    where jobs.id = messages.job_id
    and (
      jobs.user_id = auth.uid()
      or jobs.worker_id = auth.uid()
      or jobs.manager_id = auth.uid()
      or public.is_staff()
    )
    and jobs.status in ('ASSIGNED', 'IN_PROGRESS', 'COMPLETED')
  )
);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('job-images', 'job-images', true, 5242880, array['image/png', 'image/jpeg', 'image/webp'])
on conflict (id) do nothing;

drop policy if exists "authenticated users can upload job images" on storage.objects;
create policy "authenticated users can upload job images"
on storage.objects for insert
to authenticated
with check (bucket_id = 'job-images');

drop policy if exists "public can read job images" on storage.objects;
create policy "public can read job images"
on storage.objects for select
using (bucket_id = 'job-images');
