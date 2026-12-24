-- AHMEDKO DELIVERY: email-authenticated customers can read only their own linked orders.
-- Replaces legacy phone-confirmation-only customer tracking.
-- Replaces one read-only RPC and its execute grants; no order rows, wallet balances,
-- pricing, driver assignments, or ownership links are changed.
--
-- Prerequisite: wallet_checkout.sql and 20261212_link_customer_orders_to_auth.sql
-- must already be applied so orders.customer_user_id exists and new orders are linked
-- server-side through auth.uid(). Older anonymous orders remain unlinked and require
-- separate office review before any ownership transfer.

begin;

do $preflight$
begin
  if not exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'orders'
      and column_name = 'customer_user_id'
  ) then
    raise exception 'Run wallet_checkout.sql and 20261212_link_customer_orders_to_auth.sql before this migration.';
  end if;
end;
$preflight$;

drop function if exists public.get_my_customer_orders();

create function public.get_my_customer_orders()
returns table (
  order_id uuid,
  pickup_address text,
  delivery_address text,
  order_type text,
  status text,
  delivery_price numeric,
  created_at timestamptz
)
language plpgsql
stable
security definer
set search_path = pg_catalog, public, auth
as $function$
begin
  if auth.uid() is null then
    raise exception 'يجب تسجيل الدخول إلى حسابك أولاً.';
  end if;

  if not exists (
    select 1
    from auth.users u
    where u.id = auth.uid()
      and u.email_confirmed_at is not null
  ) then
    raise exception 'يجب تأكيد البريد الإلكتروني أولاً.';
  end if;

  return query
  select
    o.id,
    o.pickup_address,
    o.delivery_address,
    o.order_type::text,
    o.status::text,
    o.delivery_price,
    o.created_at
  from public.orders o
  where o.customer_user_id = auth.uid()
  order by o.created_at desc
  limit 100;
end;
$function$;

revoke all on function public.get_my_customer_orders() from public;
revoke all on function public.get_my_customer_orders() from anon;
grant execute on function public.get_my_customer_orders() to authenticated;

notify pgrst, 'reload schema';

commit;
