alter table public.profil
  add column if not exists nom_en text,
  add column if not exists titre_en text,
  add column if not exists accroche_en text,
  add column if not exists presentation_en text;

alter table public.competences
  add column if not exists nom_en text,
  add column if not exists categorie_en text;

alter table public.projets
  add column if not exists titre_en text,
  add column if not exists description_courte_en text,
  add column if not exists description_en text,
  add column if not exists technologies_en text[];

alter table public.experiences
  add column if not exists poste_en text,
  add column if not exists organisation_en text,
  add column if not exists description_en text;

alter table public.liens_sociaux
  add column if not exists plateforme_en text,
  add column if not exists libelle_en text;

alter table public.seo
  add column if not exists titre_en text,
  add column if not exists description_en text;