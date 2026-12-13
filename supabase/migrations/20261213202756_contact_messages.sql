create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null constraint contact_messages_name_len check (char_length(name) between 1 and 120),
  email text not null constraint contact_messages_email_len check (
    char_length(email) <= 200
    and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  ),
  message text not null constraint contact_messages_message_len check (char_length(message) between 1 and 4000),
  locale text not null default 'es' constraint contact_messages_locale check (locale in ('es', 'en')),
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;

revoke all on table public.contact_messages from anon, authenticated;
grant insert on table public.contact_messages to anon, authenticated;

create policy contact_messages_insert
  on public.contact_messages
  for insert
  to anon, authenticated
  with check (true);
