-- AHMEDKO DELIVERY: production migration to link signed-in customer orders.
-- Apply this complete file once in Supabase SQL Editor as project owner.
-- Anonymous orders remain allowed and remain unlinked; authenticated orders
-- are linked using auth.uid() on the server, never a client-supplied user ID.
-- This does not modify existing orders, wallets, rates, or the 16% commission.
-- AHMEDKO DELIVERY: create the missing customer-order RPC only.
-- Safe focused migration: does not recreate tables, policies, indexes, or driver lifecycle functions.
-- Run once in Supabase SQL Editor as project owner.

-- Create customer orders through a controlled RPC. The server calculates the delivery fee.
create or replace function public.create_customer_order(
  p_customer_name text,
  p_customer_phone text,
  p_pickup_address text,
  p_delivery_address text,
  p_pickup_region_id uuid,
  p_delivery_region_id uuid,
  p_vehicle_type text,
  p_order_type text,
  p_notes text default null
)
returns table(order_id uuid, delivery_price numeric)
language plpgsql
security definer
set search_path = pg_catalog, public
as $function$
declare
  v_price_count integer;
  v_delivery_price numeric;
  v_order_id uuid;
  v_regions_count integer;
begin
  if length(trim(coalesce(p_customer_name, ''))) not between 2 and 100 then
    raise exception 'يرجى إدخال اسم صحيح.';
  end if;

  if length(regexp_replace(coalesce(p_customer_phone, ''), '[^0-9]', '', 'g')) not between 7 and 15 then
    raise exception 'يرجى إدخال رقم هاتف صحيح.';
  end if;

  if length(trim(coalesce(p_pickup_address, ''))) not between 3 and 300
     or length(trim(coalesce(p_delivery_address, ''))) not between 3 and 300 then
    raise exception 'عنوان الاستلام والتسليم مطلوبان.';
  end if;

  if p_vehicle_type is null
     or p_vehicle_type not in ('car','tuk_tuk','bus','electric_bicycle','bicycle','motorcycle') then
    raise exception 'وسيلة النقل المختارة غير صحيحة.';
  end if;

  if coalesce(p_order_type, 'delivery') not in ('delivery','restaurant_order') then
    raise exception 'نوع الطلب غير معتمد.';
  end if;

  -- A customer may type a region that is not yet registered.
  -- Such orders are accepted without automatic pricing for office review.
  if p_pickup_region_id is not null then
    select count(*) into v_regions_count
    from public.regions r
    where r.id = p_pickup_region_id and r.is_active is true;
    if v_regions_count <> 1 then
      raise exception 'منطقة الاستلام المختارة غير مفعّلة أو غير موجودة.';
    end if;
  end if;

  if p_delivery_region_id is not null then
    select count(*) into v_regions_count
    from public.regions r
    where r.id = p_delivery_region_id and r.is_active is true;
    if v_regions_count <> 1 then
      raise exception 'منطقة التسليم المختارة غير مفعّلة أو غير موجودة.';
    end if;
  end if;

  v_price_count := 0;
  v_delivery_price := null;
  if p_pickup_region_id is not null and p_delivery_region_id is not null then
    select count(*), min(dr.price)
      into v_price_count, v_delivery_price
    from public.delivery_rates dr
    where dr.pickup_region_id = p_pickup_region_id
      and dr.delivery_region_id = p_delivery_region_id
      and dr.vehicle_type = p_vehicle_type
      and dr.is_active is true
      and dr.currency = 'ILS';

    if v_price_count > 1 then
      raise exception 'يوجد أكثر من سعر نشط لهذا المسار. يجب على الإدارة مراجعة جدول الأسعار قبل استقبال الطلب.';
    elsif v_price_count = 1 then
      if v_delivery_price is null or v_delivery_price <= 0 then
        raise exception 'سعر التوصيل المعتمد غير صحيح. يرجى التواصل مع الإدارة.';
      end if;
    else
      v_delivery_price := null;
    end if;
  end if;

  insert into public.orders (
    customer_name, customer_phone, pickup_address, delivery_address,
    order_type, notes, status, delivery_price,
    pickup_region_id, delivery_region_id, vehicle_type, customer_user_id
  )
  values (
    trim(p_customer_name), trim(p_customer_phone), trim(p_pickup_address),
    trim(p_delivery_address), coalesce(nullif(trim(p_order_type), ''), 'delivery'),
    nullif(trim(coalesce(p_notes, '')), ''), 'new', v_delivery_price,
    p_pickup_region_id, p_delivery_region_id, p_vehicle_type, auth.uid()
  )
  returning id into v_order_id;

  return query select v_order_id, v_delivery_price;
end;
$function$;

revoke all on function public.create_customer_order(text,text,text,text,uuid,uuid,text,text,text) from public;
grant execute on function public.create_customer_order(text,text,text,text,uuid,uuid,text,text,text) to anon, authenticated;

-- Refresh Supabase REST schema cache so the new RPC/table is visible immediately.
notify pgrst, 'reload schema';
