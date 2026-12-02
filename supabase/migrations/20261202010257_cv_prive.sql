insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('portfolio-cv-prive', 'portfolio-cv-prive', false, 6000000, array['application/pdf'])
on conflict (id) do update set
  name = excluded.name,
  public = false,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;
