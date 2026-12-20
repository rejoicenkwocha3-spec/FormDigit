-- FormDigit database schema. Run once in Supabase → SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text, full_name text, company text,
  plan text not null default 'trial' check (plan in ('trial','starter','professional','business')),
  stripe_customer_id text, plan_updated_at timestamptz,
  review_threshold numeric not null default 0.85,
  created_at timestamptz not null default now()
);
create table if not exists public.doc_types (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null, fields text[] not null default '{}', table_name text not null default '',
  created_at timestamptz not null default now()
);
create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  file_name text not null, storage_path text not null, mime_type text, size_bytes bigint,
  doc_type text, status text not null default 'uploaded' check (status in ('uploaded','processing','approved','needs_review','failed')),
  confidence numeric, extracted jsonb not null default '{}'::jsonb, tables jsonb not null default '[]'::jsonb,
  issues jsonb not null default '[]'::jsonb, error text,
  auto_approved boolean not null default false,
  reviewed_at timestamptz, created_at timestamptz not null default now(), processed_at timestamptz
);
create index if not exists documents_user_created on public.documents(user_id, created_at desc);
create table if not exists public.review_edits (
  id uuid primary key default gen_random_uuid(),
  document_id uuid not null references public.documents(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  field text not null, old_value text, new_value text, created_at timestamptz not null default now()
);
create table if not exists public.usage_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  document_id uuid, kind text not null default 'process', created_at timestamptz not null default now()
);
create index if not exists usage_user_created on public.usage_events(user_id, created_at desc);
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null, body text, read boolean not null default false, created_at timestamptz not null default now()
);
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  stripe_session_id text unique not null, amount_total integer, currency text, plan text, email text,
  created_at timestamptz not null default now()
);
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  first_name text not null, last_name text not null, email text not null, phone text, company text not null,
  industry text, message text, marketing_consent boolean default false, created_at timestamptz not null default now()
);

-- New-user trigger
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles(id, email, full_name, company)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'company')
  on conflict (id) do nothing;
  insert into public.notifications(user_id, title, body) values (new.id, 'Welcome to FormDigit', 'Your free trial includes 10 documents. Upload a file to get started.');
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Row level security
alter table public.profiles enable row level security;
alter table public.doc_types enable row level security;
alter table public.documents enable row level security;
alter table public.review_edits enable row level security;
alter table public.usage_events enable row level security;
alter table public.notifications enable row level security;
alter table public.payments enable row level security;
alter table public.leads enable row level security;

-- Profiles: owner can read, and update only harmless columns (plan is changed ONLY by the server/webhook)
create policy "profile read own" on public.profiles for select using (auth.uid() = id);
create policy "profile update own" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
revoke update on public.profiles from authenticated, anon;
grant update (full_name, company, review_threshold) on public.profiles to authenticated;

create policy "types all own" on public.doc_types for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "docs all own" on public.documents for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "edits read own" on public.review_edits for select using (auth.uid() = user_id);
create policy "edits insert own" on public.review_edits for insert with check (auth.uid() = user_id);
create policy "usage read own" on public.usage_events for select using (auth.uid() = user_id);
create policy "usage insert own" on public.usage_events for insert with check (auth.uid() = user_id);
create policy "notif read own" on public.notifications for select using (auth.uid() = user_id);
create policy "notif update own" on public.notifications for update using (auth.uid() = user_id);
create policy "notif delete own" on public.notifications for delete using (auth.uid() = user_id);
create policy "notif insert own" on public.notifications for insert with check (auth.uid() = user_id);
create policy "payments read own" on public.payments for select using (auth.uid() = user_id);
-- Leads: anyone may submit; nobody can read through the public API.
create policy "leads insert anyone" on public.leads for insert to anon, authenticated with check (true);

-- Storage bucket for uploaded documents (private) with per-user folders
insert into storage.buckets (id, name, public, file_size_limit) values ('documents','documents', false, 15728640)
on conflict (id) do nothing;
create policy "storage read own" on storage.objects for select to authenticated using (bucket_id = 'documents' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "storage insert own" on storage.objects for insert to authenticated with check (bucket_id = 'documents' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "storage delete own" on storage.objects for delete to authenticated using (bucket_id = 'documents' and (storage.foldername(name))[1] = auth.uid()::text);
