# AHMEDKO DELIVERY — Production Readiness

Last repository audit: 2026-12-25
Repository: `dah410544-oss/ahmedko-delivery`
Delivery fare policy: **no Ahmedko percentage commission; WhatsApp-agreed fare per order**
Currency: **ILS (₪)**
Android application ID: `com.ahmedko.delivery`

## Live corrections — 2026-12-25

- Applied and verified `20261224_customer_email_order_access.sql` against the live AHMEDKO-DELIVERY Supabase project. Customer order history now requires a signed-in, email-confirmed account and returns only rows whose `customer_user_id = auth.uid()`; the legacy phone-confirmation requirement is removed. Existing unlinked orders are intentionally not auto-claimed.
- Applied and verified `20261225_route_customer_orders_through_rpc.sql`. Removed the broad direct INSERT policy on `public.orders`; guest and authenticated order creation remain available through the validated SECURITY DEFINER `create_customer_order()` RPC only.
- Historical audit note: the office setting was 16% / ILS at that checkpoint. It was later changed to 22%, then retired on 2026-12-25; the current live setting is 0% (compatibility value only), ILS.
- Added a team-account password-recovery flow to `account.html`. It sends a recovery link to the entered team email, then allows a new password only after Supabase returns a PASSWORD_RECOVERY session. The custom-domain and PWA account URLs still need to be added to Supabase Authentication → URL Configuration before recovery links are considered ready.
- The intended management email `dah410544@gmail.com` is confirmed but does not yet have an `admin` role. The existing admin role remains attached to the previous account; do not remove it until the new account can sign in and its admin access is verified.
- GitHub Actions web validation and GitHub Pages deployment completed successfully for commit `a8d843b04bfc5a905ebf6486c3ed9e9c8487a2c6` (runs `51686032828` and `51686032810`). The Android preview build initially hit a Gradle distribution download timeout; the wrapper timeout was raised to 120 seconds. Android preview run `51686411769` then completed successfully and uploaded `AHMEDKO-DELIVERY-preview-debug` (debug-only, not an official signed release).

## Latest build evidence — 2026-12-24 evening

Latest repository audit commit: `9e1412ff086ce832e6c70685616c2b23fe71fc73` on `main`.

- The preceding hosted-app validation and Pages deployment on commit `67d6fd8e88a19ba0964b032496678a88ab6c6152` both completed successfully (runs `51640357825` and `51640357894`).
- A PWA install-routing defect was found: the manifest under `/app/` pointed its `id`, `start_url`, and `scope` at the site root. This could make an installed web app open the public download portal rather than the application.
- Fixed `manifest.webmanifest` so all three values point to `/ahmedko-delivery/app/`, and strengthened `scripts/validate-release.mjs` to reject a root-scoped manifest.
- The Pages deployment, web validation, and Android preview workflows for the latest fix were queued at the time of this record. Do not call this correction live until those runs succeed and the hosted manifest is checked.
- GitHub Releases remains empty. There is no official signed APK or Play Store AAB published.
- The last known Android preview artifact is debug-only; it cannot be represented as a permanent-key release or assumed compatible with an already installed APK.
- `capacitor.config.json` now uses display name `أحمدكو` and retains package ID `com.ahmedko.delivery`.
- The current `icon.svg` is a generic A/road/parcel graphic, not the owner's approved Arabic Ahmedko wordmark with its gold crown. Do not publish it as the final brand icon; obtain the official source artwork first.
- Supabase production schema, RLS, RPC definitions, realtime publication, wallet balances, and SMTP/FCM configuration have not been inspected through a live project connection in this audit. SQL files in GitHub are not proof of deployment.
- Android signing keystore identity and the four signing secrets have not been verified. Do not run the signed-release workflow until the original permanent keystore, alias, passwords, and any previously distributed certificate are matched.
- The `main` branch is not protected. No branch-protection setting was changed because that could disrupt the current direct-push workflow without an agreed review/merge process.

This evidence covers repository files and GitHub Actions only. It does not prove successful installation on the owner's phone, production database safety, real transaction acceptance, or Play Store readiness.


## Live security and restaurant portal corrections — 2026-12-25

- Pinned `public.calculate_driver_earnings()` search path to `pg_catalog, public`.
- Retired the unused legacy `public.place_store_order()` RPC and public driver directory `public.get_available_drivers()` by revoking browser execution from `public`, `anon`, and `authenticated`; the current app uses the authenticated delivery-linked restaurant checkout instead.
- Restricted `public.is_admin()` execution to `authenticated` users; anonymous callers cannot query the helper.
- Applied the restaurant portal schema and RPCs that were present in the repository but missing from the live database: `store_orders.delivery_order_id`, its foreign key and unique index, guarded `create_store_order_for_delivery()`, and `restaurant_update_order_status()`.
- Verified both restaurant RPCs are `SECURITY DEFINER`, have pinned `search_path=pg_catalog, public`, and are executable by `authenticated` but not `anon`. The create RPC checks `auth.uid()` owns the linked `orders.customer_user_id` delivery order before creating the store inbox order.
- Verified `get_my_customer_orders()` remains authenticated-only and `create_customer_order()` remains available to `anon` and `authenticated` for the intended guest-order path.
- Historical audit note: office commission was **16%** / ILS at that checkpoint; the temporary 22% policy was later retired. Current policy is no percentage commission.
- Reproducible SQL is recorded in `supabase/migrations/20261225_live_security_and_restaurant_portal.sql`.

These checks do not replace end-to-end tests with separate customer, restaurant, driver, and office accounts. Password-recovery Redirect URLs in Supabase Auth still need configuration before the new management account can be activated; the existing admin role remains in place until the replacement account is verified.

## Verified in the repository

- Customer marketplace and order flow: `_app/index.html`, `customer.html`.
- Driver portal: `driver.html` — email/password authentication, driver application, office approval gate, assigned-order list, pickup/delivery status RPC, WhatsApp/phone contact links, realtime channel and periodic refresh.
- Restaurant portal: `restaurant.html` — store-user access, store orders, order status transitions and realtime refresh.
- Office dashboard: `admin.html` — driver applications, order assignment/workflow, store/catalogue administration, finance, wallet and diagnostics sections.
- Customer wallet and order payment pages: `wallet.html`, `customer.html`.
- Installable web-app route and separate public download portal: `app/` (generated during Pages deployment) and `index.html`.
- Capacitor Android wrapper uses the existing package ID and a local web bundle (`www/`); it is not intended to load the public download portal inside the Android app.
- Supabase SQL files cover driver lifecycle, customer order linking/tracking, restaurant portal, wallet, realtime, performance and production hardening.

## Remaining product work

### Driver experience
- Driver portal now includes a personal earnings list (latest 100 entries, pending vs paid). Live RLS permits an approved, active driver to SELECT only rows linked to their own driver profile; drivers cannot update or manage earnings. A consolidated daily/weekly/monthly statement remains future work.
- Add availability / break / shift controls only after the office workflow and database representation are agreed.
- Add dispatch offer accept/decline and multi-stop route handling only if the dispatch model is implemented server-side; do not simulate assignment in the browser.
- Consider delivery proof / customer OTP as a later secure workflow.
- Replace page-only notification claims with tested native push delivery. Current driver page uses an active-page realtime channel and periodic refresh; this is not guaranteed background push after the app is closed.

### Customer and restaurant experience
- Test a real customer account, order creation, price confirmation, wallet payment, and customer order history.
- Test one real restaurant order end-to-end: product availability, subtotal, delivery order link, store acceptance/preparation/ready/completed transitions, and driver handoff.
- Test notifications on supported Android devices; current browser notifications are not proof of background FCM delivery.

### Office operations
- Test new-order alert, manual price setting, driver approval, assignment, pickup, delivery, earnings creation, and payment settlement.
- Confirm office-only access to all finance, wallet review, driver administration and diagnostics functions.
- Confirm every order is assigned once only and that cancelled / unpriced orders cannot create driver earnings.

## Required live Supabase verification

1. Run `supabase/diagnose_live_database.sql` and `supabase/diagnose_orders_wallet_security.sql` in the AHMEDKO-DELIVERY project. Save all result sets.
2. Verify the actual columns, constraints, RLS policies and function definitions before applying migrations. In particular, re-check the previously identified customer-order insert-policy risk: customers must not be able to choose order status, driver assignment, or delivery price.
3. Compare the live schema with `supabase/PRODUCTION_SETUP.md`. Apply only missing, reviewed migrations in its documented order, after a backup.
4. Verified live driver self-read access and office finance access for `driver_earnings`; the personal earnings screen is now implemented. Still test with separate real driver and admin accounts.
5. Confirm the single live `business_settings` row has the compatibility value `office_commission_percent = 0` and currency `ILS`; the app and earnings lifecycle must not calculate a percentage commission.
6. Verify Realtime publication membership for `orders`, `drivers`, `store_orders` and catalogue tables. Realtime respects RLS.

No production SQL migration should be assumed applied merely because its file is committed.

## Official Android release gate

The signed release workflow is manual: `.github/workflows/android-release.yml`.

It requires the same persistent signing keystore and all four GitHub Actions secrets:

- `ANDROID_KEYSTORE_BASE64`
- `ANDROID_KEY_ALIAS`
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_PASSWORD`

Never create a replacement signing key for an already distributed app. Never place keystore bytes or passwords in the repository or chat. Until the existing keystore is verified and the signed release workflow succeeds, keep the website APK button clearly marked as pending and do not publish the debug preview as the official app.

## Release acceptance tests

- [ ] Live Supabase diagnostics reviewed and security gaps closed.
- [ ] Customer order, manual pricing and customer tracking tested on real accounts.
- [ ] Restaurant order tested end-to-end.
- [ ] Driver approval, assignment, pickup and delivery tested.
- [ ] A delivered order records the full WhatsApp-agreed fare as the driver's amount and zero Ahmedko commission.
- [ ] Wallet top-up receipt reviewed and approved by office; wallet checkout tested.
- [ ] Office notifications and customer/driver notifications tested on real Android devices.
- [ ] Android signed APK and AAB built with the existing permanent keystore.
- [ ] Signed APK installed and updated over the same package on at least two Android devices.
- [ ] Public download portal points only to the verified signed release.
- [ ] Google Play listing, privacy declarations, screenshots and policy checks completed before store submission.

## Latest pricing and transfer-scope verification — 2026-12-25

- Live Supabase verification confirms one office settings row with `office_commission_percent = 0` and `currency = ILS`.
- Live Supabase currently has **zero active delivery-rate rows**. Do not enable automatic delivery-price calculation until approved route/vehicle rates are imported and checked.
- The live public schema currently has **no transfer-related tables**. The “مسارات” page is an interest-only WhatsApp inquiry form; it does not create transfer requests, store beneficiary details, accept funds, or execute remittances.
- WhatsApp price messages are not accessible to this system directly. Price entries must be extracted from user-provided screenshots/export, reviewed route-by-route and amount-band-by-amount-band, and explicitly approved before any database import.
- No fixed delivery tariffs or automatic price lookup are used. Each driver fare is agreed with the customer over WhatsApp and entered manually by the office. This policy is separate from any future financial-transfer pricing.
- Before implementing amount bands, confirm whether “amount” means the **value of a financial transfer** or the **declared value of goods/parcels**. These are different pricing models and must not be conflated.

## Latest independent verification — 2026-12-25 (after commit c56b4a8)

- GitHub Actions for commit `c56b4a824fe84e936796770c1d34e588e7b312dd` completed successfully:
  - Web release validation: run `51686736580`.
  - GitHub Pages build and deployment: run `51686736536`.
  - Android preview APK: run `51686736577`.
- The Android run uploaded artifact `AHMEDKO-DELIVERY-preview-debug` (artifact ID `17808972091`, about 4.1 MB, retained until 2027-01-07). It is a verified **debug preview only**, not a permanent-key signed release and not for public release.
- Earlier runs `51686724536` and `51686710256` were cancelled while newer pushes were being processed. The workflows use `concurrency.cancel-in-progress: true`; these cancellations explain the extra GitHub notifications and are not evidence that the latest build failed.
- At that historical check, the misspelled domain `ahmedk-dahbour.cc.cd` was tested and did not open. The canonical registered domain is `ahmedk-dahbour.cc.cd`; its DNS and site access were subsequently confirmed by the owner. The app canonical URL, robots.txt and sitemap are now aligned to the correct spelling.
- Re-ran the Supabase security advisor. Findings requiring follow-up:
  - Leaked-password protection is disabled in Supabase Auth; this is a dashboard-level setting and was not changed.
  - `public.test_ahmedko` has RLS enabled but no policies; the table currently has zero rows. It was left untouched rather than dropped without owner confirmation.
  - The advisor flags SECURITY DEFINER RPCs callable by authenticated users. The reviewed office/driver/customer/wallet/restaurant functions have role-specific checks in their bodies and are not executable by `anon`, except `create_customer_order()`, which intentionally supports guest orders and validates submitted fields/regions. Continue endpoint-by-endpoint review; do not broadly revoke these RPCs because that would break app workflows.
  - Several policies are reported under the anonymous-access lint even though their role target is `authenticated`; the live `auth.users` table contained zero anonymous users at this check. Public-read policies for active catalog/regions/announcements remain intentionally available.
  - Confirmed the retired `place_store_order()` and `get_available_drivers()` functions are executable by neither `anon` nor `authenticated`.
- Historical audit note: no order, wallet balance, driver assignment, pricing, or commission data was changed during that audit. At that time the commission was 16% / ILS; this was superseded by the later 22% update below.
- No end-to-end customer/restaurant/driver transaction was created. The production app is still not accepted for public launch; the existing signing keystore and the new management account's recovery/admin access remain outstanding.

## Latest production follow-up — 2026-12-25

- Corrected the app canonical/Open Graph URL, robots.txt sitemap URL and sitemap entry to `https://ahmedk-dahbour.cc.cd/` (the registered `ahmedko` spelling).
- Applied and recorded `20261225_email_wallet_compatibility.sql`: email-authenticated customers can request wallet top-ups and pay orders linked to their own Auth ID; legacy guest orders still require a verified phone match; payments require office confirmation and are idempotent.
- Created private internal rollback snapshots of customer wallets, wallet transactions, top-up requests, orders, business settings and the prior payment function before changing wallet RPCs.
- Executed rollback-only SQL acceptance tests: a linked customer payment debited once, a retry did not debit twice, and a pending top-up request could be created from an authenticated session. Test rows were rolled back; no test order, test transaction or test top-up was retained.
- Added missing foreign-key indexes and removed the duplicate equivalent partial wallet-payment index. Verified all 12 added indexes and the single retained unique payment index.
- Historical audit note: office commission was 16% / ILS at that checkpoint; superseded by the later 22% update.
- Latest source validation completed successfully before the final documentation-only updates. The newest website and web-release workflows were queued/in progress at the time of this note and must finish successfully before relying on the deployed output.
- Remaining launch gates: build the permanent-key signed APK/AAB using the existing keystore; install and update-test that signed APK on a real Android device; test customer, office, driver and restaurant workflows with their separate real accounts; enable leaked-password protection in Supabase Auth; and verify admin account recovery. Do not publish a promotional launch post until these gates are complete.
- The generic Supabase SECURITY DEFINER lint remains visible. The reviewed customer, wallet, office, driver and restaurant RPCs enforce identity/role/ownership checks; guest order creation intentionally remains available to `anon` through its validated RPC only. The advisor's anonymous-access and policy-performance warnings still require dashboard-level review; do not mass-revoke client RPC grants or public catalog read policies.


## Live follow-up — 2026-12-25 (wallet and publication gate)

- Historical audit note: after the wallet changes at that checkpoint, internal rollback snapshots matched live row counts (customer wallets 1, wallet transactions 1, top-up requests 1, orders 6); commission was then 16% / ILS. The later owner-approved 22% update supersedes that rate.
- Replaced `wallet_request_topup(numeric,text,text)` so email-OTP authenticated users can create top-up requests without phone verification. The function rejects unauthenticated callers, validates the amount (1–50,000 ILS), method and reference length, and is executable by `authenticated` only (not `anon`). The matching source migration is `supabase/migrations/20261225_wallet_topup_email_auth.sql`.
- Re-verified the critical RPC grants: customer/office/driver/restaurant RPCs are not executable by `anon`, except `create_customer_order()` which intentionally supports validated guest orders. The wallet payment and top-up RPCs require an authenticated session. Admin/driver/restaurant functions retain their in-function identity/ownership checks; do not mass-revoke SECURITY DEFINER grants.
- GitHub Actions for commit `1abada3d1dd8db9954120eca89fc54c09c597b24` completed successfully: single-app source validation, web-release validation (including JavaScript and hosted-app checks), and GitHub Pages build/deployment. The Pages artifact was uploaded successfully. These runs did not build a signed Android APK/AAB.
- No public signed Android release has been created in this pass. The Android signing workflow remains blocked until the existing permanent JKS and its alias/passwords are verified. A previous signing check recorded a keystore-password mismatch; never generate a new signing key or replace the existing certificate to bypass it.
- The final Android icon is still blocked on the owner's approved Arabic AHMEDKO wordmark with gold crown. The current generic icon must not be represented as the approved brand mark.
- Supabase Auth leaked-password protection remains disabled and requires an owner-level dashboard setting. Password-recovery Redirect URLs and the intended management account's verified admin role remain outstanding.
- The existing live tables and wallet/order data were not changed by this audit beyond the wallet RPC definitions. No real customer transaction or public launch was performed.
- **Release decision:** keep the public APK download disabled and do not publish a launch announcement until the signed permanent-key APK is built, installed and update-tested on real Android devices, the separate customer/office/driver/restaurant end-to-end flows pass, Auth protections and management access are completed, and the approved brand icon is supplied.

- Final wallet RPC hardening: `wallet_request_topup()` now explicitly rejects a NULL payment method as well as unsupported methods; live migration `wallet_topup_reject_null_method_20261225` applied. Authenticated-only grant remains intact.


## Android signing clarification — 2026-12-25

- The earlier signing-password failure recorded above is superseded by successful signed-release workflow run 51777825580 on main commit 42503de0baeacff2156fe2fa81de3df972978f68. All release steps succeeded, including persistent keystore configuration, approved certificate fingerprint verification, signed APK/AAB verification and artifact upload. The public-publish step was intentionally skipped (owner approval input was false).
- The resulting private Actions artifact is AHMEDKO-DELIVERY-signed-release (artifact ID 17845761438); retrieve it from https://github.com/dah410544-oss/ahmedko-delivery/actions/runs/51777825580 . It is a signed candidate for device testing, not yet a public release.
- Comparing the successful signed-build commit with the current source shows no later changes to _app/, account.html, Android app configuration or other app runtime files; subsequent changes are to the download portal, validation/deployment workflow, canonical domain and documentation. Thus the signed candidate matches the current app source. Still verify install/update on physical Android devices before publishing.
- Public GitHub Release android-v129 exists and contains app-release.apk (3,457,060 bytes, SHA-256 e92e320591a5507577ca3f30c34a40e7a7dab1c540e71304202731f7af5459a4) and app-release.aab. The public release is older than the private signed candidate; the portal correctly chooses the latest published release, not a private Actions artifact.
- Do not create a new public tag/release or promotional launch post until the signed candidate is installed and update-tested on the owner phone, all role-based order flows pass, and the remaining Auth/brand gates are closed.


## Comprehensive follow-up audit — 2026-12-25

- GitHub Pages web-release validation, single-app source validation, app build, and Pages deployment completed successfully on commit `ce3e787377ff6f49bbf35a89e46068744cb6b998`. This proves the source bundle and hosted deployment pipeline, not physical-device or end-to-end business acceptance.
- The public GitHub Release remains `android-v129` with APK and AAB assets. A later private signed candidate was built and uploaded for device testing, but it has not been approved as a public release or proven as an update on the owner's Android device.
- Read-only live Supabase check: project `AHMEDKO-DELIVERY` is `ACTIVE_HEALTHY`; current migration history includes customer-order, restaurant portal, and wallet hardening migrations through `wallet_topup_reject_null_method_20261225`.
- Current Supabase issues include leaked-password protection disabled, one guest-order SECURITY DEFINER RPC (`create_customer_order`) callable by `anon` which must retain strict input/region validation, authenticated SECURITY DEFINER RPC advisories requiring endpoint-by-endpoint review, anonymous-access policy lint findings requiring review (do not mass-revoke), and RLS init-plan performance advisories. No database rows, balances, roles, policies, or settings were changed in this audit.
- The money-transfer inquiry page now validates Palestinian sender prefixes `059/056` as `+970`, Israeli sender prefixes `050/052/053/054/055/058` as `+972`, and Gaza recipient prefixes `059/056` as `+970`. It removes the local leading zero only when composing the WhatsApp international number. The page remains inquiry-only, not a money-transfer service.
- The current `icon.svg` and the public portal's inline logo both contain the Arabic «أحمدكو» wordmark and gold crown on the navy/gold palette. This supersedes the older historical notes below that described a generic placeholder icon; only final visual acceptance on the target Android device remains.
- The repository CNAME currently points to `ahmedk-dahbour.cc.cd`. The DNSHE domain spelling previously shown in owner screenshots was `ahmedk-dahbour.cc.cd` (without the second “o”). Keep DNS and CNAME unchanged until the owner confirms which domain is actually registered and intended.
- Release decision: public website deployment is technically available; AHMEDKO is **not yet cleared for a commercial launch**. Remaining gates include physical Android install/update testing, role-separated customer/office/driver/restaurant order acceptance tests, admin recovery and Auth security settings, visual confirmation of the existing Arabic wordmark with gold crown on Android screens, and domain spelling confirmation. Do not enable financial transfers or publish a launch campaign before the relevant gates are closed.


## Live security correction — 2026-12-25 (guest-order claim RPC)

- Revoked EXECUTE on `public.wallet_claim_orders_by_phone()` from `PUBLIC`, `anon`, and `authenticated` after repository-wide search found no runtime call sites in the customer UI; references were limited to SQL definitions, setup documentation, and release validation.
- Verified live privileges: `anon_can_execute=false`, `authenticated_can_execute=false`; the database owner retains access.
- This does not delete, relink, or modify any order, wallet, balance, or transaction. New signed-in orders continue linking through `create_customer_order()`; guest order creation remains enabled.
- Updated the canonical SQL and legacy hardening SQL so rerunning setup cannot restore customer execution of this retired RPC.
- Remaining: implement tested guest-order anti-abuse throttling; enable leaked-password protection in Auth settings; complete customer/driver/restaurant/office end-to-end tests. No rate limit or Auth setting was changed in this correction.


## Live customer-order anti-abuse control — 2026-12-25

- Added and applied migration `20261225_customer_order_phone_rate_limit.sql`.
- `create_customer_order()` now allows at most 3 successful submissions per normalized phone number in any rolling 10-minute window. The rule applies equally to guest and signed-in checkout.
- Requests are serialized per phone fingerprint with a transaction advisory lock. Only an HMAC fingerprint and recent request timestamps are stored in the non-API `private` schema; raw phone numbers are not copied into the limiter.
- Verified live: limiter and secret tables exist, secret initialized, anon and authenticated retain EXECUTE on customer order creation, and the retired phone-claim RPC remains unavailable to both roles.
- Ran a rollback-only database test: three requests with a test phone were accepted and the fourth was rejected with the intended limit message. The test transaction was rolled back, so no test orders or limiter timestamps were retained.
- This limit is keyed by phone number; customers sharing one phone may share the same temporary limit. No existing orders, wallet balances, transactions, or the office commission was changed to 22%.
- Leaked-password protection remains disabled and must still be enabled in Supabase Auth settings. Physical Android testing and role-based end-to-end testing remain open.


- Follow-up hardening: local Palestinian mobile formats (05x), international `+970`/`+972`, and `00970`/`00972` variants are normalized to the same national phone digits before HMAC fingerprinting. A rollback-only test under the actual `anon` database role alternated these formats; the fourth submission was rejected by the same rolling limit.
- Non-admin guard tests under the `authenticated` role confirmed that wallet top-up review, order-price approval, and driver-application review reject an ordinary signed-in user. Tests used a synthetic UUID and were rolled back; no production records were changed.


## Additional least-privilege correction — 2026-12-25

- Live database ACL review found that `anon` and `authenticated` retained unnecessary `TRUNCATE`, `REFERENCES`, and `TRIGGER` privileges on `store_orders` and `store_order_items`, despite browser write operations being routed through guarded SECURITY DEFINER RPCs.
- Revoked all direct privileges from `anon` and `authenticated` on both tables, then restored only `SELECT` for `authenticated`.
- Verified live ACLs after the change: anonymous SELECT/INSERT/TRUNCATE are false; authenticated SELECT is true while INSERT/UPDATE/DELETE/TRUNCATE are false. The trusted RPCs remain the intended write path.
- No orders, wallet balances, commission settings, or customer records were changed.


## Guest order rate-limit accuracy correction — 2026-12-25

- Moved the per-phone rolling-window counter update to after all customer input, active-region, and delivery-rate validation, immediately before the order insert.
- Invalid or incomplete submissions no longer consume one of the three allowed order attempts in ten minutes.
- The HMAC phone fingerprint, transaction-scoped advisory lock, per-phone limit, guest checkout behavior, and order validation remain unchanged.
- Applied the function replacement to the live Supabase project and verified the stored definition places the rate-limit insert after route and price validation.


## Order-table insert least privilege — 2026-12-25

- Repository search found no browser-side direct inserts into `public.orders`; customer and restaurant delivery orders use validated RPC functions.
- Revoked direct `INSERT` from `anon` and `authenticated` on `public.orders`. The `SECURITY DEFINER` guest-order RPC retains its validated insert path.
- Applied the ACL migration to live Supabase. A transaction-scoped guest-order RPC smoke test completed and rolled back; live order count remained 6.


## Current delivery fare policy — 2026-12-25

- The owner cancelled the 22% office commission. Current live `public.business_settings` has exactly one row with `office_commission_percent = 0` (compatibility value only) and `currency = ILS`.
- Each order is saved with `delivery_price = NULL`. The office contacts the customer over WhatsApp, agrees the driver's fare for the specific pickup/delivery areas and service, then enters that exact amount manually before confirming or assigning the order.
- There is no fixed tariff table, no automatic lookup from `delivery_rates`, and no percentage deduction for Ahmedko. The full agreed fare is recorded as the driver's amount; `calculate_driver_earnings()` forces `office_commission = 0` and `driver_amount = delivery_amount`.
- Live verification: 6 orders exist (4 awaiting WhatsApp fare agreement, 2 with a fare already entered); `driver_earnings` has 0 rows; `delivery_rates` has 0 rows and 0 active rates. No existing orders or balances were modified by the policy change.
- Applied migration `20261225_retire_office_commission_and_manual_whatsapp_fares` to live Supabase. It set the compatibility commission field to 0, replaced the guest order RPC while preserving its phone rate limiter, and replaced the earnings trigger. The migration is also recorded in `supabase/migrations/20261225_retire_office_commission_and_manual_whatsapp_fares.sql`.
- Updated `admin.html` to remove percentage commission and fixed rate management, show WhatsApp fare instructions, allow manual fare entry before confirmation, and display the driver's full fare in finance records.
- The customer app explains that the fare is agreed with the office over WhatsApp; no price is calculated at order submission. Customer wallet payment remains available only after the office approves an agreed fare.
- The 16% and 22% entries in older audit sections describe historical states only. Both commission update scripts are retired and must not be run.
- The corrected validator and GitHub Pages deployment both completed successfully for commit `12a648088ad5a5e30d8aa6ed21e1f79f912bd4d1`: web validation run `51817875251` passed all steps, and Pages deployment run `51817875310` completed both build and publish successfully. The separate single-app source validation also passed on commit `3b1d3e9c832cfcd81d108a88721f300719c54cc5` (run `51817807174`).
- No new APK was built or published. Do not publish an APK until signed-release and real-device acceptance gates are completed.


## Driver earnings privacy and statement — 2026-12-25

- Added migration `20261225_driver_earnings_self_read.sql` and applied it to the live Supabase project.
- The new SELECT-only RLS policy requires an authenticated user to own an active, approved driver profile matching the earnings row. The existing admin management policy remains unchanged; no driver INSERT, UPDATE, or DELETE policy was added.
- Updated `driver.html` with a personal earnings section showing order reference, agreed fare, driver amount, registration date, and pending/paid status. The section is hidden for pending, rejected, or inactive driver accounts and refreshes after an order status update.
- Verified the live policy definition and confirmed the authenticated role already has table SELECT grant; row-level visibility is controlled by RLS.
- Remaining acceptance test: sign in with a real approved driver account and verify it sees only its own rows; sign in as a different driver and verify no cross-driver rows are visible. Also verify admin settlement changes from pending to paid are reflected after refresh.


## Independent follow-up audit — 2026-12-26

### Repository and Pages
- Corrected hosted PWA manifest generation to use relative id, start_url, and scope (./) so the /app/ application remains scoped correctly on both the custom apex domain and the repository-path GitHub Pages fallback.
- Added required explicit consent before the Masarat inquiry form opens WhatsApp with sender/recipient details; the privacy-policy link is displayed next to the consent.
- GitHub Actions all passed for commit 11f54034a1fc311ec95bfc3c45c5a0f5d5de64e3: Pages deploy run 51854907639, web validation run 51854907708, single-app validation run 51854907719.
- The deploy log reports GitHub Pages deployment success and environment URL http://ahmedk-dahbour.cc.cd/. External browser checks could not retrieve either the custom domain or the GitHub Pages project URL in this audit. This is not proof of a confirmed HTTP failure, but public DNS/HTTPS availability remains unverified; confirm DNSHE status and test each route from a real phone before sharing the site as operational.

### Read-only live Supabase snapshot
- Project pqulzfhisidcatrakxsx is ACTIVE_HEALTHY; database PostgreSQL 17.12.0.002.
- Every listed table in the exposed public schema has RLS enabled.
- Counts: orders 6; stores 22; drivers 1; regions 12; delivery_rates 0; store_orders 0; customer_wallets 1; wallet_transactions 1; wallet_topup_requests 1; user_roles 1; business_settings 1.
- Orders by status: new 3 (all without price), confirmed 1, assigned 1, cancelled 1. No driver_earnings rows and no store_order_items rows. No active delivery rates; continue manual fare confirmation via WhatsApp.
- Wallet snapshot: one customer wallet, one transaction, one approved top-up, zero pending and zero rejected top-ups. No wallet balances or records were changed in this audit.
- Current business settings: currency ILS, office_commission_percent = 0; the current policy is no percentage commission and manual WhatsApp-agreed delivery fares.
- No transfer-related tables and no Supabase Edge Functions are present. Masarat remains a WhatsApp inquiry page, not an operational remittance product.

### Security and launch blockers
- Supabase Security Advisor reports leaked-password protection disabled. Enable it in Authentication password security settings before commercial onboarding.
- public.test_ahmedko has RLS enabled with no policies and zero rows. It currently denies client access; leave untouched until its purpose is confirmed.
- create_customer_order() is intentionally callable by anon as a SECURITY DEFINER RPC for guest orders. Its live definition validates customer fields, vehicle type, active region IDs, assigns new status, leaves price null, links authenticated users by auth.uid(), and enforces a rolling three-successful-orders-per-phone/10-minute limit using an HMAC fingerprint in the private schema.
- Other reviewed SECURITY DEFINER endpoints are not executable by anon; authenticated endpoints are guarded in-function by admin/driver/store ownership checks. Advisor warnings for authenticated SECURITY DEFINER calls and anonymous-access lint should be reviewed individually; do not mass-revoke RPC grants or policies, as that would break the app.
- Performance Advisor reports multiple permissive-policy warnings and unused-index informational findings. Defer cleanup until the actual query workload is observed; do not drop indexes blindly.
- No end-to-end transaction was performed. No role-based customer/office/driver/restaurant acceptance test, physical Android install/update test, or real public HTTPS reachability test is proven by these checks.
