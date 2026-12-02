alter table public.medias_portfolio
  drop constraint if exists medias_portfolio_emplacement_check;

alter table public.medias_portfolio
  add constraint medias_portfolio_emplacement_check
  check (
    emplacement in ('profil', 'welcome', 'ina-store', 'trouve-ton-activite')
    or emplacement ~ '^projet-[a-z0-9]+(-[a-z0-9]+)*$'
  );
