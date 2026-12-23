-- AHMEDKO DELIVERY — Phase 1 read-only driver/dispatch audit
-- Run in Supabase SQL Editor as project owner.
-- READ ONLY: this script does not create, alter, update, or delete anything.
-- Review the results before designing dispatch offers, availability, multi-stop routes,
-- earnings statements, or driver location tracking.

-- 1) Relevant tables and their columns.
select
  c.table_name,
  c.ordinal_position,
  c.column_name,
  c.data_type,
  c.is_nullable,
  c.column_default
from information_schema.columns c
where c.table_schema = 'public'
  and (
    c.table_name in ('orders','drivers','driver_earnings','business_settings','delivery_rates')
    or c.table_name ilike '%offer%'
    or c.table_name ilike '%dispatch%'
    or c.table_name ilike '%route%'
    or c.table_name ilike '%stop%'
    or c.table_name ilike '%location%'
    or c.table_name ilike '%availability%'
    or c.table_name ilike '%shift%'
  )
order by c.table_name, c.ordinal_position;

-- 2) Row Level Security state and policies for the same tables.
select
  t.tablename,
  t.rowsecurity as rls_enabled,
  t.forcerowsecurity as rls_forced,
  p.policyname,
  p.permissive,
  p.roles,
  p.cmd,
  p.qual,
  p.with_check
from pg_tables t
left join pg_policies p
  on p.schemaname = t.schemaname
 and p.tablename = t.tablename
where t.schemaname = 'public'
  and (
    t.tablename in ('orders','drivers','driver_earnings','business_settings','delivery_rates')
    or t.tablename ilike '%offer%'
    or t.tablename ilike '%dispatch%'
    or t.tablename ilike '%route%'
    or t.tablename ilike '%stop%'
    or t.tablename ilike '%location%'
    or t.tablename ilike '%availability%'
    or t.tablename ilike '%shift%'
  )
order by t.tablename, p.policyname;

-- 3) Constraints and unique keys that protect dispatch and earnings from duplicates.
select
  tc.table_name,
  tc.constraint_name,
  tc.constraint_type,
  kcu.column_name,
  cc.check_clause
from information_schema.table_constraints tc
left join information_schema.key_column_usage kcu
  on kcu.constraint_schema = tc.constraint_schema
 and kcu.table_name = tc.table_name
 and kcu.constraint_name = tc.constraint_name
left join information_schema.check_constraints cc
  on cc.constraint_schema = tc.constraint_schema
 and cc.constraint_name = tc.constraint_name
where tc.constraint_schema = 'public'
  and (
    tc.table_name in ('orders','drivers','driver_earnings')
    or tc.table_name ilike '%offer%'
    or tc.table_name ilike '%dispatch%'
    or tc.table_name ilike '%route%'
    or tc.table_name ilike '%stop%'
    or tc.table_name ilike '%location%'
    or tc.table_name ilike '%availability%'
    or tc.table_name ilike '%shift%'
  )
order by tc.table_name, tc.constraint_name, kcu.ordinal_position;

-- 4) Triggers on dispatch/earnings-related tables.
select
  event_object_table as table_name,
  trigger_name,
  action_timing,
  event_manipulation,
  action_statement
from information_schema.triggers
where trigger_schema = 'public'
  and (
    event_object_table in ('orders','drivers','driver_earnings')
    or event_object_table ilike '%offer%'
    or event_object_table ilike '%dispatch%'
    or event_object_table ilike '%route%'
    or event_object_table ilike '%stop%'
    or event_object_table ilike '%location%'
    or event_object_table ilike '%availability%'
    or event_object_table ilike '%shift%'
  )
order by event_object_table, trigger_name, event_manipulation;

-- 5) Existing public functions that may already implement relevant workflows.
select
  n.nspname as schema_name,
  p.proname as function_name,
  pg_get_function_identity_arguments(p.oid) as arguments,
  pg_get_function_result(p.oid) as return_type,
  p.prosecdef as security_definer
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public'
  and (
    p.proname ilike '%driver%'
    or p.proname ilike '%order%'
    or p.proname ilike '%earning%'
    or p.proname ilike '%dispatch%'
    or p.proname ilike '%offer%'
    or p.proname ilike '%route%'
    or p.proname ilike '%location%'
    or p.proname ilike '%availability%'
  )
order by p.proname, arguments;

-- 6) Current office commission and currency (read only).
select office_commission_percent, currency
from public.business_settings
order by id
limit 5;
