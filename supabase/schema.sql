-- =====================================================================
-- Portfolio Admin Schema + Strict Owner-Only Row Level Security (RLS)
-- Chạy toàn bộ script này trong Supabase Dashboard -> SQL Editor -> Run
-- =====================================================================

-- 1. Bảng dự án (Projects)
create table if not exists public.portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  sort_order int not null default 0,
  is_visible boolean not null default true,
  name text not null,
  mark text not null default 'P',
  tags text[] not null default '{}',
  url text not null default '',
  sources jsonb not null default '[]'::jsonb,
  meta_vi text not null default '',
  meta_en text not null default '',
  description_vi text not null default '',
  description_en text not null default '',
  details_vi text[] not null default '{}',
  details_en text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Bảng nội dung tổng thể (Hero, Experience, Skills, About, Contact, Resume)
create table if not exists public.portfolio_site_data (
  id text primary key default 'main',
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 3. Bật RLS & cấp quyền Data API cho anon / authenticated
grant usage on schema public to anon, authenticated;
grant select on public.portfolio_projects to anon, authenticated;
grant insert, update, delete on public.portfolio_projects to authenticated;
grant select on public.portfolio_site_data to anon, authenticated;
grant insert, update, delete on public.portfolio_site_data to authenticated;

alter table public.portfolio_projects enable row level security;
alter table public.portfolio_site_data enable row level security;

-- 4. Helper kiểm tra đúng email chủ sở hữu
-- LƯU Ý: Đổi email nếu bạn dùng email khác để đăng nhập Supabase Auth
create or replace function public.is_portfolio_owner()
returns boolean
language sql
stable
as $$
  select coalesce((auth.jwt() ->> 'email') = 'tantainguyen5342@gmail.com', false);
$$;

-- 5. Chính sách đọc (Public chỉ xem được dự án đang bật hiển thị; Admin xem được tất cả)
drop policy if exists "Public read visible projects" on public.portfolio_projects;
create policy "Public read visible projects"
  on public.portfolio_projects
  for select
  using (is_visible = true or public.is_portfolio_owner());

drop policy if exists "Owner insert projects" on public.portfolio_projects;
create policy "Owner insert projects"
  on public.portfolio_projects
  for insert
  with check (public.is_portfolio_owner());

drop policy if exists "Owner update projects" on public.portfolio_projects;
create policy "Owner update projects"
  on public.portfolio_projects
  for update
  using (public.is_portfolio_owner())
  with check (public.is_portfolio_owner());

drop policy if exists "Owner delete projects" on public.portfolio_projects;
create policy "Owner delete projects"
  on public.portfolio_projects
  for delete
  using (public.is_portfolio_owner());

-- Site data policies
drop policy if exists "Public read site data" on public.portfolio_site_data;
create policy "Public read site data"
  on public.portfolio_site_data
  for select
  using (true);

drop policy if exists "Owner insert site data" on public.portfolio_site_data;
create policy "Owner insert site data"
  on public.portfolio_site_data
  for insert
  with check (public.is_portfolio_owner());

drop policy if exists "Owner update site data" on public.portfolio_site_data;
create policy "Owner update site data"
  on public.portfolio_site_data
  for update
  using (public.is_portfolio_owner())
  with check (public.is_portfolio_owner());

drop policy if exists "Owner delete site data" on public.portfolio_site_data;
create policy "Owner delete site data"
  on public.portfolio_site_data
  for delete
  using (public.is_portfolio_owner());

-- 6. Bucket Storage cho CV PDF & tài nguyên
insert into storage.buckets (id, name, public)
values ('portfolio-assets', 'portfolio-assets', true)
on conflict (id) do nothing;

drop policy if exists "Public read portfolio assets" on storage.objects;
create policy "Public read portfolio assets"
  on storage.objects
  for select
  using (bucket_id = 'portfolio-assets');

drop policy if exists "Owner upload portfolio assets" on storage.objects;
create policy "Owner upload portfolio assets"
  on storage.objects
  for insert
  with check (bucket_id = 'portfolio-assets' and public.is_portfolio_owner());

drop policy if exists "Owner update portfolio assets" on storage.objects;
create policy "Owner update portfolio assets"
  on storage.objects
  for update
  using (bucket_id = 'portfolio-assets' and public.is_portfolio_owner());

drop policy if exists "Owner delete portfolio assets" on storage.objects;
create policy "Owner delete portfolio assets"
  on storage.objects
  for delete
  using (bucket_id = 'portfolio-assets' and public.is_portfolio_owner());
