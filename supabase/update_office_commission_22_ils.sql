-- RETIRED: Ahmedko no longer charges a percentage commission on driver fares.
-- Delivery fares are agreed individually with the customer over WhatsApp.
-- This historical script deliberately stops without changing any data.
do $
begin
  raise exception 'This 22 percent commission script is retired. Ahmedko commission is 0; agree each driver fare over WhatsApp. No changes made.';
end $;