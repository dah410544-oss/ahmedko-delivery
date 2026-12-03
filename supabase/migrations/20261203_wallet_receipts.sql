-- AHMEDKO wallet receipt upload (private storage)
-- Run once in Supabase SQL Editor.
alter table public.wallet_topup_requests
  add column if not exists receipt_path text;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'wallet-receipts',
  'wallet-receipts',
  false,
  5242880,
  array['image/jpeg','image/png','image/webp','application/pdf']
)
on conflict (id) do update
set public = false,
    file_size_limit = 5242880,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "wallet receipt owner upload" on storage.objects;
create policy "wallet receipt owner upload"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'wallet-receipts'
  and (storage.foldername(name))[1] = auth.uid()::text
);

drop policy if exists "wallet receipt owner or admin read" on storage.objects;
create policy "wallet receipt owner or admin read"
on storage.objects for select to authenticated
using (
  bucket_id = 'wallet-receipts'
  and (
    (storage.foldername(name))[1] = auth.uid()::text
    or public.is_admin()
  )
);

create or replace function public.wallet_attach_topup_receipt(
  p_request_id uuid,
  p_receipt_path text
)
returns boolean
language plpgsql
security definer
set search_path = public, storage
as $$
declare
  v_user_id uuid := auth.uid();
  v_request public.wallet_topup_requests%rowtype;
begin
  if v_user_id is null then
    raise exception 'يجب تسجيل الدخول أولاً';
  end if;
  if p_receipt_path is null
     or p_receipt_path !~ ('^' || v_user_id::text || '/' || p_request_id::text || '/[^/]+$') then
    raise exception 'مسار الإيصال غير صالح';
  end if;
  select * into v_request
  from public.wallet_topup_requests
  where id = p_request_id and user_id = v_user_id
  for update;
  if not found then
    raise exception 'طلب الشحن غير موجود';
  end if;
  if v_request.status <> 'pending' then
    raise exception 'لا يمكن تعديل إيصال طلب تمت مراجعته';
  end if;
  if not exists (
    select 1 from storage.objects
    where bucket_id = 'wallet-receipts' and name = p_receipt_path
  ) then
    raise exception 'لم يتم العثور على الملف المرفوع';
  end if;
  update public.wallet_topup_requests
  set receipt_path = p_receipt_path
  where id = p_request_id;
  return true;
end;
$$;

revoke all on function public.wallet_attach_topup_receipt(uuid,text) from public;
grant execute on function public.wallet_attach_topup_receipt(uuid,text) to authenticated;
