-- AHMEDKO: require an authenticated owner for catalog-backed restaurant checkout.
-- Apply AFTER wallet_checkout.sql and restaurant_portal.sql.
-- This closes the anonymous RPC path that could create store inbox orders
-- by matching a delivery-order UUID and customer details alone.
create or replace function public.create_store_order_for_delivery(
  p_store_id uuid,
  p_delivery_order_id uuid,
  p_items jsonb,
  p_customer_name text,
  p_customer_phone text,
  p_delivery_address text,
  p_notes text default null
)
returns table(store_order_id uuid, subtotal numeric, total numeric)
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_store_order_id uuid;
  v_subtotal numeric(12,2);
  v_item_count integer;
  v_matched_count integer;
begin
  if auth.uid() is null then
    raise exception 'سجّل الدخول بالبريد الإلكتروني قبل إرسال طلب المطعم.';
  end if;

  if p_store_id is null or p_delivery_order_id is null then
    raise exception 'بيانات المتجر أو طلب التوصيل غير مكتملة';
  end if;
  if jsonb_typeof(p_items) <> 'array'
     or jsonb_array_length(p_items) < 1
     or jsonb_array_length(p_items) > 50 then
    raise exception 'قائمة المنتجات غير صالحة';
  end if;
  if length(trim(coalesce(p_customer_name,''))) not between 2 and 100
     or length(trim(coalesce(p_customer_phone,''))) not between 7 and 20
     or length(trim(coalesce(p_delivery_address,''))) not between 3 and 300 then
    raise exception 'بيانات العميل أو عنوان التسليم غير صالحة';
  end if;

  if not exists (
    select 1 from public.stores s
    where s.id = p_store_id and s.is_active is true
  ) then
    raise exception 'المتجر غير متاح حالياً';
  end if;

  if not exists (
    select 1 from public.orders o
    where o.id = p_delivery_order_id
      and o.customer_user_id = auth.uid()
      and o.order_type = 'restaurant_order'
      and lower(trim(o.customer_name)) = lower(trim(p_customer_name))
      and regexp_replace(o.customer_phone, '\\D', '', 'g') = regexp_replace(p_customer_phone, '\\D', '', 'g')
      and trim(o.delivery_address) = trim(p_delivery_address)
  ) then
    raise exception 'طلب التوصيل غير مرتبط بحسابك أو لا تتطابق بياناته.';
  end if;

  select count(*), count(distinct x.product_id)
    into v_item_count, v_matched_count
  from jsonb_to_recordset(p_items) as x(product_id uuid, quantity integer);

  if v_item_count < 1 or v_item_count > 50
     or v_matched_count <> v_item_count
     or exists (
       select 1 from jsonb_to_recordset(p_items) as x(product_id uuid, quantity integer)
       where x.product_id is null or x.quantity is null or x.quantity not between 1 and 99
     ) then
    raise exception 'يوجد صنف مكرر أو كمية غير صالحة';
  end if;

  select round(sum(p.price * x.quantity), 2), count(*)
    into v_subtotal, v_matched_count
  from jsonb_to_recordset(p_items) as x(product_id uuid, quantity integer)
  join public.products p
    on p.id = x.product_id
   and p.store_id = p_store_id
   and p.is_available is true;

  if v_matched_count <> v_item_count or v_subtotal is null then
    raise exception 'بعض المنتجات لم تعد متاحة؛ حدّث المنيو وحاول مجدداً';
  end if;

  insert into public.store_orders (
    store_id, customer_id, customer_name, customer_phone,
    delivery_address, notes, subtotal, delivery_fee, total, status, delivery_order_id
  )
  values (
    p_store_id, auth.uid(), trim(p_customer_name), trim(p_customer_phone),
    trim(p_delivery_address), nullif(trim(coalesce(p_notes,'')), ''),
    v_subtotal, 0, v_subtotal, 'pending', p_delivery_order_id
  )
  returning id into v_store_order_id;

  insert into public.store_order_items (
    order_id, product_id, product_name, unit_price, quantity
  )
  select v_store_order_id, p.id, p.name, p.price, x.quantity
  from jsonb_to_recordset(p_items) as x(product_id uuid, quantity integer)
  join public.products p
    on p.id = x.product_id
   and p.store_id = p_store_id
   and p.is_available is true;

  return query select v_store_order_id, v_subtotal, v_subtotal;
end;
$$;

revoke all on function public.create_store_order_for_delivery(uuid,uuid,jsonb,text,text,text,text) from public, anon;
grant execute on function public.create_store_order_for_delivery(uuid,uuid,jsonb,text,text,text,text) to authenticated;

notify pgrst, 'reload schema';
