-- Consolidate equivalent branch SELECT policies to avoid duplicate permissive checks.
-- Access remains: admins see all branch records; branch managers see only their own branch.
begin;

drop policy if exists "Admin reads all branch users" on public.branch_users;
drop policy if exists "Branch manager reads own branch users" on public.branch_users;
create policy "Admins and managers read permitted branch users"
on public.branch_users
for select
to authenticated
using (
  (select public.is_admin())
  or branch_id = (select public.current_user_branch_id())
);

drop policy if exists "Admin reads all branches" on public.branches;
drop policy if exists "Branch manager reads own branch" on public.branches;
create policy "Admins and managers read permitted branches"
on public.branches
for select
to authenticated
using (
  (select public.is_admin())
  or id = (select public.current_user_branch_id())
);

commit;
