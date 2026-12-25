-- RETIRED: this historical 16% script must not be run.
-- The approved current office commission is 22% / ILS.
-- Use supabase/update_office_commission_22_ils.sql only when intentionally
-- applying that setting. This file deliberately performs no update.
do $$
begin
  raise exception 'This 16 percent commission script is retired. Current approved commission is 22 percent / ILS. No changes made.';
end $$;
