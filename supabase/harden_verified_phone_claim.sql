-- AHMEDKO DELIVERY: require a verified phone before claiming anonymous orders.
-- Run once in Supabase SQL Editor after wallet_checkout.sql.
-- This changes only the RPC function; it does not alter existing order or wallet rows.

create or replace function public.wallet_claim_orders_by_phone()
returns integer
language plpgsql
security definer
set search_path = pg_catalog, public
as $function$
declare
  v_phone text;
  v_phone_confirmed_at timestamptz;
  v_count integer;
begin
  if auth.uid() is null then
    raise exception 'سجّل الدخول برقم الهاتف أولاً.';
  end if;

  select
    right(regexp_replace(coalesce(phone, ''), '[^0-9]', '', 'g'), 9),
    phone_confirmed_at
  into v_phone, v_phone_confirmed_at
  from auth.users
  where id = auth.uid();

  if v_phone_confirmed_at is null then
    raise exception 'يجب توثيق رقم الهاتف برمز التحقق أولاً.';
  end if;

  if v_phone is null or length(v_phone) <> 9 then
    raise exception 'تعذر التحقق من رقم الهاتف المرتبط بحسابك.';
  end if;

  update public.orders
  set customer_user_id = auth.uid()
  where customer_user_id is null
    and right(regexp_replace(coalesce(customer_phone, ''), '[^0-9]', '', 'g'), 9) = v_phone;

  get diagnostics v_count = row_count;
  return v_count;
end;
$function$;

-- Legacy guest-order claiming is retired: current checkout/history uses customer_user_id.
revoke all on function public.wallet_claim_orders_by_phone() from public, anon, authenticated;

notify pgrst, 'reload schema';
