-- RETIRED: this historical 16% script must not be run.
-- There is no percentage commission; the compatibility setting is 0 / ILS.
-- Both historical percentage update scripts are retired and perform no update.
do $$
begin
  raise exception 'This 16 percent commission script is retired. Ahmedko has no percentage commission; use WhatsApp agreement per order. No changes made.';
end $$;
