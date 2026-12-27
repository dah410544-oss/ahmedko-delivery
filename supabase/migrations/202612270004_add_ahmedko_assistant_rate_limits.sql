create table if not exists public.ahmedko_assistant_usage (
  bucket_key text primary key,
  window_started_at timestamptz not null default now(),
  request_count integer not null default 0 check (request_count >= 0),
  updated_at timestamptz not null default now()
);

alter table public.ahmedko_assistant_usage enable row level security;
revoke all on public.ahmedko_assistant_usage from anon, authenticated;
grant all on public.ahmedko_assistant_usage to service_role;

create or replace function public.consume_ahmedko_assistant_quota(
  p_bucket_key text,
  p_limit integer default 12,
  p_window_seconds integer default 60
) returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_count integer;
begin
  insert into public.ahmedko_assistant_usage(bucket_key,window_started_at,request_count,updated_at)
  values (p_bucket_key,now(),1,now())
  on conflict (bucket_key) do update
  set request_count = case
        when now() - public.ahmedko_assistant_usage.window_started_at >= make_interval(secs => p_window_seconds) then 1
        else public.ahmedko_assistant_usage.request_count + 1
      end,
      window_started_at = case
        when now() - public.ahmedko_assistant_usage.window_started_at >= make_interval(secs => p_window_seconds) then now()
        else public.ahmedko_assistant_usage.window_started_at
      end,
      updated_at = now()
  returning request_count into v_count;

  return v_count <= p_limit;
end;
$$;

revoke all on function public.consume_ahmedko_assistant_quota(text,integer,integer) from public, anon, authenticated;
grant execute on function public.consume_ahmedko_assistant_quota(text,integer,integer) to service_role;
