-- AHMEDKO DELIVERY: exact verified-phone ownership for customer tracking.
-- Run AFTER wallet_checkout.sql. No order or wallet balances are changed.
begin;

create or replace function public.get_my_customer_orders()
returns table (
  order_id uuid,
  pickup_address text,
  delivery_address text,
  order_type text,
  status text,
  delivery_price numeric,
  created_at timestamptz
)
language sql
stable
security definer
set search_path = pg_catalog, public, auth
as $function$
  with verified_phone as (
    select case
      when digits like '00%' then
        case
          when substring(digits from 3) like '970%' or substring(digits from 3) like '972%'
            then '0' || substring(substring(digits from 3) from 4)
          else substring(digits from 3)
        end
      when digits like '970%' or digits like '972%' then '0' || substring(digits from 4)
      when digits ~ '^5[0-9]{8}$' then '0' || digits
      else digits
    end as phone_key
    from (
      select regexp_replace(coalesce(u.phone, ''), '[^0-9]', '', 'g') as digits
      from auth.users u
      where u.id = auth.uid()
        and u.phone_confirmed_at is not null
    ) verified
    where digits <> ''
  )
  select o.id, o.pickup_address, o.delivery_address, o.order_type,
         o.status::text, o.delivery_price, o.created_at
  from public.orders o
  where (
    o.customer_user_id = auth.uid()
    or (
      (o.customer_user_id is null or o.customer_user_id = auth.uid())
      and exists (
        select 1 from verified_phone v
        where v.phone_key = (
          case
            when regexp_replace(coalesce(o.customer_phone, ''), '[^0-9]', '', 'g') like '00%' then
              case
                when substring(regexp_replace(coalesce(o.customer_phone, ''), '[^0-9]', '', 'g') from 3) like '970%'
                  or substring(regexp_replace(coalesce(o.customer_phone, ''), '[^0-9]', '', 'g') from 3) like '972%'
                  then '0' || substring(substring(regexp_replace(coalesce(o.customer_phone, ''), '[^0-9]', '', 'g') from 3) from 4)
                else substring(regexp_replace(coalesce(o.customer_phone, ''), '[^0-9]', '', 'g') from 3)
              end
            when regexp_replace(coalesce(o.customer_phone, ''), '[^0-9]', '', 'g') like '970%'
              or regexp_replace(coalesce(o.customer_phone, ''), '[^0-9]', '', 'g') like '972%'
              then '0' || substring(regexp_replace(coalesce(o.customer_phone, ''), '[^0-9]', '', 'g') from 4)
            when regexp_replace(coalesce(o.customer_phone, ''), '[^0-9]', '', 'g') ~ '^5[0-9]{8}$'
              then '0' || regexp_replace(coalesce(o.customer_phone, ''), '[^0-9]', '', 'g')
            else regexp_replace(coalesce(o.customer_phone, ''), '[^0-9]', '', 'g')
          end
        )
      )
    )
  )
  order by o.created_at desc
  limit 100;
$function$;

revoke all on function public.get_my_customer_orders() from public, anon;
grant execute on function public.get_my_customer_orders() to authenticated;

-- Exact full-number matching only. Never use a suffix-only match to claim orders.
create or replace function public.wallet_claim_orders_by_phone()
returns integer
language plpgsql
security definer
set search_path = pg_catalog, public, auth
as $function$
declare
  v_phone_key text;
  v_count integer;
begin
  if auth.uid() is null then
    raise exception 'سجّل الدخول برقم الهاتف أولاً.';
  end if;

  select case
    when digits like '00%' then
      case
        when substring(digits from 3) like '970%' or substring(digits from 3) like '972%'
          then '0' || substring(substring(digits from 3) from 4)
        else substring(digits from 3)
      end
    when digits like '970%' or digits like '972%' then '0' || substring(digits from 4)
    when digits ~ '^5[0-9]{8}$' then '0' || digits
    else digits
  end
  into v_phone_key
  from (
    select regexp_replace(coalesce(u.phone, ''), '[^0-9]', '', 'g') as digits
    from auth.users u
    where u.id = auth.uid()
      and u.phone_confirmed_at is not null
  ) verified;

  if v_phone_key is null or length(v_phone_key) < 7 then
    raise exception 'رقم الهاتف غير موثق أو غير صالح.';
  end if;

  update public.orders o
  set customer_user_id = auth.uid()
  where o.customer_user_id is null
    and (
      case
        when regexp_replace(coalesce(o.customer_phone, ''), '[^0-9]', '', 'g') like '00%' then
          case
            when substring(regexp_replace(coalesce(o.customer_phone, ''), '[^0-9]', '', 'g') from 3) like '970%'
              or substring(regexp_replace(coalesce(o.customer_phone, ''), '[^0-9]', '', 'g') from 3) like '972%'
              then '0' || substring(substring(regexp_replace(coalesce(o.customer_phone, ''), '[^0-9]', '', 'g') from 3) from 4)
            else substring(regexp_replace(coalesce(o.customer_phone, ''), '[^0-9]', '', 'g') from 3)
          end
        when regexp_replace(coalesce(o.customer_phone, ''), '[^0-9]', '', 'g') like '970%'
          or regexp_replace(coalesce(o.customer_phone, ''), '[^0-9]', '', 'g') like '972%'
          then '0' || substring(regexp_replace(coalesce(o.customer_phone, ''), '[^0-9]', '', 'g') from 4)
        when regexp_replace(coalesce(o.customer_phone, ''), '[^0-9]', '', 'g') ~ '^5[0-9]{8}$'
          then '0' || regexp_replace(coalesce(o.customer_phone, ''), '[^0-9]', '', 'g')
        else regexp_replace(coalesce(o.customer_phone, ''), '[^0-9]', '', 'g')
      end
    ) = v_phone_key;
  get diagnostics v_count = row_count;
  return v_count;
end;
$function$;

revoke all on function public.wallet_claim_orders_by_phone() from public, anon;
grant execute on function public.wallet_claim_orders_by_phone() to authenticated;

notify pgrst, 'reload schema';
commit;
