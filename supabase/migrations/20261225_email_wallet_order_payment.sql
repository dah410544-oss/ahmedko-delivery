-- AHMEDKO DELIVERY: allow email-authenticated owners to pay confirmed delivery orders.
-- Keeps wallet debits one-time and ownership-scoped. No balances or ledger rows are changed
-- by installing this function; a debit occurs only when the customer explicitly pays.

begin;

do $preflight$
begin
  if not exists (
    select 1 from information_schema.columns
    where table_schema='public' and table_name='orders' and column_name='customer_user_id'
  ) then
    raise exception 'The orders.customer_user_id column is required before this migration.';
  end if;

  -- Production already has this unique partial index; verify it rather than
  -- creating a duplicate index with the same predicate.
  if not exists (
    select 1 from pg_indexes
    where schemaname='public'
      and tablename='wallet_transactions'
      and indexname='wallet_transactions_one_delivery_debit_per_order'
  ) then
    raise exception 'The existing one-delivery-debit-per-order unique index is required.';
  end if;
end;
$preflight$;

create or replace function public.wallet_pay_delivery_order(p_order_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_phone text;
  v_phone_digits text;
  v_order public.orders%rowtype;
  v_balance numeric(12,2);
  v_new_balance numeric(12,2);
  v_existing_id uuid;
begin
  if auth.uid() is null then
    raise exception 'يرجى تسجيل الدخول أولاً.';
  end if;

  if not exists (
    select 1 from auth.users u
    where u.id=auth.uid() and u.email_confirmed_at is not null
  ) then
    raise exception 'يرجى تأكيد بريدك الإلكتروني أولاً.';
  end if;

  select u.phone into v_phone
  from auth.users u
  where u.id=auth.uid() and u.phone_confirmed_at is not null;

  v_phone_digits := null;
  if v_phone is not null then
    v_phone_digits := right(regexp_replace(v_phone,'[^0-9]','','g'),9);
    if length(v_phone_digits) <> 9 then
      v_phone_digits := null;
    end if;
  end if;

  select * into v_order
  from public.orders
  where id=p_order_id
  for update;

  if not found then
    raise exception 'الطلب غير موجود.';
  end if;

  if v_order.customer_user_id is distinct from auth.uid() then
    if v_order.customer_user_id is not null
       or v_phone_digits is null
       or right(regexp_replace(coalesce(v_order.customer_phone,''),'[^0-9]','','g'),9) is distinct from v_phone_digits then
      raise exception 'هذا الطلب لا يخص حسابك.';
    end if;
  end if;

  if v_order.status::text <> 'confirmed' then
    raise exception 'يمكن دفع الطلب بعد اعتماد سعره وتأكيده من المكتب فقط.';
  end if;

  if v_order.delivery_price is null or v_order.delivery_price <= 0 then
    raise exception 'لم يعتمد المكتب أجرة التوصيل بعد.';
  end if;

  select id into v_existing_id
  from public.wallet_transactions
  where order_id=p_order_id and transaction_type='delivery_debit';

  if v_existing_id is not null then
    select balance into v_balance
    from public.customer_wallets
    where user_id=auth.uid();
    return jsonb_build_object('success',true,'already_paid',true,
      'transaction_id',v_existing_id,'balance',coalesce(v_balance,0));
  end if;

  insert into public.customer_wallets(user_id)
  values(auth.uid()) on conflict(user_id) do nothing;

  select balance into v_balance
  from public.customer_wallets
  where user_id=auth.uid()
  for update;

  if v_balance < v_order.delivery_price then
    raise exception 'رصيد المحفظة غير كافٍ. اشحن رصيدك ثم أعد المحاولة.';
  end if;

  update public.customer_wallets
  set balance=balance-v_order.delivery_price,updated_at=now()
  where user_id=auth.uid()
  returning balance into v_new_balance;

  insert into public.wallet_transactions(
    user_id,order_id,transaction_type,amount,balance_after,description,created_by
  ) values (
    auth.uid(),p_order_id,'delivery_debit',-v_order.delivery_price,v_new_balance,
    'دفع أجرة توصيل الطلب رقم '||left(p_order_id::text,8),auth.uid()
  ) returning id into v_existing_id;

  return jsonb_build_object('success',true,'already_paid',false,
    'transaction_id',v_existing_id,'amount',v_order.delivery_price,'balance',v_new_balance);
end;
$function$;

revoke all on function public.wallet_pay_delivery_order(uuid) from public,anon;
grant execute on function public.wallet_pay_delivery_order(uuid) to authenticated;

create or replace function public.wallet_request_topup(
  p_amount numeric,
  p_payment_method text,
  p_payment_reference text default null
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_request_id uuid;
begin
  if auth.uid() is null then
    raise exception 'يرجى تسجيل الدخول إلى حسابك أولاً.';
  end if;

  if not exists (
    select 1 from auth.users u
    where u.id = auth.uid()
      and u.email_confirmed_at is not null
  ) then
    raise exception 'يرجى تأكيد بريدك الإلكتروني أولاً.';
  end if;

  if p_amount is null or p_amount < 1 or p_amount > 50000 then
    raise exception 'مبلغ الشحن يجب أن يكون بين 1 و50000 شيكل.';
  end if;
  if p_payment_method is null
     or p_payment_method not in ('palpay','jawwal_pay','bank_transfer','cash') then
    raise exception 'وسيلة الدفع غير معتمدة.';
  end if;
  if length(coalesce(p_payment_reference,'')) > 120 then
    raise exception 'رقم المرجع طويل جداً.';
  end if;

  insert into public.customer_wallets(user_id)
  values (auth.uid())
  on conflict (user_id) do nothing;

  insert into public.wallet_topup_requests(user_id, amount, payment_method, payment_reference)
  values (auth.uid(), round(p_amount,2), p_payment_method, nullif(trim(p_payment_reference),''))
  returning id into v_request_id;

  return v_request_id;
end;
$function$;

revoke all on function public.wallet_request_topup(numeric,text,text) from public,anon;
grant execute on function public.wallet_request_topup(numeric,text,text) to authenticated;

notify pgrst, 'reload schema';
commit;
