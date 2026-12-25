-- Performance-only RLS policy updates: evaluate auth.uid() once per statement.
-- These expressions preserve the existing access rules and row visibility.
begin;

alter policy "Driver reads own earnings" on public.driver_earnings
using (exists (
  select 1 from public.drivers d
  where d.id = driver_earnings.driver_id
    and d.user_id = (select auth.uid())
    and d.is_active is true
    and d.application_status = 'approved'
));

alter policy "Driver reads own profile" on public.drivers
using (user_id = (select auth.uid()));

alter policy "Driver submits own application" on public.drivers
with check (
  user_id = (select auth.uid())
  and application_status = 'pending'
  and is_active = false
);

alter policy "Driver reads assigned orders" on public.orders
using (exists (
  select 1 from public.drivers d
  where d.id = orders.driver_id
    and d.user_id = (select auth.uid())
    and d.is_active = true
    and d.application_status = 'approved'
));

alter policy "Store owners manage categories" on public.product_categories
using (
  (select public.is_admin())
  or exists (
    select 1 from public.store_users su
    where su.store_id = product_categories.store_id
      and su.user_id = (select auth.uid())
  )
)
with check (
  (select public.is_admin())
  or exists (
    select 1 from public.store_users su
    where su.store_id = product_categories.store_id
      and su.user_id = (select auth.uid())
  )
);

alter policy "Store owners manage products" on public.products
using (
  (select public.is_admin())
  or exists (
    select 1 from public.store_users su
    where su.store_id = products.store_id
      and su.user_id = (select auth.uid())
  )
)
with check (
  (select public.is_admin())
  or exists (
    select 1 from public.store_users su
    where su.store_id = products.store_id
      and su.user_id = (select auth.uid())
  )
);

alter policy "Admins manage announcements" on public.public_announcements
using (exists (
  select 1 from public.user_roles
  where user_roles.user_id = (select auth.uid())
    and user_roles.role = 'admin'
))
with check (exists (
  select 1 from public.user_roles
  where user_roles.user_id = (select auth.uid())
    and user_roles.role = 'admin'
));

alter policy "Admin and store owners read order items" on public.store_order_items
using (
  (select public.is_admin())
  or exists (
    select 1 from public.store_orders o
    join public.store_users su on su.store_id = o.store_id
    where o.id = store_order_items.order_id
      and su.user_id = (select auth.uid())
  )
);

alter policy "Admin and store owners read store orders" on public.store_orders
using (
  (select public.is_admin())
  or exists (
    select 1 from public.store_users su
    where su.store_id = store_orders.store_id
      and su.user_id = (select auth.uid())
  )
);

alter policy "Admin and store owners update store orders" on public.store_orders
using (
  (select public.is_admin())
  or exists (
    select 1 from public.store_users su
    where su.store_id = store_orders.store_id
      and su.user_id = (select auth.uid())
  )
)
with check (
  (select public.is_admin())
  or exists (
    select 1 from public.store_users su
    where su.store_id = store_orders.store_id
      and su.user_id = (select auth.uid())
  )
);

alter policy "Users read own store links" on public.store_users
using (user_id = (select auth.uid()));

commit;
