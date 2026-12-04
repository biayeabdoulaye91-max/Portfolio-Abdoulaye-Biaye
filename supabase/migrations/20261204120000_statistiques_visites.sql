create table if not exists public.visites_site (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null,
  chemin text not null check (char_length(chemin) between 1 and 200),
  cree_le timestamptz not null default now(),
  jour date not null default current_date,
  unique (session_id, chemin, jour)
);

create index if not exists visites_site_cree_le_idx
  on public.visites_site (cree_le desc);

alter table public.visites_site enable row level security;
revoke all on table public.visites_site from public, anon, authenticated;
grant all on table public.visites_site to service_role;
