-- À appliquer seulement après avoir déployé et vérifié /api/contact.
drop policy if exists "Visitors can send contact messages"
  on public.contact_messages;

revoke insert on table public.contact_messages from anon;
