-- AHMEDKO: let verified admins link an existing Auth account to a store.
-- Does not create Auth users, change passwords, or expose auth.users to browser clients.
begin;

create or replace function public.admin_link_store_user(
  p_store_id uuid,
  p_email text
)
returns table (
  linked_user_id uuid,
  linked_email text,
  store_name text,
  already_linked boolean
)
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_user_id uuid;
  v_email text;
  v_store_name text;
  v_inserted integer;
begin
  if auth.uid() is null or not public.is_admin() then
    raise exception 'غير مصرح: هذه العملية متاحة لإدارة أحمدكو فقط';
  end if;

  if p_store_id is null
     or length(trim(coalesce(p_email, ''))) < 5
     or length(trim(coalesce(p_email, ''))) > 254
     or position('@' in trim(p_email)) < 2 then
    raise exception 'أدخل المتجر والبريد الإلكتروني بشكل صحيح';
  end if;

  select s.store_name into v_store_name
  from public.stores s
  where s.id = p_store_id and s.is_active is true;

  if v_store_name is null then
    raise exception 'المتجر غير موجود أو غير نشط';
  end if;

  select u.id, u.email
    into v_user_id, v_email
  from auth.users u
  where lower(u.email) = lower(trim(p_email))
  limit 1;

  if v_user_id is null then
    raise exception 'لا يوجد حساب مسجل بهذا البريد. اطلب من الشريك إنشاء حساب فريق أولاً.';
  end if;

  insert into public.store_users (store_id, user_id)
  values (p_store_id, v_user_id)
  on conflict (store_id, user_id) do nothing;

  get diagnostics v_inserted = row_count;

  return query
  select v_user_id, v_email, v_store_name, (v_inserted = 0);
end;
$function$;

revoke all on function public.admin_link_store_user(uuid, text) from public, anon;
grant execute on function public.admin_link_store_user(uuid, text) to authenticated;

commit;