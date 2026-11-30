insert into public.dookola_kola_events (id, title, category, starts_at, location) values
  ('e94da29b-4fea-4650-ae85-92f13f98c1d1', 'Warsztaty UX Research', 'Warsztat', '2026-12-12 18:00:00+01', 'sala 302'),
  ('1cd4afff-d682-42f0-a4ad-dac69421e882', 'Burza mózgów projektowych', 'Spotkanie', '2026-12-17 17:30:00+01', 'campus lab'),
  ('b0560401-d966-4a46-814c-0202a3068386', 'Open Science Friday', 'Konferencja', '2027-01-09 10:00:00+01', 'aula główna'),
  ('72cc59e0-9cb6-471c-824e-9353d132beec', 'Planowanie semestru', 'Spotkanie', '2027-01-21 16:00:00+01', 'sala 210')
on conflict (id) do update set
  title = excluded.title,
  category = excluded.category,
  starts_at = excluded.starts_at,
  location = excluded.location;
