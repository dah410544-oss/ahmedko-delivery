-- Keep driver earnings consistent with AHMEDKO's no-office-commission policy.
-- Every recorded delivery fare belongs in full to the assigned driver.
-- This trigger also protects the calculation if an RPC omits driver_amount.

create or replace function public.sync_driver_earnings_amounts()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $function$
begin
  new.driver_amount := new.delivery_amount;
  new.office_commission := 0;
  return new;
end;
$function$;

revoke all on function public.sync_driver_earnings_amounts() from public;
revoke all on function public.sync_driver_earnings_amounts() from anon, authenticated;

drop trigger if exists driver_earnings_sync_amounts on public.driver_earnings;
create trigger driver_earnings_sync_amounts
before insert on public.driver_earnings
for each row
execute function public.sync_driver_earnings_amounts();
