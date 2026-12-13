-- Run this once in Supabase: Dashboard → SQL Editor → New query → paste → Run.
-- Stores messages from the portfolio's contact form.

create table if not exists public.contact_messages (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 1 and 120),
  email       text not null check (char_length(email) between 3 and 254 and email like '%@%'),
  subject     text not null default '' check (char_length(subject) <= 200),
  message     text not null check (char_length(message) between 1 and 5000),
  read        boolean not null default false
);

alter table public.contact_messages enable row level security;

-- Visitors (anon key) may only INSERT. Nobody can read messages through the
-- public API; you read them in the Supabase dashboard (Table Editor).
drop policy if exists "Anyone can send a contact message" on public.contact_messages;
create policy "Anyone can send a contact message"
  on public.contact_messages
  for insert
  to anon, authenticated
  with check (read = false);

-- Only allow the anon role to touch the columns the form sends.
revoke all on public.contact_messages from anon, authenticated;
grant insert (name, email, subject, message) on public.contact_messages to anon, authenticated;
