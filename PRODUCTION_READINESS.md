# AHMEDKO DELIVERY — Production Readiness

Last repository audit: 2026-12-19  
Repository: `dah410544-oss/ahmedko-delivery`  
Production commission: **16% office / 84% driver**  
Currency: **ILS (₪)**  
Android application ID: `com.ahmedko.delivery`

This checklist records what is present in the repository and what still requires a live Supabase check, credentials, or real-device testing. A file existing in GitHub does not mean its SQL has already been applied to Supabase.

## Verified in the repository

- Customer marketplace and order flow: `_app/index.html`, `customer.html`.
- Driver portal: `driver.html` — email/password authentication, driver application, office approval gate, assigned-order list, pickup/delivery status RPC, WhatsApp/phone contact links, realtime channel and periodic refresh.
- Restaurant portal: `restaurant.html` — store-user access, store orders, order status transitions and realtime refresh.
- Office dashboard: `admin.html` — driver applications, order assignment/workflow, store/catalogue administration, finance, wallet and diagnostics sections.
- Customer wallet and order payment pages: `wallet.html`, `customer.html`.
- Installable web-app route and separate public download portal: `app/` (generated during Pages deployment) and `index.html`.
- Capacitor Android wrapper uses the existing package ID and a local web bundle (`www/`); it is not intended to load the public download portal inside the Android app.
- Supabase SQL files cover driver lifecycle, customer order linking/tracking, restaurant portal, wallet, realtime, performance and production hardening.

## Build evidence

The latest successful Actions runs verified for commit `ec7b2032d20fe060d35e9d15fcfc6198982e594a` (2026-12-13) are:

- Web validation: run `49164742679` — success.
- GitHub Pages deployment: run `49164742665` — success.
- Android preview APK: run `49164742733` — success; generated a **debug preview artifact**, not an official signed release. Artifact `AHMEDKO-DELIVERY-preview-debug`, 4,070,547 bytes, expires 2026-12-27.

The signed Android workflow was also inspected: run `49165253680` (attempt 128) failed during persistent keystore validation. The decoded keystore could not be opened with the configured store password (`Keystore was tampered with, or password was incorrect`). The Android project preparation and dependency audit passed, but signed APK/AAB creation and upload were skipped. This is a verified release blocker, not a build-code failure. Never rotate the signing key or change the package ID to work around it.

## Newly added operating documents\n\n- `docs/OPERATIONS_RUNBOOK_AR.md` — Arabic daily operating procedure for orders, drivers, restaurants, 16%/84% settlement, wallet review, complaints and shift closing. It is an internal procedure draft and must be formally approved.\n- `terms.html` — initial Arabic terms-of-use page, linked from the public download portal. It requires local legal review before being treated as final contractual terms.\n\n## Remaining product work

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
