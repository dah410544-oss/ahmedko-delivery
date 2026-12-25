-- AHMEDKO DELIVERY: email-authenticated wallet compatibility patch.
-- Applied to the live Supabase project on 2026-12-25.
-- No wallet balances, top-up requests, transactions, orders, rates or commission values are changed.
-- Signed-in customers may top up using their email-authenticated session.
-- Wallet payment remains restricted to the order owner and office-confirmed orders.

create or replace function public.wallet_request_topup(
  p_amount numeric,
  p_payment_method text,
  p_payment_reference text default null
)
returns uuid
language plpgsql
security definer
set search_path = pg_catalog, public
as $function$
declare
  v_request_id uuid;
  v_user_id uuid := auth.uid();
begin
  if v_user_id is null then
    raise exception 'يرجى تسجيل الدخول أولاً.';
  end if;
  if p_amount is null or p_amount < 1 or p_amount > 50000 then
    raise exception 'مبلغ الشحن يجب أن يكون بين 1 و50000 شيكل.';
  end if;
  if p_payment_method not in ('palpay','jawwal_pay','bank_transfer','cash') then
    raise exception 'وسيلة الدفع غير معتمدة.';
  end if;
  if length(coalesce(p_payment_reference,'')) > 120 then
    raise exception 'رقم المرجع طويل جداً.';
  end if;

  insert into public.customer_wallets(user_id)
  values (v_user_id) on conflict (user_id) do nothing;

  insert into public.wallet_topup_requests(user_id, amount, payment_method, payment_reference)
  values (v_user_id, round(p_amount,2), p_payment_method, nullif(trim(p_payment_reference),''))
  returning id into v_request_id;

  return v_request_id;
end;
$function$;

revoke all on function public.wallet_request_topup(numeric,text,text) from public, anon;
grant execute on function public.wallet_request_topup(numeric,text,text) to authenticated;

create or replace function public.wallet_pay_delivery_order(p_order_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public
as $function$
declare
  v_user_id uuid := auth.uid();
  v_phone text;
  v_phone_digits text;
  v_order public.orders%rowtype;
  v_balance numeric(12,2);
  v_new_balance numeric(12,2);
  v_existing_id uuid;
begin
  if v_user_id is null then
    raise exception 'يرجى تسجيل الدخول أولاً.';
  end if;

  select u.phone into v_phone
  from auth.users u
  where u.id = v_user_id and u.phone_confirmed_at is not null;

  if v_phone is not null then
    v_phone_digits := right(regexp_replace(v_phone, '[^0-9]', '', 'g'), 9);
    if length(v_phone_digits) <> 9 then v_phone_digits := null; end if;
  end if;

  select * into v_order
  from public.orders where id = p_order_id for update;
  if not found then raise exception 'الطلب غير موجود.'; end if;

  if v_order.customer_user_id is not null then
    if v_order.customer_user_id <> v_user_id then
      raise exception 'هذا الطلب لا يخص حسابك.';
    end if;
  else
    if v_phone_digits is null
       or right(regexp_replace(coalesce(v_order.customer_phone, ''), '[^0-9]', '', 'g'), 9) <> v_phone_digits then
      raise exception 'هذا الطلب غير مرتبط بحسابك. يرجى التواصل مع خدمة العملاء.';
    end if;
  end if;

  if v_order.status <> 'confirmed' then
    raise exception 'يمكن الدفع من المحفظة بعد تأكيد الطلب من مكتب أحمدكو فقط.';
  end if;
  if v_order.delivery_price is null or v_order.delivery_price <= 0 then
    raise exception 'أجرة التوصيل لم تعتمد بعد.';
  end if;

  select id into v_existing_id
  from public.wallet_transactions
  where order_id = p_order_id and transaction_type = 'delivery_debit';

  if v_existing_id is not null then
    select balance into v_balance from public.customer_wallets where user_id = v_user_id;
    return jsonb_build_object('success',true,'already_paid',true,
      'transaction_id',v_existing_id,'balance',coalesce(v_balance,0));
  end if;

  insert into public.customer_wallets(user_id)
  values (v_user_id) on conflict (user_id) do nothing;

  select balance into v_balance
  from public.customer_wallets where user_id = v_user_id for update;
  if v_balance < v_order.delivery_price then
    raise exception 'رصيد محفظتك غير كافٍ. اشحن رصيدك ثم حاول مجدداً.';
  end if;

  update public.customer_wallets
  set balance = balance - v_order.delivery_price, updated_at = now()
  where user_id = v_user_id returning balance into v_new_balance;

  insert into public.wallet_transactions(
    user_id, order_id, transaction_type, amount, balance_after, description, created_by
  ) values (
    v_user_id, p_order_id, 'delivery_debit', -v_order.delivery_price,
    v_new_balance, 'دفع أجرة طلب توصيل من محفظة أحمدكو', v_user_id
  ) returning id into v_existing_id;

  return jsonb_build_object('success',true,'already_paid',false,
    'transaction_id',v_existing_id,'order_id',p_order_id,
    'paid_amount',v_order.delivery_price,'balance',v_new_balance);
end;
$function$;

revoke all on function public.wallet_pay_delivery_order(uuid) from public, anon;
grant execute on function public.wallet_pay_delivery_order(uuid) to authenticated;

notify pgrst, 'reload schema';
