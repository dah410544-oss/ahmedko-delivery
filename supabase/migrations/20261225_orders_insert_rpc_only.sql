-- Customer orders must be created through validated SECURITY DEFINER RPCs only.
revoke insert on table public.orders from anon, authenticated;
