# AHMEDKO — App Store Readiness Plan

Status: planning and repository audit only. This document does not claim that Supabase production migrations, store-console setup, signing, or end-to-end device tests have been completed.

## Product direction

AHMEDKO is one logistics platform with role-specific experiences:
- Customer: discover services, place food/store/parcel delivery requests, track orders, manage account and wallet.
- Office: triage and price requests, assign drivers, reconcile collections, handle returns and complaints.
- Driver: view assigned work only, update permitted delivery milestones, record collection/return evidence.
- Merchant/restaurant: manage its own catalog and incoming orders, prepare/hand over parcels, review its own settlements.

Use one backend and one identity system, with server-enforced role and row-level access. Never rely on hiding buttons or client-side role labels as authorization.

## Current repository audit (2026-12-11)

- Android package identifier is `com.ahmedko.delivery`.
- Capacitor config currently contains a remote `server.url` pointing to the GitHub Pages website. The Android shell therefore loads the live website rather than a self-contained bundled web build.
- `package.json` includes `@capacitor/android` and Capacitor CLI, but no `@capacitor/ios` dependency was found in the inspected manifest.
- Existing role pages include `account.html`, `customer.html`, `admin.html`, `driver.html`, and `restaurant.html`. Their presence alone does not prove that every workflow or production authorization policy is complete.
- The latest inspected website validation and Pages deployment for commit `6a99f78336e8ed46275a40b2d5874dd8ff02c931` completed successfully on 2026-12-10.
- No GitHub Release assets were returned by the inspected releases endpoint. No official signed APK/AAB or iOS archive is verified by this audit.
- Supabase is not connected to this repository audit. SQL files in GitHub are not proof that migrations have been applied to the live project.

## Architecture decision

Keep the public website/PWA and store applications distinct at the delivery layer while sharing the same secure backend:
1. Website: independently deployable to GitHub Pages; responsive, installable PWA.
2. Android: Capacitor app with the web application bundled locally; remove remote `server.url` only after a release branch has a verified offline/local bundle and tested navigation/auth flows.
3. iOS: add and configure the Capacitor iOS platform, app icons/splash assets, signing, privacy manifests as applicable, and device testing.
4. Backend: shared Supabase project, server-side RPCs, RLS, and role-specific access. Do not fork customer/order/wallet data by platform.
5. Keep one stable Android application ID and iOS bundle ID. Do not create duplicate consumer apps for each role; route users to the correct interface after authentication and authorization.

## Release gates — do not skip

### Gate A — product and UX
- Arabic RTL first, accessible typography, consistent navy/gold identity, responsive layouts.
- Clear first-use path: browse services without forced sign-in where feasible; ask for account only when needed for order history, wallet, or protected actions.
- Fast startup, lightweight images, no unnecessary animation, helpful empty/error/loading states.
- Clear delivery price before confirmation, or clearly show that office pricing is pending.
- Order reference, status timeline, support contact, cancellation/return guidance, and transparent merchant/driver handoff.
- Avoid claiming real-time tracking unless location updates are actually implemented, consented to, and tested.

### Gate B — security and operations
- Verify RLS and RPC authorization for every role with at least two separate accounts per role.
- Customer cannot read or alter another customer's orders or wallet.
- Driver sees only assigned orders and cannot set fares, commissions, settlement totals, or their own approval status.
- Merchant sees only its own store, branches, catalog, orders, and settlements.
- Office actions require explicit administrator authorization and produce an audit trail.
- Validate order creation, manual pricing, assignment, pickup, delivery, cancellation, return, wallet debit/top-up review, and duplicate/retry behavior.
- Keep the office commission at the approved 16% and currency ILS; never silently change financial settings.
- Verify private receipt storage, backup/recovery, rate limits, abuse controls, and secrets handling.
- Use test data and a rollback/backup plan before production SQL migrations.

### Gate C — Android
- Build a self-contained bundled app; confirm it opens core screens without relying on the remote website URL.
- Preserve the existing package ID and signing key. Never generate a replacement release key without a deliberate migration plan.
- Confirm Android version/SDK targets, permissions, deep links, notifications, network failure behavior, and update path.
- Produce and verify a signed AAB for Google Play; APK may be used for controlled direct testing.
- Test on multiple real Android devices and screen sizes; review crash, ANR, accessibility, and performance reports.
- Complete Play Console listing, screenshots, content rating, Data safety, privacy policy URL, support contact, app access/demo instructions, and all declarations.
- If the Play Console account is a personal account created after 2023-11-13, Google currently requires a closed test with at least 12 continuously opted-in testers for 14 days before applying for production access. Confirm the account type/date in Play Console; this condition is not universal to every developer account.

### Gate D — iOS
- Add `@capacitor/ios` and generate/maintain the native iOS project on a controlled release branch.
- Confirm Apple Developer Program membership, App Store Connect app record, bundle ID, certificates/profiles, and signing.
- Test on supported iPhone/iPad devices and current supported iOS versions.
- Provide accurate privacy disclosures, privacy policy, support URL, screenshots, age rating, review notes, and a working demo account or demo mode.
- If users can create accounts, implement in-app account deletion and explain any legally required retention. Apple requires an in-app account-deletion path for apps that support account creation.
- Confirm location/notification permissions are requested only when their feature is used and with clear explanations.
- Submit through TestFlight first, resolve review feedback, then request App Store review. Approval is controlled by Apple and cannot be guaranteed.

## Implementation sequence

1. Stabilize customer ordering, account linkage, pricing, order history, and wallet security.
2. Complete and test the office/driver/merchant role boundaries and operational workflows.
3. Add merchant parcel shipping: shipment reference, recipient details, COD amount, status history, proof of handoff/delivery, return flow, and merchant settlement report.
4. Improve the customer home and navigation without adding visual clutter; prioritize fast repeat ordering and reliable tracking.
5. Create a local-bundled Android build on this branch and verify the signing configuration before any public release.
6. Add the iOS platform and TestFlight workflow.
7. Run structured closed testing, fix issues, complete store metadata and policy declarations, then submit.

## Explicit non-goals

- Do not copy Kangaroo or another competitor's branding, screens, text, or assets.
- Do not label an unsigned/debug APK as official.
- Do not state that the app is published, certified, legally registered, or store-approved until evidence confirms it.
- Do not apply database SQL merely because a migration file exists in GitHub.
- Do not promise live tracking, instant notifications, or automatic settlements until implemented and verified.
