alter table public.profil
  add column if not exists statut_professionnel text not null default 'masque';

alter table public.profil
  drop constraint if exists profil_statut_professionnel_check;

alter table public.profil
  add constraint profil_statut_professionnel_check
  check (statut_professionnel in ('masque', 'en_poste', 'en_stage', 'disponible', 'freelance'));

alter table public.apparence
  add column if not exists maintenance_active boolean not null default false;

create table if not exists public.ressources_pedagogiques (
  id uuid primary key default gen_random_uuid(),
  titre text not null check (char_length(trim(titre)) between 1 and 180),
  description text,
  type text not null check (type in ('lien', 'fichier')),
  module text,
  thematique text,
  competence text,
  url text,
  chemin_stockage text unique,
  nom_fichier text,
  type_mime text,
  taille_octets bigint,
  cree_le timestamptz not null default now(),
  modifie_le timestamptz not null default now(),
  check (
    (type = 'lien' and url is not null and chemin_stockage is null) or
    (type = 'fichier' and url is null and chemin_stockage is not null)
  ),
  check (url is null or url ~ '^https?://'),
  check (taille_octets is null or taille_octets between 1 and 25000000)
);

create index if not exists ressources_pedagogiques_tri_idx
  on public.ressources_pedagogiques (module, thematique, competence, cree_le desc);

alter table public.ressources_pedagogiques enable row level security;
revoke all on public.ressources_pedagogiques from public, anon, authenticated;
grant all on public.ressources_pedagogiques to service_role;

create table if not exists public.certifications_portfolio (
  id uuid primary key default gen_random_uuid(),
  titre text not null check (char_length(trim(titre)) between 1 and 180),
  titre_en text,
  organisme text not null check (char_length(trim(organisme)) between 1 and 180),
  organisme_en text,
  description text,
  description_en text,
  date_obtention date not null,
  url_verification text,
  chemin_stockage text unique,
  nom_fichier text,
  type_mime text,
  taille_octets bigint,
  afficher_portfolio boolean not null default false,
  ordre integer not null default 0 check (abs(ordre) <= 10000),
  cree_le timestamptz not null default now(),
  modifie_le timestamptz not null default now(),
  check (url_verification is null or url_verification ~ '^https?://'),
  check (taille_octets is null or taille_octets between 1 and 12000000)
);

create index if not exists certifications_portfolio_public_idx
  on public.certifications_portfolio (ordre, date_obtention desc)
  where afficher_portfolio = true;

alter table public.certifications_portfolio enable row level security;
revoke all on public.certifications_portfolio from public, anon, authenticated;
grant all on public.certifications_portfolio to service_role;
grant select (
  id, titre, titre_en, organisme, organisme_en, description, description_en,
  date_obtention, url_verification, ordre
) on public.certifications_portfolio to anon, authenticated;

drop policy if exists "Public can read selected certifications" on public.certifications_portfolio;
create policy "Public can read selected certifications"
  on public.certifications_portfolio for select to anon, authenticated
  using (afficher_portfolio = true);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'documents-pedagogiques-prives',
  'documents-pedagogiques-prives',
  false,
  25000000,
  array[
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'text/plain',
    'text/csv',
    'application/zip',
    'image/jpeg',
    'image/png',
    'image/webp'
  ]
)
on conflict (id) do update set
  public = false,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;
