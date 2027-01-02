-- Enable office realtime notifications for customer wallet top-up requests.
-- Safe to re-run: add the table only when it is not already in supabase_realtime.

do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'wallet_topup_requests'
  ) then
    execute 'alter publication supabase_realtime add table public.wallet_topup_requests';
  end if;
end
$$;
