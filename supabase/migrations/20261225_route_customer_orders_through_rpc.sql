-- AHMEDKO DELIVERY: enforce customer order creation through the validated RPC.
-- This migration changes policies/permissions only. It does not touch order rows,
-- prices, driver assignments, wallet records, balances, or office settings.
-- Guest orders remain supported through create_customer_order().

begin;

do $preflight$
declare
  v_rls_enabled boolean;
  v_rpc_is_definer boolean;
begin
  select c.relrowsecurity
    into v_rls_enabled
  from pg_class c
  where c.oid = to_regclass('public.orders')
    and c.relkind in ('r', 'p');

  if v_rls_enabled is distinct from true then
    raise exception 'Refusing to continue: public.orders is missing or RLS is not enabled.';
  end if;

  select p.prosecdef
    into v_rpc_is_definer
  from pg_proc p
  join pg_namespace n on n.oid = p.pronamespace
  where n.nspname = 'public'
    and p.proname = 'create_customer_order'
    and pg_get_function_identity_arguments(p.oid) =
      'p_customer_name text, p_customer_phone text, p_pickup_address text, p_delivery_address text, p_pickup_region_id uuid, p_delivery_region_id uuid, p_vehicle_type text, p_order_type text, p_notes text';

  if v_rpc_is_definer is distinct from true then
    raise exception 'Refusing to continue: the validated SECURITY DEFINER create_customer_order RPC is missing.';
  end if;
end;
$preflight$;

-- Customers and guests must use the server-validated RPC rather than direct
-- table INSERT, which could otherwise submit forged status or price fields.
drop policy if exists "Allow customers to submit orders" on public.orders;

-- Keep guest ordering available, but only through the controlled RPC.
revoke all on function public.create_customer_order(
  text, text, text, text, uuid, uuid, text, text, text
) from public;
grant execute on function public.create_customer_order(
  text, text, text, text, uuid, uuid, text, text, text
) to anon, authenticated;

notify pgrst, 'reload schema';

commit;
