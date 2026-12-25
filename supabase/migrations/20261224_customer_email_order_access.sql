-- AHMEDKO DELIVERY: email-account order tracking with safe legacy fallback.
-- Replaces the tracking RPC only. No order, wallet, pricing or ownership data is modified.
-- Linked orders are visible only to their Auth owner. Older guest orders can be matched
-- only when the signed-in user has a confirmed phone matching the order phone.

begin;

do $preflight$
begin
  if not exists (
    select 1 from information_schema.columns
    where table_schema='public' and table_name='orders' and column_name='customer_user_id'
  ) then
    raise exception 'The orders.customer_user_id column is required before this migration.';
  end if;
end;
$preflight$;

drop function if exists public.get_my_customer_orders();

create function public.get_my_customer_orders()
returns table (
  order_id uuid,
  status text,
  created_at timestamptz,
  pickup_address text,
  delivery_address text,
  delivery_price numeric,
  order_type text,
  vehicle_type text
)
language plpgsql
stable
security definer
set search_path = pg_catalog, public, auth
as $function$
declare
  v_verified_phone text;
  v_phone_digits text;
begin
  if auth.uid() is null then
    raise exception 'يرجى تسجيل الدخول إلى حسابك أولاً.';
  end if;

  if not exists (
    select 1 from auth.users u
    where u.id=auth.uid() and u.email_confirmed_at is not null
  ) then
    raise exception 'يرجى تأكيد بريدك الإلكتروني أولاً.';
  end if;

  select u.phone into v_verified_phone
  from auth.users u
  where u.id=auth.uid() and u.phone_confirmed_at is not null;

  v_phone_digits := null;
  if v_verified_phone is not null then
    v_phone_digits := right(regexp_replace(v_verified_phone,'[^0-9]','','g'),9);
    if length(v_phone_digits) <> 9 then
      v_phone_digits := null;
    end if;
  end if;

  return query
  select o.id,o.status::text,o.created_at,o.pickup_address,o.delivery_address,
         o.delivery_price,o.order_type::text,o.vehicle_type::text
  from public.orders o
  where o.customer_user_id=auth.uid()
     or (
       o.customer_user_id is null
       and v_phone_digits is not null
       and right(regexp_replace(coalesce(o.customer_phone,''),'[^0-9]','','g'),9)=v_phone_digits
     )
  order by o.created_at desc
  limit 100;
end;
$function$;

revoke all on function public.get_my_customer_orders() from public;
revoke all on function public.get_my_customer_orders() from anon;
grant execute on function public.get_my_customer_orders() to authenticated;

notify pgrst, 'reload schema';
commit;
