-- AHMEDKO DELIVERY — menu for Shawarma Mahmoud and Hani
-- Transcribed from the two menu photos supplied in chat.
-- No prices were visible in the photos, so every price is intentionally NULL.
-- Safe to run repeatedly: preserves existing store details and avoids duplicate categories/products.

begin;

-- The app supports products whose price is not set yet ("السعر عند التواصل").
-- The live database currently has products.price marked NOT NULL, so align it
-- with the catalog schema before inserting menu items with unknown prices.
alter table public.products
  alter column price drop not null;

do $menu$
declare
  v_store_id uuid;
begin
  select id into v_store_id
  from public.stores
  where lower(trim(store_name)) in (
    lower('مطعم شاورما محمود وهاني'),
    lower('شاورما محمود وهاني'),
    lower('مطعم محمود وهاني')
  )
  or (
    lower(trim(store_name)) like '%محمود%'
    and lower(trim(store_name)) like '%هاني%'
  )
  order by case
    when lower(trim(store_name)) = lower('مطعم شاورما محمود وهاني') then 0
    else 1
  end
  limit 1;

  if v_store_id is null then
    insert into public.stores (
      store_name, contact_name, phone, address, store_type, is_active
    ) values (
      'مطعم شاورما محمود وهاني', '', '', '', 'restaurant', true
    )
    returning id into v_store_id;
  else
    update public.stores
       set store_name = 'مطعم شاورما محمود وهاني',
           store_type = 'restaurant',
           is_active = true
     where id = v_store_id;
  end if;

  -- Update existing categories first, then insert only missing ones.
  update public.product_categories
     set is_active = true
   where store_id = v_store_id
     and name in ('الفرشوحة', 'الفينو', 'المشروبات', 'الوجبات', 'السلطات', 'الصوصات');

  insert into public.product_categories (store_id, name, is_active)
  select v_store_id, x.category_name, true
  from (values
    ('الفرشوحة'),
    ('الفينو'),
    ('المشروبات'),
    ('الوجبات'),
    ('السلطات'),
    ('الصوصات')
  ) as x(category_name)
  where not exists (
    select 1
    from public.product_categories c
    where c.store_id = v_store_id
      and c.name = x.category_name
  );

  insert into public.products (store_id, category_id, name, description, price, is_available)
  select v_store_id, c.id, x.product_name, null, null, true
  from (values
    ('الفرشوحة','عادي'),
    ('الفرشوحة','دبل عادي'),
    ('الفرشوحة','دبل شاورما'),
    ('الفرشوحة','دبل دبل'),
    ('الفرشوحة','صاروخ'),
    ('الفرشوحة','فرشوحة مندي'),
    ('الفرشوحة','بيتا'),
    ('الفرشوحة','فرشوحة محمود وهاني'),

    ('الفينو','ببجي'),
    ('الفينو','ببجي بالجبنة والزيتون'),
    ('الفينو','فينو فرنسي'),
    ('الفينو','فينو فرنسي بالجبنة والزيتون'),

    ('المشروبات','مشروبات غازية'),
    ('المشروبات','مياه معدنية'),

    ('الوجبات','سوري'),
    ('الوجبات','صفيحة مثلثات'),
    ('الوجبات','صفيحة بالجبنة والزيتون'),
    ('الوجبات','أساور'),
    ('الوجبات','أساور بالجبنة'),
    ('الوجبات','وجبة نابلسي'),
    ('الوجبات','وجبة لشخص'),
    ('الوجبات','وجبة لشخصين'),
    ('الوجبات','وجبة عرسان'),
    ('الوجبات','كيك شاورما'),

    ('السلطات','ذرة'),
    ('السلطات','ملفوف أحمر'),
    ('السلطات','تركية'),

    ('الصوصات','ثومية'),
    ('الصوصات','بيكانتي')
  ) as x(category_name, product_name)
  join public.product_categories c
    on c.store_id = v_store_id
   and c.name = x.category_name
  where not exists (
    select 1
    from public.products p
    where p.store_id = v_store_id
      and lower(trim(p.name)) = lower(trim(x.product_name))
  );
end
$menu$;

notify pgrst, 'reload schema';
commit;

-- Verification: should show 6 categories and 29 menu items.
select s.store_name,
       count(distinct c.id) filter (where c.is_active) as active_categories,
       (select count(*) from public.products p
         where p.store_id = s.id and p.is_available) as available_products,
       (select count(*) from public.products p
         where p.store_id = s.id and p.is_available and p.price is null) as items_without_prices
from public.stores s
left join public.product_categories c on c.store_id = s.id
where s.store_name = 'مطعم شاورما محمود وهاني'
group by s.id, s.store_name;
