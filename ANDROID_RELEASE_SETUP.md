# إعداد إصدار أحمدكو الرسمي لنظام Android

## ما الذي يفعله مسار الإصدار؟

ملف `.github/workflows/android-release.yml` يبني نسختين موقعتين من التطبيق نفسه:
- APK للتثبيت المباشر والتجربة والتوزيع.
- AAB لرفعه إلى Google Play.

المسار مضبوط حالياً للتشغيل اليدوي فقط من تبويب Actions؛ لا يبدأ مع كل تحديث للموقع. الخيار `publish_release` افتراضياً مغلق، لذلك يرفع APK وAAB كملفات Artifact داخل تشغيل Actions لمدة 30 يوماً ولا ينشرهما للعامة تلقائياً. لا تفعّل النشر العام إلا بعد مراجعة الإصدار واختباره. وهو يستخدم معرّف التطبيق الحالي `com.ahmedko.delivery` ويزيد رقم البناء مع كل تشغيل.

## متطلبات لا بد منها قبل التشغيل

**المفتاح المستخدم حالياً في أسرار GitHub:** سجل البناء الفعلي أثبت أن الأسرار الحالية تفك ملف JKS صالحاً ببصمة الشهادة التالية، وهو المفتاح الأقدم المحفوظ باسم مستعار `ahmedko`. سنحافظ على هذا المفتاح الموجود في GitHub بدلاً من استبدال الأسرار أو إنشاء مفتاح جديد. المفتاح الأحدث `ahmedko-upload-key.jks` مختلف ببصمة أخرى، ولا تخلط الملفين أو بياناتهما.

بصمة شهادة SHA-256 التي يجب أن تطابق المفتاح الحالي:
`8C:F2:66:24:1B:2F:8C:9B:CB:D1:12:F1:59:AE:12:EB:73:20:C1:4B:37:35:31:76:89:CD:91:EC:7A:BB:39:28`

تأكد من وجود نسختين احتياطيتين آمنتين من ملف JKS خارج GitHub. لا تضع ملف keystore أو كلمات المرور أو نص Base64 في المستودع العام أو المحادثات أو لقطات الشاشة.

أضف القيم التالية في مستودع GitHub: Settings → Secrets and variables → Actions → New repository secret:

| اسم السر | القيمة |
|---|---|
| `ANDROID_KEYSTORE_BASE64` | النص الكامل الناتج من Base64 |
| `ANDROID_KEY_ALIAS` | الاسم المستعار الموجود داخل المفتاح الحالي `ahmedko` |
| `ANDROID_KEYSTORE_PASSWORD` | كلمة مرور ملف keystore |
| `ANDROID_KEY_PASSWORD` | كلمة مرور المفتاح |

**لا تضع ملف keystore أو كلمات المرور أو نص Base64 في ملفات المستودع أو المحادثات أو لقطات الشاشة.** لا تفقد نسخة المفتاح الاحتياطية؛ تحديثات التطبيق المنشورة يجب أن تستخدم مفتاح التوقيع نفسه.

## تشغيل الإصدار

1. افتح تبويب Actions في مستودع أحمدكو.
2. اختر **Build AHMEDKO signed Android release**.
3. اضغط Run workflow.
4. بعد نجاح البناء، افتح صفحة تشغيل Actions نفسه ثم قسم Artifacts ونزّل `AHMEDKO-DELIVERY-signed-release`؛ ستجد داخله `app-release.apk` للتثبيت المباشر و`app-release.aab` لرفع Google Play. لا تتوقع ظهورهما في Releases ما دام خيار النشر العام مغلقاً.
5. يحتوي الإصدار أيضاً على `app-release.aab` للنشر في Google Play بعد استكمال بيانات التطبيق وسياسات Google Play واختباراته. افحص APK على هاتف فعلي قبل التوزيع.

إذا لم تكن أسرار التوقيع الأربعة موجودة، سيتوقف المسار برسالة واضحة ولن يصدر ملفاً غير موقع على أنه رسمي.

## معالجة خطأ ملف التوقيع
إذا ظهر في سجل البناء `Keystore was tampered with, or password was incorrect` فتحقق من أن `ANDROID_KEYSTORE_BASE64` هو ترميز الملف `ahmedko-upload-key.jks` نفسه، وأن `ANDROID_KEY_ALIAS` يساوي `ahmedko-upload`، وأن كلمتي المرور في GitHub تطابقان الملف والمفتاح. تم العثور على نسخة Base64 محفوظة تطابق الملف الأصلي بايتاً ببايت، لكن لا يمكن قراءة قيم GitHub Secrets من خلال واجهة GitHub؛ لذلك لا نعتبر إعداد الأسرار المنشور مؤكداً حتى ينجح فحص Workflow نفسه. لا تنشئ مفتاحاً جديداً ولا تستبدل المفتاح القديم؛ تغيير المفتاح قد يمنع تثبيت التحديث فوق النسخة السابقة. لا ترسل الملف أو أي كلمة مرور في المحادثة.

## متى نحتاج بناء APK جديداً؟

أصبح التطبيق يُعبّأ من ملفات ويب محلية داخل مجلد `www`، ولم يعد يعتمد على `server.url` أو على موقع التحميل العام. الموقع المنشور منفصل ومخصص للتنزيل ومعلومات التثبيت فقط؛ لذلك يجب إنشاء APK جديد عند تحديث واجهة التطبيق أو وظائفه، ثم إعادة اختباره وتوزيعه. مسار APK/AAB الرسمي يدوي فقط حتى لا يصدر توقيع جديد مع كل تعديل. لا تشغّله إلا بعد التأكد من مفتاح التوقيع الدائم نفسه.

## حدود الجاهزية

نجاح بناء APK التجريبي لا يثبت اكتمال التشغيل التجاري. يجب أيضاً اختبار إنشاء طلب حقيقي، ظهوره في لوحة الإدارة، إسناده لسائق معتمد، تحديث حالته، وحساب مستحقاته. كما يجب إكمال حسابات وصلاحيات المطاعم والشركات والتحقق من مخطط جداول الشركاء الحالي قبل ربطها؛ لا تشغّل SQL غير مفحوص ولا تنشئ جداول مكررة.


## Android signing clarification — 2026-12-25

- The earlier signing-password failure recorded above is superseded by successful signed-release workflow run 51777825580 on main commit 42503de0baeacff2156fe2fa81de3df972978f68. All release steps succeeded, including persistent keystore configuration, approved certificate fingerprint verification, signed APK/AAB verification and artifact upload. The public-publish step was intentionally skipped (owner approval input was false).
- The resulting private Actions artifact is AHMEDKO-DELIVERY-signed-release (artifact ID 17845761438); retrieve it from https://github.com/dah410544-oss/ahmedko-delivery/actions/runs/51777825580 . It is a signed candidate for device testing, not yet a public release.
- Comparing the successful signed-build commit with the current source shows no later changes to _app/, account.html, Android app configuration or other app runtime files; subsequent changes are to the download portal, validation/deployment workflow, canonical domain and documentation. Thus the signed candidate matches the current app source. Still verify install/update on physical Android devices before publishing.
- Public GitHub Release android-v129 exists and contains app-release.apk (3,457,060 bytes, SHA-256 e92e320591a5507577ca3f30c34a40e7a7dab1c540e71304202731f7af5459a4) and app-release.aab. The public release is older than the private signed candidate; the portal correctly chooses the latest published release, not a private Actions artifact.
- Do not create a new public tag/release or promotional launch post until the signed candidate is installed and update-tested on the owner phone, all role-based order flows pass, and the remaining Auth/brand gates are closed.
