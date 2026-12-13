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


-- ======================================================================
-- Admin area (/admin): sign in with Supabase Auth to read messages and
-- inquiries and to edit the consulting services. Safe to re-run.
-- ======================================================================

-- Who counts as an admin. Add yourself after creating your login
-- (Dashboard → Authentication → Users → Add user):
--   insert into public.admins (user_id)
--   select id from auth.users where email = 'you@example.com'
--   on conflict do nothing;
create table if not exists public.admins (
  user_id     uuid primary key references auth.users (id) on delete cascade,
  created_at  timestamptz not null default now()
);
alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- Contact messages: admins can read them, mark them read and delete them.
drop policy if exists "Admins can read messages" on public.contact_messages;
create policy "Admins can read messages" on public.contact_messages
  for select to authenticated using (public.is_admin());
drop policy if exists "Admins can mark messages read" on public.contact_messages;
create policy "Admins can mark messages read" on public.contact_messages
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Admins can delete messages" on public.contact_messages;
create policy "Admins can delete messages" on public.contact_messages
  for delete to authenticated using (public.is_admin());
grant select, delete on public.contact_messages to authenticated;
grant update (read) on public.contact_messages to authenticated;

-- Consulting inquiries from the /consulting form.
create table if not exists public.consulting_inquiries (
  id            bigint generated always as identity primary key,
  created_at    timestamptz not null default now(),
  name          text not null check (char_length(name) between 1 and 120),
  email         text not null check (char_length(email) between 3 and 254 and email like '%@%'),
  organization  text not null default '' check (char_length(organization) <= 120),
  service       text not null check (char_length(service) between 1 and 120),
  budget        text not null default '' check (char_length(budget) <= 60),
  timeline      text not null default '' check (char_length(timeline) <= 120),
  details       text not null check (char_length(details) between 1 and 4500),
  read          boolean not null default false
);
alter table public.consulting_inquiries enable row level security;
drop policy if exists "Anyone can send an inquiry" on public.consulting_inquiries;
create policy "Anyone can send an inquiry" on public.consulting_inquiries
  for insert to anon, authenticated with check (read = false);
drop policy if exists "Admins can read inquiries" on public.consulting_inquiries;
create policy "Admins can read inquiries" on public.consulting_inquiries
  for select to authenticated using (public.is_admin());
drop policy if exists "Admins can mark inquiries read" on public.consulting_inquiries;
create policy "Admins can mark inquiries read" on public.consulting_inquiries
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Admins can delete inquiries" on public.consulting_inquiries;
create policy "Admins can delete inquiries" on public.consulting_inquiries
  for delete to authenticated using (public.is_admin());
revoke all on public.consulting_inquiries from anon, authenticated;
grant insert (name, email, organization, service, budget, timeline, details) on public.consulting_inquiries to anon, authenticated;
grant select, delete on public.consulting_inquiries to authenticated;
grant update (read) on public.consulting_inquiries to authenticated;

-- Consulting services shown on /consulting. Everyone sees the published
-- ones; admins see all of them and can add, edit, reorder and delete.
create table if not exists public.consulting_services (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  position    integer not null default 0,
  title       text not null check (char_length(title) between 1 and 80),
  icon        text not null default 'briefcase' check (char_length(icon) between 1 and 40),
  price       text check (price is null or char_length(price) between 1 and 40),
  summary     text not null check (char_length(summary) between 1 and 400),
  points      text[] not null default '{}' check (cardinality(points) <= 5),
  published   boolean not null default true
);
alter table public.consulting_services enable row level security;
drop policy if exists "Anyone can see published services" on public.consulting_services;
create policy "Anyone can see published services" on public.consulting_services
  for select to anon, authenticated using (published or public.is_admin());
drop policy if exists "Admins can add services" on public.consulting_services;
create policy "Admins can add services" on public.consulting_services
  for insert to authenticated with check (public.is_admin());
drop policy if exists "Admins can edit services" on public.consulting_services;
create policy "Admins can edit services" on public.consulting_services
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Admins can delete services" on public.consulting_services;
create policy "Admins can delete services" on public.consulting_services
  for delete to authenticated using (public.is_admin());
revoke all on public.consulting_services from anon, authenticated;
grant select on public.consulting_services to anon, authenticated;
grant insert, update, delete on public.consulting_services to authenticated;

-- Starting services (only when the table is empty).
insert into public.consulting_services (position, title, icon, summary, points)
select * from (values
  (1, 'IT Support & Troubleshooting', 'monitor',
   'Slow, broken or misbehaving computers: I find the hardware or software problem and fix it.',
   array['Hardware & software fixes', 'OS setup & installs', 'Maintenance & diagnostics']),
  (2, 'Network Setup', 'wifi',
   'Getting Wi-Fi, LAN connections and network printers working, and keeping them working, at home, in the office or in a lab.',
   array['Wi-Fi & LAN', 'Network printers', 'Connection troubleshooting']),
  (3, 'Business Websites', 'globe',
   'Mobile-friendly websites for shops and small businesses, with an enquiry form that reaches you where you already chat.',
   array['Works on any phone', 'Enquiry & contact forms', 'Hosted and live']),
  (4, 'Web Systems', 'layout',
   'Custom web apps for requests, bookings and records, with logins, a database and an admin side, like CertiChain.',
   array['Logins & user roles', 'Database & admin dashboard', 'Payments & email notices']),
  (5, 'NFC / QR Business Cards', 'nfc',
   'Tap-or-scan cards that open your profile and save your contact in one step. Edit your details any time without reprinting.',
   array['NFC & QR', 'Save to contacts', 'Editable anytime']),
  (6, 'Mobile & Desktop Apps', 'smartphone',
   'Android apps from idea to installable APK, like FindIt for campus lost-and-found, plus Windows builds when you need them.',
   array['Android apps', 'Login & cloud data', 'Windows desktop'])
) as v (position, title, icon, summary, points)
where not exists (select 1 from public.consulting_services);
