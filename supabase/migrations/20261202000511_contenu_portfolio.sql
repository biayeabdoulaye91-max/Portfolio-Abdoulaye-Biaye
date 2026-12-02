-- Admin-editable portfolio content. No initial content is imported here.

create table public.profil_portfolio (
  singleton boolean primary key default true check (singleton),
  nom text,
  titre text,
  accroche text,
  presentation text,
  email text,
  whatsapp text,
  cv_chemin text,
  photo_confirmee boolean not null default false,
  statut text not null default 'brouillon' check (statut in ('brouillon', 'publie')),
  modifie_le timestamptz not null default now()
);

create table public.competences_portfolio (
  id uuid primary key default gen_random_uuid(),
  nom text not null check (char_length(trim(nom)) between 1 and 120),
  categorie text not null check (char_length(trim(categorie)) between 1 and 80),
  niveau smallint check (niveau between 1 and 5),
  ordre integer not null default 0,
  statut text not null default 'brouillon' check (statut in ('brouillon', 'publie', 'archive')),
  cree_le timestamptz not null default now(),
  modifie_le timestamptz not null default now()
);

create table public.projets_portfolio (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  titre text not null check (char_length(trim(titre)) between 1 and 160),
  description_courte text not null check (char_length(trim(description_courte)) between 1 and 320),
  description text,
  technologies text[] not null default '{}',
  url_demo text check (url_demo is null or url_demo ~ '^https?://'),
  url_code text check (url_code is null or url_code ~ '^https?://'),
  ordre integer not null default 0,
  statut text not null default 'brouillon' check (statut in ('brouillon', 'publie', 'archive')),
  cree_le timestamptz not null default now(),
  modifie_le timestamptz not null default now()
);

create table public.experiences_portfolio (
  id uuid primary key default gen_random_uuid(),
  poste text not null check (char_length(trim(poste)) between 1 and 160),
  organisation text not null check (char_length(trim(organisation)) between 1 and 160),
  description text,
  debut date,
  fin date,
  en_cours boolean not null default false,
  ordre integer not null default 0,
  statut text not null default 'brouillon' check (statut in ('brouillon', 'publie', 'archive')),
  cree_le timestamptz not null default now(),
  modifie_le timestamptz not null default now(),
  check (fin is null or debut is null or fin >= debut),
  check (not en_cours or fin is null)
);

create table public.liens_sociaux_portfolio (
  id uuid primary key default gen_random_uuid(),
  plateforme text not null check (char_length(trim(plateforme)) between 1 and 80),
  libelle text not null check (char_length(trim(libelle)) between 1 and 120),
  url text not null check (url ~ '^https?://'),
  ordre integer not null default 0,
  statut text not null default 'brouillon' check (statut in ('brouillon', 'publie', 'archive')),
  cree_le timestamptz not null default now(),
  modifie_le timestamptz not null default now()
);

create table public.apparence_portfolio (
  singleton boolean primary key default true check (singleton),
  theme_initial text not null default 'clair' check (theme_initial in ('clair', 'sombre')),
  modifie_le timestamptz not null default now()
);

create table public.seo_portfolio (
  singleton boolean primary key default true check (singleton),
  titre text check (titre is null or char_length(titre) <= 70),
  description text check (description is null or char_length(description) <= 180),
  image_og_chemin text,
  modifie_le timestamptz not null default now()
);

create index competences_portfolio_public_idx
  on public.competences_portfolio (ordre, nom) where statut = 'publie';
create index projets_portfolio_public_idx
  on public.projets_portfolio (ordre, cree_le desc) where statut = 'publie';
create index experiences_portfolio_public_idx
  on public.experiences_portfolio (ordre, debut desc) where statut = 'publie';
create index liens_sociaux_portfolio_public_idx
  on public.liens_sociaux_portfolio (ordre) where statut = 'publie';

alter table public.profil_portfolio enable row level security;
alter table public.competences_portfolio enable row level security;
alter table public.projets_portfolio enable row level security;
alter table public.experiences_portfolio enable row level security;
alter table public.liens_sociaux_portfolio enable row level security;
alter table public.apparence_portfolio enable row level security;
alter table public.seo_portfolio enable row level security;

revoke all on public.profil_portfolio, public.competences_portfolio,
  public.projets_portfolio, public.experiences_portfolio,
  public.liens_sociaux_portfolio, public.apparence_portfolio,
  public.seo_portfolio from public, anon, authenticated;
grant select on public.profil_portfolio, public.competences_portfolio,
  public.projets_portfolio, public.experiences_portfolio,
  public.liens_sociaux_portfolio, public.apparence_portfolio,
  public.seo_portfolio to anon, authenticated;
grant all on public.profil_portfolio, public.competences_portfolio,
  public.projets_portfolio, public.experiences_portfolio,
  public.liens_sociaux_portfolio, public.apparence_portfolio,
  public.seo_portfolio to service_role;

create policy "Public can read published portfolio profile"
  on public.profil_portfolio for select to anon, authenticated using (statut = 'publie');
create policy "Public can read published portfolio skills"
  on public.competences_portfolio for select to anon, authenticated using (statut = 'publie');
create policy "Public can read published portfolio projects"
  on public.projets_portfolio for select to anon, authenticated using (statut = 'publie');
create policy "Public can read published portfolio experiences"
  on public.experiences_portfolio for select to anon, authenticated using (statut = 'publie');
create policy "Public can read published portfolio social links"
  on public.liens_sociaux_portfolio for select to anon, authenticated using (statut = 'publie');
create policy "Public can read portfolio appearance"
  on public.apparence_portfolio for select to anon, authenticated using (true);
create policy "Public can read portfolio SEO"
  on public.seo_portfolio for select to anon, authenticated using (true);
