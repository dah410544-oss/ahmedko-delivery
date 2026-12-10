-- AHMEDKO DELIVERY: focused READ-ONLY security audit for orders and wallet
-- This script only reads PostgreSQL metadata and definitions.
-- It does NOT create/alter/update/delete/grant/revoke or change settings.
-- Run in the AHMEDKO-DELIVERY Supabase SQL Editor and share every result set.

-- 1) Presence and RLS state of order, wallet and earnings tables.
with expected(table_name) as (
  values
    ('orders'),
    ('drivers'),
    ('driver_earnings'),
    ('customer_wallets'),
    ('wallet_topup_requests'),
    ('wallet_transactions'),
    ('store_orders'),
    ('store_order_items')
)
select
  e.table_name,
  (c.oid is not null) as exists,
  coalesce(c.relrowsecurity, false) as rls_enabled,
  coalesce(c.relforcerowsecurity, false) as rls_forced
from expected e
left join pg_namespace n on n.nspname = 'public'
left join pg_class c on c.relnamespace = n.oid
  and c.relname = e.table_name
  and c.relkind in ('r','p')
order by e.table_name;

-- 2) Actual columns for the same tables.
select table_name, ordinal_position, column_name, data_type, udt_name,
       is_nullable, column_default
from information_schema.columns
where table_schema = 'public'
  and table_name in (
    'orders','drivers','driver_earnings','customer_wallets',
    'wallet_topup_requests','wallet_transactions',
    'store_orders','store_order_items'
  )
order by table_name, ordinal_position;

-- 3) All RLS policies for these tables.
select schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check
from pg_policies
where schemaname = 'public'
  and tablename in (
    'orders','drivers','driver_earnings','customer_wallets',
    'wallet_topup_requests','wallet_transactions',
    'store_orders','store_order_items'
  )
order by tablename, policyname;

-- 4) Constraints and foreign keys: useful for ownership and financial integrity.
select
  tc.table_name,
  tc.constraint_name,
  tc.constraint_type,
  kcu.column_name,
  ccu.table_name as referenced_table,
  ccu.column_name as referenced_column,
  cc.check_clause
from information_schema.table_constraints tc
left join information_schema.key_column_usage kcu
  on tc.constraint_catalog = kcu.constraint_catalog
 and tc.constraint_schema = kcu.constraint_schema
 and tc.constraint_name = kcu.constraint_name
 and tc.table_name = kcu.table_name
left join information_schema.constraint_column_usage ccu
  on tc.constraint_catalog = ccu.constraint_catalog
 and tc.constraint_schema = ccu.constraint_schema
 and tc.constraint_name = ccu.constraint_name
left join information_schema.check_constraints cc
  on tc.constraint_catalog = cc.constraint_catalog
 and tc.constraint_schema = cc.constraint_schema
 and tc.constraint_name = cc.constraint_name
where tc.constraint_schema = 'public'
  and tc.table_name in (
    'orders','drivers','driver_earnings','customer_wallets',
    'wallet_topup_requests','wallet_transactions',
    'store_orders','store_order_items'
  )
order by tc.table_name, tc.constraint_type, tc.constraint_name;

-- 5) Definitions and security settings for critical RPCs (definition is read-only).
select
  p.proname as function_name,
  pg_get_function_identity_arguments(p.oid) as arguments,
  p.prosecdef as security_definer,
  p.proconfig as function_settings,
  coalesce(array_to_string(p.proacl, ', '), '(default privileges)') as acl,
  pg_get_functiondef(p.oid) as function_definition
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public'
  and p.proname in (
    'create_customer_order',
    'get_my_customer_orders',
    'admin_set_order_price',
    'driver_update_order_status',
    'restaurant_update_order_status',
    'wallet_request_topup',
    'wallet_admin_review_topup',
    'wallet_pay_delivery_order',
    'wallet_claim_orders_by_phone',
    'wallet_attach_topup_receipt'
  )
order by p.proname, arguments;

-- 6) Triggers on orders and wallet tables (to identify automatic side effects).
select
  event_object_table as table_name,
  trigger_name,
  action_timing,
  event_manipulation,
  action_statement
from information_schema.triggers
where trigger_schema = 'public'
  and event_object_table in (
    'orders','driver_earnings','customer_wallets',
    'wallet_topup_requests','wallet_transactions'
  )
order by event_object_table, trigger_name, event_manipulation;

-- 7) Indexes for order and wallet lookup paths.
select schemaname, tablename, indexname, indexdef
from pg_indexes
where schemaname = 'public'
  and tablename in (
    'orders','driver_earnings','customer_wallets',
    'wallet_topup_requests','wallet_transactions'
  )
order by tablename, indexname;

-- End: READ-ONLY. No data or permissions were changed.
