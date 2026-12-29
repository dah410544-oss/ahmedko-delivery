-- Reconcile the production driver lifecycle with versioned migrations.
-- Idempotent: production already has the RPC and driver earnings policies; this
-- records the missing lifecycle pieces and makes fresh deployments reproducible.

begin;

alter table public.orders
  add column if not exists driver_id uuid;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conrelid = 'public.orders'::regclass
      and conname = 'orders_driver_id_fkey'
  ) then
    alter table public.orders
      add constraint orders_driver_id_fkey
      foreign key (driver_id)
      references public.drivers(id)
      on delete set null
      not valid;
  end if;
end;
$$;

alter table public.orders
  validate constraint orders_driver_id_fkey;

create index if not exists orders_driver_id_created_at_idx
  on public.orders (driver_id, created_at desc);

create unique index if not exists drivers_user_id_unique
  on public.drivers (user_id)
  where user_id is not null;

create unique index if not exists driver_earnings_order_id_unique
  on public.driver_earnings (order_id)
  where order_id is not null;

drop policy if exists "Driver reads assigned orders" on public.orders;
create policy "Driver reads assigned orders"
  on public.orders
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.drivers d
      where d.id = orders.driver_id
        and d.user_id = (select auth.uid())
        and d.is_active is true
        and d.application_status = 'approved'
    )
  );

create or replace function public.driver_update_order_status(
  p_order_id uuid,
  p_new_status text
)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public
as $function$
declare
  v_driver_id uuid;
  v_driver_active boolean;
  v_application_status text;
  v_order_driver_id uuid;
  v_current_status text;
  v_delivery_price numeric;
begin
  if auth.uid() is null then
    raise exception 'يجب تسجيل الدخول أولاً.';
  end if;

  if p_new_status not in ('picked_up', 'delivered') then
    raise exception 'الحالة المطلوبة غير مسموح بها.';
  end if;

  select d.id, d.is_active, d.application_status
    into v_driver_id, v_driver_active, v_application_status
  from public.drivers as d
  where d.user_id = auth.uid()
  for update;

  if not found
     or v_driver_active is distinct from true
     or v_application_status is distinct from 'approved' then
    raise exception 'حساب السائق غير معتمد أو غير نشط.';
  end if;

  select o.driver_id, o.status, o.delivery_price
    into v_order_driver_id, v_current_status, v_delivery_price
  from public.orders as o
  where o.id = p_order_id
  for update;

  if not found then
    raise exception 'الطلب غير موجود.';
  end if;

  if v_order_driver_id is distinct from v_driver_id then
    raise exception 'هذا الطلب غير مسند إلى حسابك.';
  end if;

  if p_new_status = 'delivered'
     and (v_delivery_price is null or v_delivery_price <= 0) then
    raise exception 'أجرة التوصيل غير محددة؛ تواصل مع الإدارة.';
  end if;

  -- Safe retry: do not duplicate earnings if a delivered status is retried.
  if v_current_status = p_new_status then
    if p_new_status = 'delivered' then
      insert into public.driver_earnings (
        driver_id, order_id, delivery_amount, payment_status, notes
      )
      values (
        v_driver_id, p_order_id, v_delivery_price, 'pending',
        'تم إنشاؤه تلقائياً عند تأكيد السائق تسليم الطلب'
      )
      on conflict (order_id) where order_id is not null do nothing;
    end if;

    return jsonb_build_object(
      'success', true,
      'status', v_current_status,
      'unchanged', true
    );
  end if;

  if not (
    (v_current_status = 'assigned' and p_new_status = 'picked_up')
    or
    (v_current_status = 'picked_up' and p_new_status = 'delivered')
  ) then
    raise exception 'تسلسل الحالة غير صحيح. يجب استلام الطلب أولاً ثم تسليمه.';
  end if;

  update public.orders
  set status = p_new_status
  where id = p_order_id;

  if p_new_status = 'delivered' then
    insert into public.driver_earnings (
      driver_id, order_id, delivery_amount, payment_status, notes
    )
    values (
      v_driver_id, p_order_id, v_delivery_price, 'pending',
      'تم إنشاؤه تلقائياً عند تأكيد السائق تسليم الطلب'
    )
    on conflict (order_id) where order_id is not null do nothing;
  end if;

  return jsonb_build_object(
    'success', true,
    'status', p_new_status,
    'unchanged', false
  );
end;
$function$;

revoke all on function public.driver_update_order_status(uuid, text) from public;
revoke all on function public.driver_update_order_status(uuid, text) from anon;
grant execute on function public.driver_update_order_status(uuid, text) to authenticated;

commit;
