-- AHMEDKO DELIVERY: allow verified-email customers to read only their own linked orders.
-- Replaces the legacy verified-phone requirement in get_my_customer_orders().
-- Safe scope: function definition and execute grants only; no order rows, tables,
-- wallet balances, pricing, driver assignment, or existing ownership links are changed.
--
-- IMPORTANT: authenticated customer orders are linked by create_customer_order()
-- through auth.uid(). Older anonymous orders remain unlinked and must be reviewed
-- by the office before any ownership transfer.

create or replace function public.get_my_customer_orders()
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
set search_path = pg_catalog, public
as $function$
begin
  if auth.uid() is null then
    raise exception 'يجب تسجيل الدخول إلى حسابك أولاً.';
  end if;

  return query
  select
    o.id,
    o.status::text,
    o.created_at,
    o.pickup_address,
    o.delivery_address,
    o.delivery_price,
    o.order_type,
    o.vehicle_type
  from public.orders as o
  where o.customer_user_id = auth.uid()
  order by o.created_at desc
  limit 50;
end;
$function$;

revoke all on function public.get_my_customer_orders() from public;
revoke all on function public.get_my_customer_orders() from anon;
grant execute on function public.get_my_customer_orders() to authenticated;

notify pgrst, 'reload schema';
