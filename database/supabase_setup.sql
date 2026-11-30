-- Jalankan sekali di Supabase -> SQL Editor -> New Query -> Run

-- 1. Tabel penyimpan seluruh data portal (Mata Kuliah, Tugas, Materi)
create table if not exists public.portal_state (
  id text primary key,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.portal_state enable row level security;

drop policy if exists "portal_state_public_all" on public.portal_state;
create policy "portal_state_public_all"
  on public.portal_state
  for all
  to anon, authenticated
  using (true)
  with check (true);

-- 2. Bucket Storage publik untuk file PDF & Word yang diunggah dari web
insert into storage.buckets (id, name, public)
values ('portal-files', 'portal-files', true)
on conflict (id) do update set public = true;

drop policy if exists "portal_files_public_select" on storage.objects;
create policy "portal_files_public_select"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'portal-files');

drop policy if exists "portal_files_public_insert" on storage.objects;
create policy "portal_files_public_insert"
  on storage.objects for insert
  to anon, authenticated
  with check (bucket_id = 'portal-files');

drop policy if exists "portal_files_public_update" on storage.objects;
create policy "portal_files_public_update"
  on storage.objects for update
  to anon, authenticated
  using (bucket_id = 'portal-files')
  with check (bucket_id = 'portal-files');

drop policy if exists "portal_files_public_delete" on storage.objects;
create policy "portal_files_public_delete"
  on storage.objects for delete
  to anon, authenticated
  using (bucket_id = 'portal-files');
