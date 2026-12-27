-- Extend internal partner candidate categories beyond food businesses.
alter table public.store_catalog_candidates drop constraint if exists store_catalog_candidates_business_type_check;
alter table public.store_catalog_candidates add constraint store_catalog_candidates_business_type_check
check (business_type in ('restaurant','cafe','sweets','bakery','food_court','mall','supermarket','retail'));
