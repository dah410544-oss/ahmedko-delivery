-- AHMEDKO DELIVERY: align top-up RPC with email OTP customer authentication.
-- Applied to the live AHMEDKO-DELIVERY Supabase project on 2026-12-25.
-- Does not modify wallet balances, orders, top-up records, transaction history, or commission.
-- Customer top-up requests require a signed-in Auth user; phone verification is not required.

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

  if p_payment_method is null
     or p_payment_method not in ('palpay','jawwal_pay','bank_transfer','cash') then
    raise exception 'وسيلة الدفع غير معتمدة.';
  end if;

  if length(coalesce(p_payment_reference,'')) > 120 then
    raise exception 'رقم المرجع طويل جداً.';
  end if;

  insert into public.customer_wallets(user_id)
  values (v_user_id)
  on conflict (user_id) do nothing;

  insert into public.wallet_topup_requests(user_id, amount, payment_method, payment_reference)
  values (v_user_id, round(p_amount,2), p_payment_method, nullif(trim(p_payment_reference),''))
  returning id into v_request_id;

  return v_request_id;
end;
$function$;

revoke all on function public.wallet_request_topup(numeric,text,text) from public, anon;
grant execute on function public.wallet_request_topup(numeric,text,text) to authenticated;

notify pgrst, 'reload schema';
