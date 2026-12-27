-- Internal partner onboarding queue. These records are not customer-visible.
create table if not exists public.store_catalog_candidates (
  id uuid primary key default gen_random_uuid(),
  candidate_name text not null,
  business_type text not null check (business_type in ('restaurant','cafe','sweets','bakery','food_court','mall','supermarket','retail')),
  city text not null default 'غزة',
  area text,
  phone text,
  instagram_url text,
  facebook_url text,
  tiktok_url text,
  website_url text,
  menu_url text,
  source_url text not null,
  price_notes text,
  last_activity_date date,
  verification_status text not null default 'pending_owner_confirmation'
    check (verification_status in ('pending_owner_confirmation','needs_current_status_check','approved','rejected')),
  cover_image_url text,
  image_permission_status text not null default 'not_requested'
    check (image_permission_status in ('not_requested','permission_requested','permission_granted','owner_supplied')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by uuid references auth.users(id) on delete set null
);

create unique index if not exists store_catalog_candidates_name_city_uq
  on public.store_catalog_candidates (lower(candidate_name), lower(city));
create index if not exists store_catalog_candidates_created_by_idx
  on public.store_catalog_candidates (created_by);

alter table public.store_catalog_candidates enable row level security;
revoke all on public.store_catalog_candidates from anon;
grant select, insert, update, delete on public.store_catalog_candidates to authenticated;

drop policy if exists "Admins manage store catalog candidates" on public.store_catalog_candidates;
create policy "Admins manage store catalog candidates"
  on public.store_catalog_candidates
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

comment on table public.store_catalog_candidates is
  'Internal onboarding queue only. Not customer-visible until owner verification, image permission, and menu/price checks are complete.';
