-- Tabun Hatzoani bakery site: schema tabun_hatzoani in "LumOU DB". Run once in the Supabase SQL editor. Safe to re-run.
-- Public: read active products + settings. Only LumOriUriya@gmail.com can write (RLS).
-- After running: Project Settings → API → "Exposed schemas" must include tabun_hatzoani.
-- Until the products table has rows, the site shows its built-in menu (data.js).

create schema if not exists tabun_hatzoani;

create table if not exists tabun_hatzoani.products (
  id          bigint generated always as identity primary key,
  name        text not null,                      -- Hebrew (source language)
  category    text not null default 'sambusak' check (category in ('sambusak','pastries','breads','cakes','platters')),
  price       integer check (price is null or price >= 0),   -- optional
  "desc"      text not null default '',
  name_en text not null default '', desc_en text not null default '',
  name_ru text not null default '', desc_ru text not null default '',
  name_ar text not null default '', desc_ar text not null default '',
  images      text[] not null default '{}',
  sort        integer not null default 0,
  active      boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
alter table tabun_hatzoani.products enable row level security;
drop policy if exists "public read active" on tabun_hatzoani.products;
create policy "public read active" on tabun_hatzoani.products for select to anon, authenticated
  using (active or lower(auth.jwt() ->> 'email') = 'lumoriuriya@gmail.com');
drop policy if exists "lumou admin write" on tabun_hatzoani.products;
create policy "lumou admin write" on tabun_hatzoani.products for all to authenticated
  using (lower(auth.jwt() ->> 'email') = 'lumoriuriya@gmail.com')
  with check (lower(auth.jwt() ->> 'email') = 'lumoriuriya@gmail.com');

create table if not exists tabun_hatzoani.settings (
  id          smallint primary key default 1 check (id = 1),
  data        jsonb not null default '{}'::jsonb,
  updated_at  timestamptz not null default now()
);
alter table tabun_hatzoani.settings enable row level security;
drop policy if exists "public read" on tabun_hatzoani.settings;
create policy "public read" on tabun_hatzoani.settings for select to anon, authenticated using (true);
drop policy if exists "lumou admin write" on tabun_hatzoani.settings;
create policy "lumou admin write" on tabun_hatzoani.settings for all to authenticated
  using (lower(auth.jwt() ->> 'email') = 'lumoriuriya@gmail.com')
  with check (lower(auth.jwt() ->> 'email') = 'lumoriuriya@gmail.com');

grant usage on schema tabun_hatzoani to anon, authenticated;
grant select on tabun_hatzoani.products, tabun_hatzoani.settings to anon;
grant select, insert, update, delete on tabun_hatzoani.products to authenticated;
grant select, insert, update on tabun_hatzoani.settings to authenticated;
grant usage on all sequences in schema tabun_hatzoani to authenticated;

-- photo bucket: public read, admin-only write
insert into storage.buckets (id, name, public) values ('tabun-hatzoani', 'tabun-hatzoani', true) on conflict (id) do nothing;
drop policy if exists "tabun admin select" on storage.objects;
drop policy if exists "tabun admin insert" on storage.objects;
drop policy if exists "tabun admin update" on storage.objects;
drop policy if exists "tabun admin delete" on storage.objects;
create policy "tabun admin select" on storage.objects for select to authenticated
  using (bucket_id = 'tabun-hatzoani' and lower(auth.jwt() ->> 'email') = 'lumoriuriya@gmail.com');
create policy "tabun admin insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'tabun-hatzoani' and lower(auth.jwt() ->> 'email') = 'lumoriuriya@gmail.com');
create policy "tabun admin update" on storage.objects for update to authenticated
  using (bucket_id = 'tabun-hatzoani' and lower(auth.jwt() ->> 'email') = 'lumoriuriya@gmail.com');
create policy "tabun admin delete" on storage.objects for delete to authenticated
  using (bucket_id = 'tabun-hatzoani' and lower(auth.jwt() ->> 'email') = 'lumoriuriya@gmail.com');

-- LumOU Hub landing page row
insert into lumou_hub.sites (id, sort, grp, title, subtitle, url, admin_url, image, image_fit, status) values
  ('tabun-hatzoani', 70, 'קונדיטוריה', 'טאבון הצועני', 'מאפייה · סרט גלילה על רקע סטודיו, 4 שפות, תפריט בניהול',
     'https://lumoriuriya.github.io/TabunHatzoani/',
     'https://lumoriuriya.github.io/TabunHatzoani/admin.html',
     'https://lumoriuriya.github.io/TabunHatzoani/img/menu/platter.webp', 'cover', 'POC')
on conflict (id) do update set
  sort = excluded.sort, grp = excluded.grp, title = excluded.title, subtitle = excluded.subtitle,
  url = excluded.url, admin_url = excluded.admin_url, image = excluded.image,
  image_fit = excluded.image_fit, status = excluded.status;

notify pgrst, 'reload schema';
