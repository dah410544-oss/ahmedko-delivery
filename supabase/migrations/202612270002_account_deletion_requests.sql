-- Verified account deletion requests for Google Play account deletion compliance.
create table if not exists public.account_deletion_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  email text not null,
  reason text,
  status text not null default 'pending'
    check (status in ('pending','under_review','rejected','completed')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by uuid references auth.users(id) on delete set null,
  office_note text
);
create index if not exists account_deletion_requests_user_id_idx
  on public.account_deletion_requests(user_id);
create index if not exists account_deletion_requests_status_created_idx
  on public.account_deletion_requests(status,created_at desc);
create unique index if not exists account_deletion_requests_one_pending_per_user
  on public.account_deletion_requests(user_id)
  where status in ('pending','under_review') and user_id is not null;

alter table public.account_deletion_requests enable row level security;
revoke all on public.account_deletion_requests from anon;
grant select,insert on public.account_deletion_requests to authenticated;
grant update on public.account_deletion_requests to authenticated;

drop policy if exists "Users submit own account deletion requests" on public.account_deletion_requests;
create policy "Users submit own account deletion requests"
  on public.account_deletion_requests for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and lower(email) = lower((select auth.jwt()->>'email'))
    and status = 'pending'
  );

drop policy if exists "Users and admins read deletion requests" on public.account_deletion_requests;
create policy "Users and admins read deletion requests"
  on public.account_deletion_requests for select to authenticated
  using (user_id = (select auth.uid()) or public.is_admin());

drop policy if exists "Admins update account deletion requests" on public.account_deletion_requests;
create policy "Admins update account deletion requests"
  on public.account_deletion_requests for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

comment on table public.account_deletion_requests is
  'Verified user requests to delete an account. Admins review and process data deletion while retaining records required for legal/accounting obligations.';
