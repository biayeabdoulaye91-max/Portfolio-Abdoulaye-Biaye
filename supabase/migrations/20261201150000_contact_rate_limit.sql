create schema if not exists private;

revoke all on schema private from public, anon, authenticated;
grant usage on schema private to service_role;

create table if not exists private.limites_contact (
  id uuid primary key default gen_random_uuid(),
  empreinte_ip text not null check (empreinte_ip ~ '^[0-9a-f]{64}$'),
  envoye_le timestamptz not null default now()
);

alter table private.limites_contact enable row level security;
revoke all on table private.limites_contact from public, anon, authenticated;
grant select, insert, delete on table private.limites_contact to service_role;

create index if not exists limites_contact_empreinte_envoye_idx
  on private.limites_contact (empreinte_ip, envoye_le desc);

create or replace function public.autoriser_envoi_contact(p_empreintes text[])
returns boolean
language plpgsql
security definer
set search_path = pg_catalog, private
as $$
declare
  v_empreinte text;
  v_nombre_envois integer;
begin
  if coalesce(array_length(p_empreintes, 1), 0) < 1
     or array_length(p_empreintes, 1) > 2
     or exists (
       select 1
       from unnest(p_empreintes) as valeurs(empreinte)
       where empreinte !~ '^[0-9a-f]{64}$'
     ) then
    raise exception 'Invalid contact rate-limit input';
  end if;

  -- Verrouille les empreintes dans un ordre stable, y compris pendant une rotation HMAC.
  for v_empreinte in
    select distinct valeurs.empreinte
    from unnest(p_empreintes) as valeurs(empreinte)
    order by valeurs.empreinte
  loop
    perform pg_catalog.pg_advisory_xact_lock(
      pg_catalog.hashtextextended(v_empreinte, 0)
    );
  end loop;

  -- Purge opportuniste en petits lots; les lignes expirées ne comptent plus dans la limite.
  with lignes_expirees as (
    select id
    from private.limites_contact
    where envoye_le < pg_catalog.clock_timestamp() - interval '24 hours'
    order by envoye_le
    limit 500
  )
  delete from private.limites_contact as limites
  using lignes_expirees
  where limites.id = lignes_expirees.id;

  select count(*)::integer
  into v_nombre_envois
  from private.limites_contact
  where empreinte_ip = any(p_empreintes)
    and envoye_le > pg_catalog.clock_timestamp() - interval '60 minutes';

  if v_nombre_envois >= 5 then
    return false;
  end if;

  insert into private.limites_contact (empreinte_ip)
  values (p_empreintes[1]);

  return true;
end;
$$;

revoke all on function public.autoriser_envoi_contact(text[]) from public, anon, authenticated;
grant execute on function public.autoriser_envoi_contact(text[]) to service_role;
