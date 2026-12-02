alter table public.experiences
  add column type text not null default 'experience'
  check (type in ('experience', 'formation'));
