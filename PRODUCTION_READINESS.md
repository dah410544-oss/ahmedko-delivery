# AHMEDKO DELIVERY — Production Readiness

Last repository audit: 2026-12-24
Repository: `dah410544-oss/ahmedko-delivery`
Production commission: **16% office / 84% driver**
Currency: **ILS (₪)**
Android application ID: `com.ahmedko.delivery`

## Latest build evidence — 2026-12-24

The premium reference-inspired native home redesign is committed in `_app/index.html` and included in the Android local web bundle. It includes the navy/gold crown identity, hero scooter artwork, search, four service categories, a live featured-store row (up to five actual active stores), wallet and assistant shortcuts, and five-item bottom navigation. The money-transfer information page includes the approved preliminary region list and remains interest-only; it does not accept funds or create transfers.

Latest workflow evidence:
- Web validation on commit `d45a673407562ee870f3ca697c7d9cdcd628491e`: run `51635962871` — success. Dependency audit found 0 vulnerabilities; release validation passed; JavaScript syntax check passed for 24 scripts.
- GitHub Pages deployment on the same commit: run `51635962765` — success.
- Android preview APK on commit `ebcf8f999f5fc42e1c637e0c302c0aec8e71e137`: run `51635477484` — success. Artifact `AHMEDKO-DELIVERY-preview-debug`, 4,080,897 bytes; APK archive integrity and bundled app assets inspected on 2026-12-24. It is debug-signed only, not a release-signed APK/AAB.
- The deprecated GitHub release action was replaced with the GitHub CLI in commit `d45a673407562ee870f3ca697c7d9cdcd628491e`; validation and Pages deployment both passed after that workflow change.

The Android artifact is a **debug preview only**, not a release-signed APK/AAB and not suitable for Google Play publication. It is available for UI/device testing only. Debug APK signing is not proof that it can update an already installed production-signed app; test installation separately and do not uninstall the existing app until the permanent release key is recovered.

The signed Android workflow remains blocked by the persistent keystore validation failure recorded on 2026-12-13: the decoded keystore could not be opened with the configured store password (`Keystore was tampered with, or password was incorrect`). Do not create or rotate a signing key to work around this. The official signed release must use the original permanent keystore and all four correctly matched secrets.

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
