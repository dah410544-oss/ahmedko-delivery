-- Retire percentage commission and require WhatsApp agreement for every delivery fare.
begin;
do $$
declare v_rows bigint;
begin
  select count(*) into v_rows from public.business_settings;
  if v_rows <> 1 then raise exception 'Expected exactly one business_settings row; found %.', v_rows; end if;
  update public.business_settings set office_commission_percent = 0;
end $$;

CREATE OR REPLACE FUNCTION public.create_customer_order(p_customer_name text, p_customer_phone text, p_pickup_address text, p_delivery_address text, p_pickup_region_id uuid, p_delivery_region_id uuid, p_vehicle_type text, p_order_type text, p_notes text DEFAULT NULL::text)
 RETURNS TABLE(order_id uuid, delivery_price numeric)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'pg_catalog', 'public'
AS $function$
declare
  v_delivery_price numeric;
  v_order_id uuid;
  v_regions_count integer;
  v_phone_digits text;
  v_phone_fingerprint text;
  v_rate_limit_secret text;
  v_recent_requests timestamptz[];
begin
  if length(trim(coalesce(p_customer_name, ''))) not between 2 and 100 then
    raise exception 'يرجى إدخال اسم صحيح.';
  end if;

  v_phone_digits := regexp_replace(coalesce(p_customer_phone, ''), '[^0-9]', '', 'g');
  if left(v_phone_digits, 2) = '00' then
    v_phone_digits := substring(v_phone_digits from 3);
  end if;
  -- Treat local 05x numbers and their +970/+972 international forms as the same phone.
  if length(v_phone_digits) = 12 and left(v_phone_digits, 3) in ('970', '972') then
    v_phone_digits := '0' || substring(v_phone_digits from 4);
  end if;
  if length(v_phone_digits) not between 7 and 15 then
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

  -- Delivery fares are agreed with the customer over WhatsApp.
  -- Never apply a stored automatic tariff; the office enters the agreed fare manually.
  -- Fare is always agreed with the customer over WhatsApp; no automatic rate lookup.
  v_delivery_price := null;

  -- Count only fully validated requests, immediately before the order insert.
  -- Per-phone rolling limit: three successfully submitted orders in any ten-minute window.
  -- Only an HMAC fingerprint is stored; the raw phone number is not copied into the limiter.
  select secret_hex into v_rate_limit_secret
  from private.order_rate_limit_secret
  where singleton is true;
  if v_rate_limit_secret is null then
    raise exception 'تعذر التحقق من حد الطلبات حالياً. يرجى المحاولة لاحقاً.';
  end if;
  v_phone_fingerprint := encode(
    extensions.hmac(convert_to(v_phone_digits, 'UTF8'), decode(v_rate_limit_secret, 'hex'), 'sha256'),
    'hex'
  );
  perform pg_advisory_xact_lock(hashtextextended(v_phone_fingerprint, 0));

  select recent_requests into v_recent_requests
  from private.order_request_rate_limits
  where phone_fingerprint = v_phone_fingerprint
  for update;

  if not found then
    v_recent_requests := array[]::timestamptz[];
  else
    select coalesce(array_agg(recent.requested_at order by recent.requested_at), array[]::timestamptz[])
      into v_recent_requests
    from unnest(v_recent_requests) as recent(requested_at)
    where recent.requested_at >= clock_timestamp() - interval '10 minutes';
  end if;

  if cardinality(v_recent_requests) >= 3 then
    raise exception 'وصلت إلى الحد المؤقت: يمكنك إرسال 3 طلبات فقط خلال 10 دقائق لهذا الرقم. يرجى الانتظار قليلاً.';
  end if;

  v_recent_requests := array_append(v_recent_requests, clock_timestamp());
  insert into private.order_request_rate_limits(phone_fingerprint, recent_requests, updated_at)
  values (v_phone_fingerprint, v_recent_requests, clock_timestamp())
  on conflict (phone_fingerprint) do update
    set recent_requests = excluded.recent_requests,
        updated_at = excluded.updated_at;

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
$function$
;

create or replace function public.calculate_driver_earnings()
returns trigger
language plpgsql
set search_path to pg_catalog, public
as $function$
begin
  new.office_commission := 0;
  new.driver_amount := new.delivery_amount;
  return new;
end;
$function$;
commit;
