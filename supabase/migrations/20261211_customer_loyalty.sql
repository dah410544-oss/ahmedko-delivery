-- AHMEDKO DELIVERY — auditable customer loyalty points
-- Additive migration. Run only after reviewing a production backup.
-- Points are separate from cash balance and cannot be transferred or withdrawn.
-- The office awards a point only after independently confirming delivery completion
-- and payment. This migration does not infer payment from order status.

begin;

create table if not exists public.customer_loyalty_transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  order_id uuid references public.orders(id) on delete restrict,
  transaction_type text not null check (transaction_type in ('earned','redeemed','adjustment')),
  points_delta integer not null check (points_delta <> 0),
  description text not null,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create index if not exists customer_loyalty_transactions_user_created_idx
  on public.customer_loyalty_transactions(user_id, created_at desc);

create unique index if not exists customer_loyalty_one_earned_point_per_order
  on public.customer_loyalty_transactions(order_id)
  where transaction_type = 'earned' and order_id is not null;

alter table public.customer_loyalty_transactions enable row level security;

drop policy if exists "Customers read own loyalty transactions" on public.customer_loyalty_transactions;
create policy "Customers read own loyalty transactions"
  on public.customer_loyalty_transactions for select to authenticated
  using (user_id = (select auth.uid()) or public.is_admin());

revoke all on public.customer_loyalty_transactions from anon, authenticated;
grant select on public.customer_loyalty_transactions to authenticated;

create or replace function public.admin_award_order_loyalty_point(
  p_order_id uuid,
  p_payment_verified boolean
)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public
as $function$
declare
  v_order public.orders%rowtype;
  v_existing uuid;
begin
  if auth.uid() is null or not public.is_admin() then
    raise exception 'غير مصرح: اعتماد نقاط الولاء للمكتب فقط.';
  end if;

  if p_payment_verified is distinct from true then
    raise exception 'يجب على المكتب التحقق من استلام أجرة الطلب قبل منح النقطة.';
  end if;

  select * into v_order
  from public.orders
  where id = p_order_id
  for update;

  if not found then
    raise exception 'الطلب غير موجود.';
  end if;

  if v_order.status::text <> 'delivered' then
    raise exception 'تُمنح النقطة بعد اكتمال التسليم فقط.';
  end if;

  if v_order.customer_user_id is null then
    raise exception 'الطلب غير مرتبط بحساب عميل موثّق؛ لا يمكن إسناد النقاط بأمان.';
  end if;

  select id into v_existing
  from public.customer_loyalty_transactions
  where order_id = p_order_id and transaction_type = 'earned';

  if v_existing is not null then
    return jsonb_build_object('success', true, 'already_awarded', true, 'transaction_id', v_existing);
  end if;

  insert into public.customer_loyalty_transactions(
    user_id, order_id, transaction_type, points_delta, description, created_by
  ) values (
    v_order.customer_user_id,
    p_order_id,
    'earned',
    1,
    'نقطة ولاء عن طلب مكتمل ومدفوع بعد مراجعة المكتب',
    auth.uid()
  )
  returning id into v_existing;

  return jsonb_build_object('success', true, 'already_awarded', false, 'points_awarded', 1, 'transaction_id', v_existing);
end;
$function$;

revoke all on function public.admin_award_order_loyalty_point(uuid,boolean) from public, anon;
grant execute on function public.admin_award_order_loyalty_point(uuid,boolean) to authenticated;

commit;
notify pgrst, 'reload schema';

-- Redemption is intentionally not enabled in this migration:
-- the exact 10-point reward (free delivery vs. free order and its value cap)
-- must be approved before points can be spent.
