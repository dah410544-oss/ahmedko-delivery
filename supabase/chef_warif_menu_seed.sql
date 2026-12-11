-- AHMEDKO DELIVERY — Chef Warif restaurant menu
-- Transcribed from the public menu at https://chefwarif.menusbee.com/?lang=ar
-- Known prices are entered in ILS. Unpublished prices remain NULL (shown as "السعر عند التواصل").
-- The source menu shows "فرشوحة الشاورما يبدأ من 20 شيكل"; 20 is the starting price.
-- Safe to re-run: existing categories/products are preserved; missing items are added.

begin;

-- The public catalog supports products with prices not yet confirmed.
alter table public.products alter column price drop not null;

do $chef_warif$
declare
  v_store_id uuid;
begin
  select id into v_store_id
  from public.stores
  where lower(trim(store_name)) in (
    lower('مطعم الشيف وريف'),
    lower('الشيف وريف'),
    lower('Chef Warif'),
    lower('Chef Warif Restaurant')
  )
  or (
    lower(trim(store_name)) like '%الشيف%'
    and lower(trim(store_name)) like '%وريف%'
  )
  order by case
    when lower(trim(store_name)) = lower('مطعم الشيف وريف') then 0
    else 1
  end
  limit 1;

  if v_store_id is null then
    insert into public.stores (
      store_name, contact_name, phone, address, store_type, is_active
    ) values (
      'مطعم الشيف وريف', '', '', 'غزة - مفترق الاتصالات', 'restaurant', true
    )
    returning id into v_store_id;
  else
    update public.stores
       set store_name = 'مطعم الشيف وريف',
           store_type = 'restaurant',
           is_active = true
     where id = v_store_id;
  end if;

  insert into public.product_categories (store_id, name, is_active)
  values
    (v_store_id, 'قسم الشاورما', true),
    (v_store_id, 'قسم البيتزا', true),
    (v_store_id, 'وجبات غربي', true),
    (v_store_id, 'قسم السلطات', true),
    (v_store_id, 'المشروبات الباردة', true),
    (v_store_id, 'المشروبات الساخنة', true)
  on conflict (store_id, name) do update set is_active = true;

  insert into public.products (store_id, category_id, name, description, price, is_available)
  select v_store_id, c.id, x.product_name, x.description, x.price, true
  from (values
    ('قسم الشاورما','فرشوحة الشاورما','الفرشوحة محبوبة الجماهير؛ تُقدم مع كريم الثوم والمخلل. السعر يبدأ من 20 شيكل.',20::numeric),
    ('قسم الشاورما','حمص بالشاورما','حمص مخفوق بالطحينة مع شاورما دجاج ومكسرات محمصة بالزبدة.',30::numeric),
    ('قسم الشاورما','فتة الشاورما','خبز محمص وكريم ثوم ورز مبهر وشاورما ومكسرات مقلية بالزبدة.',35::numeric),
    ('قسم الشاورما','شاورما سوري','شاورما دجاج مع كريم الثوم.',35::numeric),
    ('قسم الشاورما','شاورما اسطنبولي','شاورما دجاج مع دبس رمان وشطة حارة وبصل وسماق؛ تُقدم بخبز الصاج.',35::numeric),
    ('قسم الشاورما','منظومة خانم','شاورما دجاج ومخلل خيار وكريم ثوم وشطة يمنية وجبنة موزاريلا؛ تُقدم بخبز الباغيت.',35::numeric),
    ('قسم الشاورما','شاورما صاروخ','الصاروخ يعني الشيء الذي يشبعك.',40::numeric),
    ('قسم الشاورما','صفيحة شاورما','شاورما دجاج وكريم ثوم وجبنة موزاريلا وزيتون.',40::numeric),
    ('قسم الشاورما','أساور العروس','شاورما دجاج وكريم ثوم، تُقدم بخبز الصاج مقطعاً على شكل أساور؛ يمكن إضافة جبنة موزاريلا.',40::numeric),
    ('قسم الشاورما','منظوم أفندي','شاورما دجاج وصوص باربكيو وكريم ثوم وجبنة موزاريلا؛ تُقدم بخبز الباغيت الجامبو.',40::numeric),
    ('قسم الشاورما','كيكة الشاورما',null,150::numeric),

    ('قسم البيتزا','بيتزا مارغريتا','عجينة إيطالية وصوص بيتزا وجبنة موزاريلا وأوريغانو.',20::numeric),
    ('قسم البيتزا','بيتزا خضار','عجينة إيطالية وصوص بيتزا وفليفلة حلوة وزيتون وذرة وفطر وأوريغانو.',25::numeric),
    ('قسم البيتزا','بيتزا ذرة','عجينة إيطالية وصوص بيتزا وجبنة موزاريلا وذرة مسلوقة وأوريغانو.',25::numeric),
    ('قسم البيتزا','بيتزا مشروم','عجينة إيطالية وصوص بيتزا وجبنة موزاريلا ومشروم وأوريغانو.',25::numeric),
    ('قسم البيتزا','كالزوني','عجينة بيتزا إيطالية وصدر دجاج مطبوخ مع الخضار والبهارات وجبنة موزاريلا وزيتون؛ تُخبز بالفرن وتُقدم مع الصوصات والمخلل والسلطة.',35::numeric),
    ('قسم البيتزا','بيتزا الشاورما','عجينة إيطالية وصوص بيتزا وشاورما دجاج وجبنة موزاريلا وزيتون وأوريغانو.',45::numeric),
    ('قسم البيتزا','شطورة','عجينة بيتزا إيطالية وشاورما دجاج وزيتون وجبنة موزاريلا؛ تُقدم مع صوص روز وكريم ثوم وكتشب ومخلل.',40::numeric),

    ('وجبات غربي','فاهيتا',null,null::numeric),
    ('وجبات غربي','بيف برغر',null,null::numeric),
    ('وجبات غربي','تشكن بيتزا',null,null::numeric),
    ('وجبات غربي','تشكن باستا',null,null::numeric),
    ('وجبات غربي','دجاج بالمشروم',null,null::numeric),
    ('وجبات غربي','دجاج بالكاري',null,null::numeric),
    ('وجبات غربي','دجاج بالذرة',null,null::numeric),

    ('قسم السلطات','كريم ثوم',null,null::numeric),
    ('قسم السلطات','بطاطا',null,null::numeric),
    ('قسم السلطات','السلطة التركية',null,null::numeric),
    ('قسم السلطات','ذرة بالمايونيز',null,null::numeric),
    ('قسم السلطات','كول سلو',null,null::numeric),
    ('قسم السلطات','ملفوف أحمر',null,null::numeric),
    ('قسم السلطات','سلطة مشكل',null,null::numeric),

    ('المشروبات الباردة','عصير برتقال',null,null::numeric),
    ('المشروبات الباردة','عصير ليمون',null,null::numeric),
    ('المشروبات الباردة','عصير أناناس',null,null::numeric),
    ('المشروبات الباردة','كوكتيل فواكه',null,null::numeric),
    ('المشروبات الباردة','عصير مانجا',null,null::numeric),
    ('المشروبات الباردة','أفوكادو بالقشطة والمكسرات',null,null::numeric),

    ('المشروبات الساخنة','قهوة',null,null::numeric),
    ('المشروبات الساخنة','نسكافيه',null,null::numeric),
    ('المشروبات الساخنة','كابتشينو',null,null::numeric)
  ) as x(category_name, product_name, description, price)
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
$chef_warif$;

notify pgrst, 'reload schema';
commit;

-- Verification: 6 categories and 41 products are expected.
select s.store_name,
       count(distinct c.id) filter (where c.is_active) as active_categories,
       (select count(*) from public.products p
         where p.store_id = s.id and p.is_available) as available_products,
       (select count(*) from public.products p
         where p.store_id = s.id and p.is_available and p.price is null) as items_without_prices
from public.stores s
left join public.product_categories c on c.store_id = s.id
where s.store_name = 'مطعم الشيف وريف'
group by s.id, s.store_name;
