-- AHMEDKO DELIVERY — publish Snowinu menu into the live restaurant catalog.
-- Safe, additive and repeatable: preserves an existing Snowinu store and its contact details.
-- Run AFTER menu_catalog.sql in Supabase SQL Editor as project owner.
-- Prices are transcribed from the supplied menu photo; currency is ILS.

begin;

do $snowinu$
declare
  v_store_id uuid;
begin
  select id into v_store_id
  from public.stores
  where lower(trim(store_name)) in (
    lower('مطعم سنونو (SNOWINU)'),
    lower('SNOWINU Restaurant'),
    lower('سنونو')
  )
  order by case when lower(trim(store_name)) = lower('مطعم سنونو (SNOWINU)') then 0 else 1 end
  limit 1;

  if v_store_id is null then
    insert into public.stores (
      store_name, contact_name, phone, address, store_type, is_active
    ) values (
      'مطعم سنونو (SNOWINU)', '', '', '', 'restaurant', true
    )
    returning id into v_store_id;
  else
    update public.stores
       set store_name = 'مطعم سنونو (SNOWINU)',
           store_type = 'restaurant',
           is_active = true
     where id = v_store_id;
  end if;

  insert into public.product_categories (store_id, name, is_active)
  values
    (v_store_id, 'الشاورما', true),
    (v_store_id, 'سندويشات سنونو', true),
    (v_store_id, 'البرجر', true),
    (v_store_id, 'برجر الدجاج المقلي', true),
    (v_store_id, 'فرايز', true),
    (v_store_id, 'الصوصات', true),
    (v_store_id, 'السلطات / المقبلات', true),
    (v_store_id, 'وجبات', true)
  on conflict (store_id, name) do update set is_active = true;

  insert into public.products (store_id, category_id, name, description, price, is_available)
  select v_store_id, c.id, x.product_name, null, x.price, true
  from (values
    ('الشاورما','فرشوحة شاورما',25::numeric),
    ('الشاورما','شاورما دبل',27::numeric),
    ('الشاورما','شاورما دبل لحم',35::numeric),
    ('الشاورما','مكس مسحب شاورما',45::numeric),
    ('الشاورما','صفيحة شاورما',40::numeric),
    ('الشاورما','شاورما سوري',35::numeric),
    ('الشاورما','شاورما عربي',40::numeric),
    ('الشاورما','بوكس المشاركة 3 أفراد',120::numeric),

    ('سندويشات سنونو','بطاطا',55::numeric),
    ('سندويشات سنونو','بيج سنونو',55::numeric),
    ('سندويشات سنونو','نوك أوت',55::numeric),
    ('سندويشات سنونو','تشيكن رول مقلي / مشوي',40::numeric),

    ('البرجر','كلاسيك برجر',45::numeric),
    ('البرجر','تشيزي برجر',50::numeric),
    ('البرجر','ماشوروم برجر',50::numeric),
    ('البرجر','دبل برجر',58::numeric),

    ('برجر الدجاج المقلي','أوريجنال برجر',40::numeric),
    ('برجر الدجاج المقلي','ناشفيل برجر',40::numeric),
    ('برجر الدجاج المقلي','ديلوكس برجر',40::numeric),

    ('فرايز','تشكن فرايز',40::numeric),
    ('فرايز','لودد فرايز',40::numeric),
    ('فرايز','تشيزي فرايز',30::numeric),

    ('الصوصات','ناشفيل صوص',4::numeric),
    ('الصوصات','بيكاتا صوص',4::numeric),
    ('الصوصات','باربكيو / حار صوص',4::numeric),
    ('الصوصات','ثوم / حار صوص',4::numeric),
    ('الصوصات','شيدر صوص',4::numeric),

    ('السلطات / المقبلات','ذرة بالمايونيز',8::numeric),
    ('السلطات / المقبلات','ملفوف أحمر بالمايونيز',8::numeric),
    ('السلطات / المقبلات','كولسلو',8::numeric),
    ('السلطات / المقبلات','صحن بطاطا',10::numeric),

    ('وجبات','تشكن تندر',50::numeric)
  ) as x(category_name, product_name, price)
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
$snowinu$;

notify pgrst, 'reload schema';
commit;

-- Verify after running:
select s.id, s.store_name, count(distinct c.id) as active_categories,
       count(p.id) filter (where p.is_available is true) as available_products
from public.stores s
left join public.product_categories c on c.store_id = s.id and c.is_active is true
left join public.products p on p.store_id = s.id
where s.store_name = 'مطعم سنونو (SNOWINU)'
group by s.id, s.store_name;
