# Google Play release checklist — AHMEDKO DELIVERY

Last reviewed: 2026-12-27

## App identity

- Public app name: أحمدكو – النقل والتوصيل
- Brand: AHMEDKO DELIVERY
- Android application ID: `com.ahmedko.delivery`
- App language: Arabic (RTL)
- Native app icon: `icon.svg` (navy/gold, crown and Arabic AHMEDKO mark)
- Website: https://ahmedko-dahbour.cc.cd/
- Privacy policy: https://ahmedko-dahbour.cc.cd/app/privacy.html
- Account deletion request URL: https://ahmedko-dahbour.cc.cd/app/account-deletion.html
- Target SDK: API 36 (the Android release workflow asserts this).

## Draft store listing

### Short description (80 characters maximum)

خدمات النقل والتوصيل وطلبات المتاجر والمطاعم في مكان واحد.

### Full description

أحمدكو هو تطبيق للنقل والتوصيل والخدمات اللوجستية، يجمع طلبات التوصيل وخيارات النقل والمتاجر المتاحة في تجربة واحدة.

مع أحمدكو يمكنك:
- إرسال طلبات النقل والتوصيل ومتابعة حالتها.
- اختيار وسيلة النقل المناسبة حسب الخدمة المتاحة.
- استعراض المطاعم والمقاهي والمتاجر التي تم تفعيلها داخل التطبيق.
- تصفح قوائم المنتجات والأسعار عندما تكون منشورة ومحدّثة.
- متابعة الطلبات المرتبطة بحسابك والتواصل مع خدمة العملاء.

تتنوع خدمات أحمدكو بين التكاتك والسيارات والدراجات الهوائية والكهربائية والدراجات النارية والباصات والشحن والطرود، وفق التوفر في منطقتك.

للطلبات والاستفسارات:
0598407547
0598463438

للشكاوى والطوارئ:
0597407547

أحمدكو للنقل والتوصيل والخدمات اللوجستية — كل خدمات النقل في مكان واحد.

ملاحظة: التوفر والأسعار وخيارات النقل تختلف حسب المنطقة والنشاط. واجهة «مسارات أحمدكو» الحالية مخصصة للاستعلام والتواصل، ولا تنفذ تحويلات مالية تلقائياً.

## Technical gates

- [x] Application ID is `com.ahmedko.delivery`.
- [x] Signed APK and AAB are produced by CI; AAB signature is verified.
- [x] Target SDK API 36 is asserted by CI.
- [x] App icon contains the approved crown and Arabic wordmark.
- [x] Privacy policy is linked from the account page and app bundle.
- [x] Account deletion request page is included in the app bundle and external URL.
- [ ] Complete an end-to-end test of the account deletion request using a real test customer account.
- [ ] Define and test the admin procedure for deleting/anonymizing personal data while retaining legally required financial/order records.
- [ ] Complete a full signed APK install/update test on a physical Android device.
- [ ] Verify login OTP, customer orders, store ordering, wallet receipt submission/review, and support links on device.
- [ ] Verify all store/merchant listings are owner-confirmed before public display.

## Google Play Console requirements

- [ ] Complete Google Play developer account registration and payment verification.
- [ ] Create the app using the exact package ID above.
- [ ] Upload the signed `.aab` to an internal testing track first.
- [ ] Provide a monitored developer contact email (not yet confirmed in the project).
- [ ] Upload a 512×512 PNG store icon (maximum 1 MB).
- [ ] Upload a 1024×500 PNG/JPEG feature graphic.
- [ ] Upload at least two genuine phone screenshots from the tested app; do not fabricate UI.
- [ ] Complete App access instructions and provide a dedicated reviewer test account if sign-in is required.
- [ ] Complete the Data safety form from the final data-flow audit.
- [ ] Complete the IARC content rating questionnaire and confirm the intended audience.
- [ ] Confirm app category and distribution countries.
- [ ] Submit the internal test for review, then staged production release after owner approval.

## Data safety preparation — verify before submitting

The app currently handles customer account email, names, phone numbers, pickup/delivery addresses, order details, and customer support messages. The wallet flow may collect top-up amount, payment method, payment reference, and uploaded receipt images. Order details may be shared with the assigned driver and relevant store to fulfil the order. WhatsApp messages are handled by WhatsApp under its own policies. The app does not use device GPS for continuous location tracking in the current reviewed flow. Recheck these statements against the final build and every connected service before submitting the Data safety form.

## Release policy

A successful CI build does not publish to Google Play. Main-branch builds remain private artifacts. Do not publish a public GitHub APK release or replace the existing customer APK until the owner has tested the signed build on a physical device and explicitly approved release publication.
