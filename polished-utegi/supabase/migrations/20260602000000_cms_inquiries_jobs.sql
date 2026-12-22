alter table public.news_events
  add column if not exists category text not null default 'Company News',
  add column if not exists event_date date,
  add column if not exists event_location text;

alter table public.news_events
  drop constraint if exists news_events_category_check;

alter table public.news_events
  add constraint news_events_category_check
  check (category in ('Company News', 'Industry Updates', 'Upcoming Events', 'Press Release'));

create table if not exists public.site_inquiries (
  id uuid primary key default gen_random_uuid(),
  submission_token uuid not null unique default gen_random_uuid(),
  form_type text not null check (form_type in ('quote', 'contact')),
  full_name text not null check (length(full_name) between 1 and 120),
  company text,
  email text not null check (length(email) between 3 and 254),
  phone text not null check (length(phone) between 7 and 40),
  service text not null,
  transport_mode text,
  route text,
  message text not null check (length(message) between 1 and 5000),
  status text not null default 'New'
    check (status in ('New', 'In Progress', 'Quoted', 'Closed')),
  created_at timestamptz not null default now()
);

alter table public.site_inquiries enable row level security;
revoke all on public.site_inquiries from anon, authenticated;

create table if not exists public.career_jobs (
  id uuid primary key default gen_random_uuid(),
  title text not null check (length(title) between 1 and 180),
  slug text not null unique,
  summary text not null check (length(summary) between 1 and 1000),
  requirements text not null default '',
  location text not null default 'Dar es Salaam, Tanzania',
  application_deadline date,
  status text not null default 'Closed' check (status in ('Open', 'Closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.career_jobs enable row level security;
drop policy if exists "Public can read open jobs" on public.career_jobs;
create policy "Public can read open jobs"
  on public.career_jobs
  for select
  to anon, authenticated
  using (status = 'Open' and (application_deadline is null or application_deadline >= current_date));
grant select on public.career_jobs to anon, authenticated;

create table if not exists public.job_applications (
  id uuid primary key default gen_random_uuid(),
  submission_token uuid not null unique default gen_random_uuid(),
  job_id uuid references public.career_jobs(id) on delete set null,
  position_title text not null,
  full_name text not null check (length(full_name) between 1 and 120),
  email text not null check (length(email) between 3 and 254),
  phone text not null check (length(phone) between 7 and 40),
  resume_url text,
  cover_letter text not null check (length(cover_letter) between 1 and 5000),
  created_at timestamptz not null default now()
);

alter table public.job_applications enable row level security;
revoke all on public.job_applications from anon, authenticated;

create table if not exists public.public_submission_rate_limits (
  ip_hash text primary key,
  window_started_at timestamptz not null default now(),
  request_count integer not null default 0
);

alter table public.public_submission_rate_limits enable row level security;
revoke all on public.public_submission_rate_limits from anon, authenticated;

create or replace function public.allow_public_submission(p_ip_hash text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  current_count integer;
begin
  insert into public.public_submission_rate_limits (ip_hash, window_started_at, request_count)
  values (p_ip_hash, now(), 1)
  on conflict (ip_hash) do update
  set window_started_at = case
        when public.public_submission_rate_limits.window_started_at <= now() - interval '15 minutes'
          then now()
        else public.public_submission_rate_limits.window_started_at
      end,
      request_count = case
        when public.public_submission_rate_limits.window_started_at <= now() - interval '15 minutes'
          then 1
        else public.public_submission_rate_limits.request_count + 1
      end
  returning request_count into current_count;

  return current_count <= 5;
end;
$$;

revoke all on function public.allow_public_submission(text) from public, anon, authenticated;
grant execute on function public.allow_public_submission(text) to service_role;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists career_jobs_set_updated_at on public.career_jobs;
create trigger career_jobs_set_updated_at
  before update on public.career_jobs
  for each row execute function public.set_updated_at();
