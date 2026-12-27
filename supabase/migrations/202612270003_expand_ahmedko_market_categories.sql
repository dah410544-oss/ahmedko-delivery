alter table public.store_catalog_candidates
  drop constraint if exists store_catalog_candidates_business_type_check;

alter table public.store_catalog_candidates
  add constraint store_catalog_candidates_business_type_check
  check (business_type = any (array[
    'restaurant','cafe','sweets','bakery','food_court','mall','supermarket','retail',
    'pharmacy','shoes','clothing','electronics','home','seafood','spices','services',
    'produce','store','grocery','market','toys','books','beauty','sports','automotive','pet_supplies'
  ]::text[]));

comment on constraint store_catalog_candidates_business_type_check on public.store_catalog_candidates
  is 'Supported AHMEDKO marketplace business categories; candidates remain unpublished until owner verification and image permission.';

update public.stores
set store_type = case
  when coalesce(store_type,'') <> '' then store_type
  when store_name ~* '(مسمكة|سمك|بحري)' then 'seafood'
  when store_name ~* '(مطعم|مطبخ|شاورما|الشيف|التايلندي)' then 'restaurant'
  when store_name ~* '(حلويات|جلاسيه|كنافة|بقلاوة)' then 'sweets'
  when store_name ~* '(مخبز|مخبوزات|معجنات)' then 'bakery'
  when store_name ~* '(سوبر ?ماركت|بقالة|مواد غذائية)' then 'supermarket'
  when store_name ~* '(صيدلية|صيدليات)' then 'pharmacy'
  when store_name ~* '(أحذية|شوز|shoes)' then 'shoes'
  when store_name ~* '(ملابس|فاشن|fashion)' then 'clothing'
  when store_name ~* '(مول|mall)' then 'mall'
  when store_name ~* '(موبايل|كمبيوتر|إلكترونيات)' then 'electronics'
  when store_name ~* '(عطارة|توابل|بهارات)' then 'spices'
  when store_name ~* '(خضار|فواكه)' then 'produce'
  else store_type
end
where store_type is null;
