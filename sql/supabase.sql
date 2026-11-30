create table if not exists public.dookola_kola_events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  starts_at timestamptz not null,
  location text not null
);

create table if not exists public.dookola_kola_suggestions (
  id uuid primary key default gen_random_uuid(),
  message text not null check (char_length(btrim(message)) between 1 and 2000),
  is_anonymous boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.dookola_kola_events enable row level security;
alter table public.dookola_kola_suggestions enable row level security;

drop policy if exists "Public can read Dookola Kola events" on public.dookola_kola_events;
create policy "Public can read Dookola Kola events"
  on public.dookola_kola_events for select to anon, authenticated
  using (true);

drop policy if exists "Public can submit Dookola Kola suggestions" on public.dookola_kola_suggestions;
create policy "Public can submit Dookola Kola suggestions"
  on public.dookola_kola_suggestions for insert to anon, authenticated
  with check (char_length(btrim(message)) between 1 and 2000);

grant select on public.dookola_kola_events to anon, authenticated;
grant insert on public.dookola_kola_suggestions to anon, authenticated;
