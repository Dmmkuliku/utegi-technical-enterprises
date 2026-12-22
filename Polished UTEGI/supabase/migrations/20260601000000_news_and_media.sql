create extension if not exists pgcrypto;

create table if not exists public.news_events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  summary text not null,
  body text not null default '',
  image_url text,
  published_at timestamptz not null default now(),
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.news_events enable row level security;

drop policy if exists "Public can read published news" on public.news_events;
create policy "Public can read published news"
  on public.news_events
  for select
  to anon, authenticated
  using (is_published = true);

grant select on public.news_events to anon, authenticated;

create table if not exists public.site_content (
  id text primary key default 'main' check (id = 'main'),
  content jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.site_content enable row level security;

drop policy if exists "Public can read site content" on public.site_content;
create policy "Public can read site content"
  on public.site_content
  for select
  to anon, authenticated
  using (id = 'main');

grant select on public.site_content to anon, authenticated;

insert into public.news_events (
  title,
  slug,
  summary,
  body,
  published_at,
  is_published
)
values (
  'ICT Solutions Now Part of Our Services',
  'ict-solutions-now-part-of-our-services',
  'Our service offering includes network installation, computer repair and maintenance, software installation, web development, and ICT equipment supply.',
  'UTEGI TECHNICAL ENTREPRISES (INTL) LTD provides ICT solutions alongside its logistics, engineering, and supply-chain services.',
  now(),
  true
)
on conflict (slug) do nothing;

insert into storage.buckets (id, name, public)
values ('site-media', 'site-media', true)
on conflict (id) do update set public = true;

drop policy if exists "Public can read site media" on storage.objects;
create policy "Public can read site media"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'site-media');
