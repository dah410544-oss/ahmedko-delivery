-- AHMEDKO DELIVERY: foreign-key indexes and duplicate wallet index cleanup.
-- Additive indexes only. No table rows, balances, order statuses or policies are changed.
create index if not exists branch_users_branch_id_idx on public.branch_users(branch_id);
create index if not exists delivery_rates_delivery_region_id_idx on public.delivery_rates(delivery_region_id);
create index if not exists driver_earnings_driver_id_idx on public.driver_earnings(driver_id);
create index if not exists orders_customer_user_id_idx on public.orders(customer_user_id);
create index if not exists orders_delivery_region_id_idx on public.orders(delivery_region_id);
create index if not exists orders_pickup_region_id_idx on public.orders(pickup_region_id);
create index if not exists products_category_id_idx on public.products(category_id);
create index if not exists public_announcements_created_by_idx on public.public_announcements(created_by);
create index if not exists store_order_items_product_id_idx on public.store_order_items(product_id);
create index if not exists store_orders_customer_id_idx on public.store_orders(customer_id);
create index if not exists wallet_topup_requests_reviewed_by_idx on public.wallet_topup_requests(reviewed_by);
create index if not exists wallet_transactions_created_by_idx on public.wallet_transactions(created_by);

-- A legacy migration created an identical partial unique index under a second name.
-- Keep wallet_transactions_one_delivery_debit_per_order from wallet_checkout.sql.
drop index if exists public.wallet_transactions_one_delivery_payment_per_order;
