-- AHMEDKO DELIVERY: set the existing office settings row to 22% / ILS.
-- Run only when intentionally applying the approved 22% commission.
-- Updates the existing single row; never inserts or duplicates settings.
do $$
declare
  v_rows bigint;
  v_updated bigint;
begin
  if to_regclass('public.business_settings') is null then
    raise exception 'public.business_settings does not exist; no changes made.';
  end if;
  if not exists (
    select 1 from information_schema.columns
    where table_schema='public' and table_name='business_settings'
      and column_name='office_commission_percent'
  ) or not exists (
    select 1 from information_schema.columns
    where table_schema='public' and table_name='business_settings'
      and column_name='currency'
  ) then
    raise exception 'Expected business_settings columns are missing; no changes made.';
  end if;
  select count(*) into v_rows from public.business_settings;
  if v_rows <> 1 then
    raise exception 'Expected exactly one business_settings row, found %. No changes made.', v_rows;
  end if;
  update public.business_settings
     set office_commission_percent=22, currency='ILS';
  get diagnostics v_updated = row_count;
  if v_updated <> 1 then
    raise exception 'Expected to update one settings row, updated %.', v_updated;
  end if;
end $$;
select office_commission_percent, currency from public.business_settings;
