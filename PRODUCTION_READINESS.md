# AHMEDKO DELIVERY — Production Readiness

Last repository audit: 2026-12-25
Repository: `dah410544-oss/ahmedko-delivery`
Production commission: **16% office / 84% driver**
Currency: **ILS (₪)**
Android application ID: `com.ahmedko.delivery`

## Live corrections — 2026-12-25

- Applied and verified `20261224_customer_email_order_access.sql` against the live AHMEDKO-DELIVERY Supabase project. Customer order history now requires a signed-in, email-confirmed account and returns only rows whose `customer_user_id = auth.uid()`; the legacy phone-confirmation requirement is removed. Existing unlinked orders are intentionally not auto-claimed.
- Applied and verified `20261225_route_customer_orders_through_rpc.sql`. Removed the broad direct INSERT policy on `public.orders`; guest and authenticated order creation remain available through the validated SECURITY DEFINER `create_customer_order()` RPC only.
- Rechecked the live office settings: commission remains 16% and currency remains ILS.
- Added a team-account password-recovery flow to `account.html`. It sends a recovery link to the entered team email, then allows a new password only after Supabase returns a PASSWORD_RECOVERY session. The custom-domain and PWA account URLs still need to be added to Supabase Authentication → URL Configuration before recovery links are considered ready.
- The intended management email `dah410544@gmail.com` is confirmed but does not yet have an `admin` role. The existing admin role remains attached to the previous account; do not remove it until the new account can sign in and its admin access is verified.
- GitHub Actions validation/deployment for the account recovery commits has not yet been confirmed. Do not claim the updated page is live until the workflow and hosted page are checked.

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
- Add a real earnings statement (daily/weekly/monthly, pending vs paid) after verifying driver-level RLS on `driver_earnings`.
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
4. Verify driver self-read access and office finance access for `driver_earnings` before adding an earnings screen.
5. Confirm the 16% commission and ILS currency in the live `business_settings` row; do not overwrite them with a duplicate settings row.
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
- [ ] 16% office / 84% driver earnings reconciled against a delivered order.
- [ ] Wallet top-up receipt reviewed and approved by office; wallet checkout tested.
- [ ] Office notifications and customer/driver notifications tested on real Android devices.
- [ ] Android signed APK and AAB built with the existing permanent keystore.
- [ ] Signed APK installed and updated over the same package on at least two Android devices.
- [ ] Public download portal points only to the verified signed release.
- [ ] Google Play listing, privacy declarations, screenshots and policy checks completed before store submission.
