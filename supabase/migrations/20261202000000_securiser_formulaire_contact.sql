-- La table contact_messages existe déjà : on conserve ses données et son schéma.
alter table public.contact_messages enable row level security;

-- Seul le serveur pourra désormais insérer les messages du formulaire.
do $$
declare
  politique record;
begin
  for politique in
    select policyname
    from pg_catalog.pg_policies
    where schemaname = 'public'
      and tablename = 'contact_messages'
      and cmd = 'INSERT'
      and roles && array['anon', 'public']::name[]
  loop
    execute format('drop policy if exists %I on public.contact_messages', politique.policyname);
  end loop;
end;
$$;

revoke insert on public.contact_messages from public, anon, authenticated;
grant insert on public.contact_messages to service_role;

-- Limiteur atomique partagé entre les instances du serveur Next.js.
create table if not exists public.limites_contact (
  empreinte_ip text not null,
  debut_fenetre timestamptz not null,
  nombre_envois integer not null default 0,
  primary key (empreinte_ip, debut_fenetre)
);

create index if not exists limites_contact_debut_fenetre_idx
  on public.limites_contact (debut_fenetre);

alter table public.limites_contact enable row level security;
revoke all on public.limites_contact from public, anon, authenticated;
grant all on public.limites_contact to service_role;

create or replace function public.limiter_envoi_contact(
  p_empreinte_ip text,
  p_debut_fenetre timestamptz,
  p_limite integer
)
returns boolean
language plpgsql
set search_path = ''
as $$
declare
  nombre_actuel integer;
begin
  if p_empreinte_ip is null
     or pg_catalog.length(p_empreinte_ip) <> 64
     or p_debut_fenetre is null
     or p_limite is null
     or p_limite < 1
     or p_limite > 100 then
    return false;
  end if;

  delete from public.limites_contact
  where debut_fenetre < pg_catalog.now() - interval '24 hours';

  insert into public.limites_contact as cible (empreinte_ip, debut_fenetre, nombre_envois)
  values (p_empreinte_ip, p_debut_fenetre, 1)
  on conflict (empreinte_ip, debut_fenetre)
  do update set nombre_envois = cible.nombre_envois + 1
  where cible.nombre_envois < p_limite
  returning nombre_envois into nombre_actuel;

  return nombre_actuel is not null;
end;
$$;

revoke all on function public.limiter_envoi_contact(text, timestamptz, integer) from public, anon, authenticated;
grant execute on function public.limiter_envoi_contact(text, timestamptz, integer) to service_role;
