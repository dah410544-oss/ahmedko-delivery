# AHMEDKO DELIVERY — Production Readiness

Last repository audit: 2026-12-24
Repository: `dah410544-oss/ahmedko-delivery`
Production commission: **16% office / 84% driver**
Currency: **ILS (₪)**
Android application ID: `com.ahmedko.delivery`

## Latest build evidence — 2026-12-24

The repository was re-audited on 2026-12-24. The latest verified source commit at the time of the audit was `ec7dec26d90161b30fab74335316193048dd2188`.

- GitHub Pages deployment run `51638206395` — success.
- Web validation run `51638206425` — success.
- Android preview build run `51638206474` — success; artifact `AHMEDKO-DELIVERY-preview-debug`, 4,080,893 bytes, retained until 2027-01-07.
- The preview artifact is a **debug APK only**. It is not the permanent-key release APK and is not a Play Store AAB.
- GitHub Releases was empty at the audit time; the public download portal correctly keeps the official APK button disabled until it finds a non-draft, non-prerelease `android-vN` release containing a non-empty `app-release.apk`.
- The signed release workflow is manual-only and requires the original permanent keystore plus four correctly matched GitHub Actions secrets. Do not generate a replacement key to bypass a password or alias error.
- The public branding change to `أحمدكو | AHMEDKO GO` passed web validation and Pages deployment on the audited commit.
- A subsequent maintenance commit copies `terms.html` into the Pages output because the portal links to that page. Its deployment must be verified from the workflow run associated with the newer commit before declaring the fix live.

This section records build evidence only. It does not prove that the app has been installed over a prior signed build, that Supabase production migrations are applied, or that real customer/driver/restaurant transactions have passed acceptance testing.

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
