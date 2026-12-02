create table if not exists public.medias_portfolio (
  id uuid primary key default gen_random_uuid(),
  emplacement text not null check (emplacement in ('profil', 'welcome', 'ina-store', 'trouve-ton-activite')),
  nom_fichier text not null check (char_length(trim(nom_fichier)) between 1 and 255),
  texte_alternatif text not null check (char_length(trim(texte_alternatif)) between 3 and 250),
  type_mime text not null check (type_mime in ('image/jpeg', 'image/png', 'image/webp')),
  chemin_brouillon text not null unique,
  chemin_public text unique,
  statut text not null default 'brouillon' check (statut in ('brouillon', 'publie')),
  cree_le timestamptz not null default now(),
  modifie_le timestamptz not null default now(),
  check ((statut = 'brouillon' and chemin_public is null) or (statut = 'publie' and chemin_public is not null))
);

create unique index if not exists medias_portfolio_emplacement_publie_idx
  on public.medias_portfolio (emplacement)
  where statut = 'publie';

alter table public.medias_portfolio enable row level security;
revoke all on public.medias_portfolio from public, anon, authenticated;
grant select on public.medias_portfolio to anon, authenticated;
grant all on public.medias_portfolio to service_role;

drop policy if exists "Public can read published portfolio media" on public.medias_portfolio;
create policy "Public can read published portfolio media"
  on public.medias_portfolio for select to anon, authenticated
  using (statut = 'publie');

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('portfolio-brouillons', 'portfolio-brouillons', false, 307200, array['image/jpeg', 'image/png', 'image/webp']),
  ('portfolio-public', 'portfolio-public', true, 307200, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create or replace function public.publier_media_portfolio(p_id uuid, p_chemin_public text)
returns text
language plpgsql
security invoker
set search_path = pg_catalog, public
as $$
declare
  v_emplacement text;
  v_ancien_chemin text;
begin
  select emplacement into v_emplacement
  from public.medias_portfolio
  where id = p_id and statut = 'brouillon'
  for update;

  if v_emplacement is null or p_chemin_public !~ '^[0-9a-f-]{36}\.(jpg|png|webp)$' then
    raise exception 'Invalid portfolio media publication';
  end if;

  select chemin_public into v_ancien_chemin
  from public.medias_portfolio
  where emplacement = v_emplacement and statut = 'publie'
  for update;

  update public.medias_portfolio
  set statut = 'brouillon', chemin_public = null, modifie_le = now()
  where emplacement = v_emplacement and statut = 'publie';

  update public.medias_portfolio
  set statut = 'publie', chemin_public = p_chemin_public, modifie_le = now()
  where id = p_id;

  return v_ancien_chemin;
end;
$$;

revoke all on function public.publier_media_portfolio(uuid, text) from public, anon, authenticated;
grant execute on function public.publier_media_portfolio(uuid, text) to service_role;
