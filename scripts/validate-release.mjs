import { access, readFile } from "node:fs/promises";

const requiredFiles = [
  "www/index.html",
  "www/download.html",
  "www/account.html",
  "account-deletion.html",
  "www/account-deletion.html",
  "www/wallet.html",
  "www/money-transfer.html",
  "www/customer.html",
  "www/driver.html",
  "www/restaurant.html",
  "www/admin.html",
  "www/privacy.html",
  "www/terms.html",
  "www/partners.html",
  "www/shipping.html",
  "www/taj-menu.html",
  "www/auto-o2-menu.js",
  "www/manifest.webmanifest",
  "www/service-worker.js",
  "www/live-app.js",
  "www/icon.svg"
];

for (const file of requiredFiles) {
  try {
    await access(file);
  } catch {
    throw new Error("Release bundle is missing required file: " + file);
  }
}

const canonicalDomain = "ahmedko-dahbour.cc.cd";
const cname = (await readFile("CNAME", "utf8")).trim();
const domainFiles = [
  "index.html", "download.html", "robots.txt", "sitemap.xml",
  "_app/index.html", "www/index.html", "www/partners.html", "www/shipping.html"
];
if (cname !== canonicalDomain) {
  throw new Error("GitHub Pages CNAME must match the registered AHMEDKO domain.");
}
for (const file of domainFiles) {
  const source = await readFile(file, "utf8");
  if (!source.includes(canonicalDomain) || source.includes("ahmedk-dahbour.cc.cd")) {
    throw new Error("Canonical domain mismatch in " + file);
  }
}
const contactFiles = [
  "index.html", "terms.html", "privacy.html",
  "_app/index.html", "_app/partners.html",
  "www/index.html", "www/terms.html", "www/privacy.html", "www/partners.html"
];
for (const file of contactFiles) {
  const source = await readFile(file, "utf8");
  if (!source.includes("0598407547") ||
      !source.includes("0598463438") ||
      !source.includes("0597407547") ||
      source.includes("0592099777")) {
    throw new Error("Official support and escalation contacts must remain consistent in " + file);
  }
}

const manifest = JSON.parse(await readFile("www/manifest.webmanifest", "utf8"));
const whatsappAuditFiles = [
  "index.html", "_app/index.html", "account.html", "wallet.html",
  "money-transfer.html", "shipping.html", "partners.html", "_app/partners.html",
  "customer.html", "driver.html", "admin.html", "live-app.js", "manifest.webmanifest"
];
for (const file of whatsappAuditFiles) {
  const source = await readFile(file, "utf8");
  const explicitWhatsAppNumbers = [...source.matchAll(/wa\.me\/(\d+)/g)].map(match => match[1]);
  if (explicitWhatsAppNumbers.some(number => number !== "972598407547")) {
    throw new Error("A public AHMEDKO WhatsApp link uses a non-official number in " + file);
  }
}
const whatsappShortcut = manifest.shortcuts?.find(item => item.name === "اطلب عبر واتساب");
if (whatsappShortcut?.url !== "https://wa.me/972598407547") {
  throw new Error("The installed app WhatsApp shortcut must use the official AHMEDKO number.");
}
const deletionPage = await readFile("www/account-deletion.html", "utf8");
const accountPage = await readFile("www/account.html", "utf8");
const privacyPage = await readFile("www/privacy.html", "utf8");
const adminDeletionReviewPage = await readFile("www/admin.html", "utf8");
if (!deletionPage.includes("account_deletion_requests") ||
    !deletionPage.includes("shouldCreateUser:false") ||
    !deletionPage.includes("verifyOtp") ||
    !accountPage.includes('href="account-deletion.html"') ||
    !privacyPage.includes('href="./account-deletion.html"') ||
    !adminDeletionReviewPage.includes('id="page-deletions"') ||
    !adminDeletionReviewPage.includes('table-account_deletion_requests')) {
  throw new Error("Account deletion must be available from the app, from a public web URL, and visible to admins for processing.");
}
const moneyTransfer = await readFile("www/money-transfer.html", "utf8");
const requestedMethodLabel = "طريقة استلام أو تسليم الحوالة المطلوبة";
if (!moneyTransfer.includes('for="method">' + requestedMethodLabel + '</label>') ||
    !moneyTransfer.includes('"' + requestedMethodLabel + ': "+v("method")')) {
  throw new Error("The transfer method label and WhatsApp message must use the approved pickup/delivery wording.");
}
if (!moneyTransfer.includes("سيتواصل معك فريق أحمدكو لمتابعة الطلب واستكمال الترتيبات") ||
    moneyTransfer.includes("استفسار أولي فقط") ||
    moneyTransfer.includes("لن أرسل أي مبلغ") ||
    moneyTransfer.includes("قبل استلام بيانات المستفيد الرسمية") ||
    moneyTransfer.includes("لا ترسل أي مبلغ") ||
    !moneyTransfer.includes('id="amount"') ||
    !moneyTransfer.includes('id="currency"') ||
    !moneyTransfer.includes('id="method"') ||
    !moneyTransfer.includes('id="fromArea"') ||
    !moneyTransfer.includes('id="toArea"') ||
    moneyTransfer.includes("لم يبدأ استقبال الحوالات بعد") ||
    moneyTransfer.includes("قيد التجهيز") ||
    !moneyTransfer.includes("wa.me/972598407547") ||
    !moneyTransfer.includes('id="consent"') ||
    !moneyTransfer.includes('type="checkbox" required') ||
    moneyTransfer.includes("wa.me/970598407547") ||
    !moneyTransfer.includes("encodeURIComponent(lines.join") ||
    !moneyTransfer.includes('href="tel:+970598407547">0598407547</a>')) {
  throw new Error("Masarat must remain a concise WhatsApp inquiry page with amount, currency, method and free-text transfer areas.");
}
if (manifest.display !== "standalone" ||
    manifest.id !== "/app/" ||
    manifest.start_url !== "/app/" ||
    manifest.scope !== "/app/") {
  throw new Error("PWA manifest must launch and remain scoped to the standalone /app/ route, never the public download portal.");
}
if (!Array.isArray(manifest.icons) || manifest.icons.length === 0) {
  throw new Error("PWA manifest has no application icon.");
}
const config = JSON.parse(await readFile("capacitor.config.json", "utf8"));
if (config.appId !== "com.ahmedko.delivery" || config.webDir !== "www" || config.server?.url) {
  throw new Error("Capacitor must load the standalone local app bundle and must not point to the public download website.");
}
const publicSite = await readFile("index.html", "utf8");
if (!publicSite.includes('id="apkDownload"') ||
    !publicSite.includes("الموقع الرسمي لتحميل التطبيق") ||
    !publicSite.includes('id="webAppInstall"') ||
    !publicSite.includes('href="./app/"') ||
    publicSite.includes('id="akAppHome"') ||
    publicSite.includes('id="storeGrid"')) {
  throw new Error("The public website must link to the separate installable app route without embedding the customer app in the portal.");
}
if (!publicSite.includes('releases/latest') ||
    !publicSite.includes('releases?per_page=5') ||
    !publicSite.includes('sha256:[0-9a-f]{64}') ||
    !publicSite.includes('application/vnd.android.package-archive') ||
    !publicSite.includes('browser_download_url') ||
    !publicSite.includes('ahmedko-official-apk-metadata-v1') ||
    !publicSite.includes('releases/download/android-v215/app-release.apk') ||
    !publicSite.includes('cacheMaxAge=5*60*1000') ||
    publicSite.includes('git/ref/tags/') ||
    publicSite.includes('build-info.json')) {
  throw new Error("The download portal must quickly discover and cache the latest official APK while validating release asset integrity.");
}
const appSource = await readFile("_app/index.html", "utf8");
const bundledApp = await readFile("www/index.html", "utf8");
const partnerSource = await readFile("_app/partners.html", "utf8");
const bundledPartner = await readFile("www/partners.html", "utf8");
if (!partnerSource.includes("AHMEDKO PARTNERS") ||
    !partnerSource.includes("0598407547") ||
    !partnerSource.includes("لا يتم استقبال أموال أو تنفيذ حوالات حالياً") ||
    !bundledPartner.includes("AHMEDKO PARTNERS") ||
    !bundledPartner.includes('href="index.html"') ||
    bundledPartner.includes('href="./app/"') ||
    !bundledPartner.includes('href="./terms.html"') ||
    !appSource.includes('href="partners.html"') ||
    !appSource.includes('id="ahmedko-business-partners"')) {
  throw new Error("The corporate partner profile must be present in the native app bundle and use the official contact number.");
}

if (!appSource.includes('href="money-transfer.html"') ||
    !appSource.includes("مسارات أحمدكو للتحويل والاستلام") ||
    !appSource.includes('id="akAppHome"') ||
    !appSource.includes('customer.html#orderForm') ||
    !bundledApp.includes('id="akAppHome"') ||
    !bundledApp.includes('customer.html#orderForm') ||
    bundledApp.includes('navigator.serviceWorker.register')) {
  throw new Error("The native app source/bundle is missing its customer home or still registers a website service worker.");
}

const masaratHome = await readFile("_app/index.html", "utf8");
if (masaratHome.includes("قيد التجهيز") ||
    masaratHome.includes("الشحن من الضفة والداخل إلى غزة") ||
    !masaratHome.includes("تحويل الأموال من الضفة والداخل إلى غزة") ||
    !masaratHome.includes("مسارات أحمدكو للتحويل والاستلام")) {
  throw new Error("The native app must describe the current Masarat transfer paths consistently and must not show obsolete under-preparation or parcel-shipping labels.");
}

const catalogReliabilityMarkers = [
  'id="catalogRefreshButton"',
  'window.addEventListener("online"',
  'window.addEventListener("offline"',
  "أنت غير متصل بالإنترنت",
  "تم تحديث بيانات أحمدكو بنجاح."
];
if (catalogReliabilityMarkers.some(marker => !appSource.includes(marker) || !bundledApp.includes(marker))) {
  throw new Error("The customer app must expose clear refresh, offline, reconnection and successful-sync states in the final Android bundle.");
}

const homeDesignMarkers = [
  'class="ak-home-hero"',
  'class="ak-route-visual"',
  'class="ak-home-categories"',
  'class="ak-home-service-grid"',
  'id="akHomeAssistantButton"',
  'class="mobile-bottom-nav"',
  'ak-home-featured-photo',
  'ak-global-home-redesign-v1'
];
if (homeDesignMarkers.some(marker => !appSource.includes(marker) || !bundledApp.includes(marker)) ||
    !appSource.includes('كل خدمات النقل') ||
    !appSource.includes('أسطول ووسائل توصيل متنوعة') ||
    !appSource.includes('content:"♛"') ||
    appSource.includes('class="ak-home-scooter"') ||
    appSource.includes('class="ak-home-quickbar"')) {
  throw new Error("The current premium native home design is incomplete or the bundled Android app contains retired decorative/duplicate home elements.");
}

if (!appSource.includes('id="akHomeSearch"') ||
    !appSource.includes('id="akHomeSearchInput"') ||
    !appSource.includes('data-home-filter="restaurant"') ||
    !appSource.includes('data-home-filter="spices"') ||
    !appSource.includes('data-home-filter="clothing"') ||
    !appSource.includes('data-filter="produce"') ||
    !appSource.includes('data-filter="shoes"') ||
    !appSource.includes('data-filter="electronics"') ||
    !appSource.includes('data-filter="home"') ||
    !appSource.includes('return "spices"') ||
    !appSource.includes('return "clothing"') ||
    !appSource.includes('return "shoes"') ||
    !appSource.includes('ahmedko-native-home-discovery') ||
    !bundledApp.includes('id="akHomeSearch"') ||
    !bundledApp.includes('data-filter="spices"') ||
    !bundledApp.includes('data-filter="clothing"') ||
    !bundledApp.includes('ahmedko-premium-home-v2')) {
  throw new Error("The lightweight marketplace search and expanded grocery, produce, spices, clothing, footwear, electronics and home categories are incomplete.");
}

for (const file of [
  "www/index.html", "www/account.html", "www/account-deletion.html", "www/wallet.html", "www/money-transfer.html",
  "www/customer.html", "www/driver.html", "www/restaurant.html", "www/admin.html", "www/partners.html"
]) {
  const source = await readFile(file, "utf8");
  if (/service_role|SUPABASE_SERVICE_ROLE|-----BEGIN (RSA|EC|OPENSSH) PRIVATE KEY-----/i.test(source)) {
    throw new Error("Potential server secret or private key found in " + file);
  }
  if (!source.includes("https://")) {
    throw new Error("Expected secure HTTPS service endpoints in " + file);
  }
}

// New Supabase publishable keys (sb_publishable_*) are API keys, not JWTs.
// Raw REST/RPC fetch calls must send them in apikey only, never as Bearer tokens.
for (const file of [
  "www/index.html", "www/account.html", "www/account-deletion.html", "www/wallet.html", "www/customer.html",
  "www/driver.html", "www/restaurant.html", "www/admin.html", "www/live-app.js"
]) {
  const source = await readFile(file, "utf8");
  if (/Authorization["']?\s*:\s*["']Bearer\s*["']\s*\\+\s*SUPABASE_KEY/i.test(source) ||
      /Authorization["']?\s*:\s*["']Bearer\s+sb_publishable_/i.test(source)) {
    throw new Error("Supabase publishable key must not be sent as a Bearer token in " + file);
  }
}

const home = await readFile("www/index.html", "utf8");
if (!home.includes("async function getOrderRpcHeaders()") ||
    home.split("headers:await getOrderRpcHeaders()").length - 1 !== 2 ||
    !home.includes('headers.Authorization="Bearer "+token')) {
  throw new Error("Authenticated customer checkout must forward the active Supabase session to both order RPCs.");
}

const storeOrderHardening = await readFile("supabase/harden_store_order_customer_auth.sql", "utf8");
if (!storeOrderHardening.includes("auth.uid()") ||
    !storeOrderHardening.includes("o.customer_user_id = auth.uid()") ||
    !storeOrderHardening.includes("revoke all on function public.create_store_order_for_delivery") ||
    !storeOrderHardening.includes("to authenticated")) {
  throw new Error("Restaurant checkout must be restricted to the authenticated owner of the delivery order.");
}
if (!home.includes("if(!catalogIdsAreValid||!allItemsPriced)") ||
    !home.includes("catalogRealtimeClient.auth.getSession()") ||
    !home.includes("if(!session?.user)") ||
    !home.includes("تسجيل الدخول إلى حسابك")) {
  throw new Error("Wallet checkout must validate catalog products and require an authenticated customer before creating a store order.");
}

const appHome = await readFile("www/index.html", "utf8");
const checkoutStart = appHome.indexOf('<form id="checkoutForm"');
const checkoutEnd = appHome.indexOf("</form>", checkoutStart);
const checkoutForm = checkoutStart >= 0 && checkoutEnd > checkoutStart
  ? appHome.slice(checkoutStart, checkoutEnd)
  : "";
if (!checkoutForm.includes('id="buyerPickupRegion" required') ||
    !checkoutForm.includes('id="buyerDeliveryRegion" required') ||
    !checkoutForm.includes('تفاصيل أكثر (اختياري)') ||
    checkoutForm.includes('id="buyerAddress"') ||
    checkoutForm.includes('id="buyerPickup"') ||
    checkoutForm.includes('id="buyerPickupRegionText"') ||
    checkoutForm.includes('id="buyerDeliveryRegionText"') ||
    !appHome.includes('label:"القدس وضواحيها"') ||
    !appHome.includes('label:"الضفة الغربية"') ||
    !appHome.includes('label:"الداخل الفلسطيني (48)"') ||
    !appHome.includes('label:"قطاع غزة"') ||
    !appHome.includes('p_pickup_address:pickup,p_delivery_address:address')) {
  throw new Error("Customer checkout must have only two grouped pickup/delivery region selectors, optional details, and matching order payload fields.");
}

const customer = await readFile("www/customer.html", "utf8");
if (customer.includes("window.location.assign(whatsappUrl)") ||
    !customer.includes("تأكيد وإرسال الطلب إلى أحمدكو") ||
    !customer.includes("إرسال نسخة للمكتب عبر واتساب (اختياري)")) {
  throw new Error("Customer delivery orders must complete in-app, with WhatsApp only as an optional fallback.");
}
if (!customer.includes("restoreEmailAccountTracking") ||
    !customer.includes("if(!session?.user)") ||
    !customer.includes("emailTrackingState") ||
    !customer.includes("enable-order-notifications") ||
    customer.includes('id="otpForm"') ||
    customer.includes('channel:"whatsapp"') ||
    !customer.includes('rpc("create_customer_order"') ||
    !customer.includes('rpc("get_my_customer_orders"')) {
  throw new Error("Email-authenticated customer order creation and tracking are incomplete or inactive phone OTP remains.");
}

const customerOrderRpc = await readFile("supabase/create_customer_order.sql", "utf8");
const customerOrderMigration = await readFile("supabase/migrations/20261212_link_customer_orders_to_auth.sql", "utf8");
if (!customerOrderRpc.includes("customer_user_id") ||
    !customerOrderRpc.includes("auth.uid()") ||
    !customerOrderMigration.includes("customer_user_id") ||
    !customerOrderMigration.includes("auth.uid()")) {
  throw new Error("Authenticated customer orders must be linked server-side to auth.uid() in the RPC and production migration.");
}

const account = await readFile("www/account.html", "utf8");
if (!account.includes('signInWithOtp({email') ||
    !account.includes('type:"email"') ||
    !account.includes('backup_phone') ||
    !account.includes('emailRedirectTo:window.location.href')) {
  throw new Error("Customer email verification or backup phone contact is incomplete.");
}

if (account.includes('id="teamForm"') || account.includes('id="teamToggle"')) {
  throw new Error("Staff login must remain outside the customer account page.");
}

const admin = await readFile("www/admin.html", "utf8");
if (!admin.includes('signInWithPassword') ||
    !admin.includes('from("user_roles")') ||
    !admin.includes('result.data.role !== "admin"')) {
  throw new Error("Separate admin login or server-side admin role verification is incomplete.");
}

const restaurant = await readFile("www/restaurant.html", "utf8");
if (!restaurant.includes('signInWithPassword') ||
    !restaurant.includes('rpc("restaurant_update_order_status"') ||
    !restaurant.includes('from("store_users")')) {
  throw new Error("Restaurant partner login, store isolation or guarded status workflow is incomplete.");
}

const driver = await readFile("www/driver.html", "utf8");
if (!driver.includes('rpc("driver_update_order_status"')) {
  throw new Error("Driver status updates are not routed through the protected RPC.");
}

if (customer.includes('channel:"whatsapp"') || customer.includes('type:"sms"')) {
  throw new Error("Phone OTP must remain disabled until a verified SMS/WhatsApp provider is configured; customer login uses email.");
}

const wallet = await readFile("www/wallet.html", "utf8");
if (wallet.includes("سجّل الدخول برقم الهاتف أولاً")) {
  throw new Error("Wallet customer sign-in guidance must use the email login flow.");
}
if (!wallet.includes('from("wallet_transactions")') ||
    !wallet.includes('.eq("user_id",walletUser.id)') ||
    !wallet.includes('rpc("wallet_request_topup"')) {
  throw new Error("Customer wallet ledger or user-scoped top-up workflow is incomplete.");
}

if (!wallet.includes('id="receiptFile" type="file"') ||
    !wallet.includes('type="file" accept="image/jpeg,image/png,image/webp,application/pdf" required') ||
    !wallet.includes('if(!receipt)throw new Error') ||
    !wallet.includes('تم استلام طلب الشحن رقم') ||
    wallet.includes('window.location.href="https://wa.me/972598407547?text="+encodeURIComponent(msg)')) {
  throw new Error("Wallet top-up must require a receipt and remain fully inside AHMEDKO without a WhatsApp redirect.");
}

const serviceWorker = await readFile("www/service-worker.js", "utf8");
if (!serviceWorker.includes('appUrl("money-transfer.html")')) {
  throw new Error("Offline app shell is missing the future money-transfer information page.");
}
for (const asset of ['privacy.html','terms.html','partners.html','taj-menu.html','auto-o2-menu.js','manifest.webmanifest','icon.svg']) {
  if (!serviceWorker.includes('appUrl("' + asset + '")')) {
    throw new Error("Offline app shell is missing " + asset);
  }
}

const walletReceipts = await readFile("supabase/migrations/20261203_wallet_receipts.sql", "utf8");
if (!walletReceipts.includes("wallet-receipts") ||
    !walletReceipts.includes("public = false") ||
    !walletReceipts.includes("wallet_attach_topup_receipt") ||
    !walletReceipts.includes("wallet receipt owner or admin read")) {
  throw new Error("Private wallet receipt storage migration or ownership policies are incomplete.");
}

const walletCheckout = await readFile("supabase/wallet_checkout.sql", "utf8");
if (!walletCheckout.includes("wallet_claim_orders_by_phone") ||
    !walletCheckout.includes("revoke all on function public.wallet_claim_orders_by_phone() from public, anon, authenticated;") ||
    walletCheckout.includes("grant execute on function public.wallet_claim_orders_by_phone() to authenticated;") ||
    !walletCheckout.includes("wallet_pay_delivery_order") ||
    !walletCheckout.includes("customer_user_id") ||
    !walletCheckout.includes("create_customer_order")) {
  throw new Error("Wallet checkout migration must preserve wallet RPCs and keep legacy guest-order claiming disabled.");
}
const setupGuide = await readFile("supabase/PRODUCTION_SETUP.md", "utf8");
if (!setupGuide.includes("supabase/wallet_checkout.sql") ||
    !setupGuide.includes("لا تشغّل") ||
    !setupGuide.includes("wallet_order_payment.sql")) {
  throw new Error("Production setup must document the canonical wallet migration and exclude the legacy alternative.");
}
const snowinuSeed = await readFile("supabase/snowinu_menu_seed.sql", "utf8");
if (!snowinuSeed.includes("مطعم سنونو (SNOWINU)") ||
    !snowinuSeed.includes("بوكس المشاركة 3 أفراد") ||
    !snowinuSeed.includes("تشكن تندر")) {
  throw new Error("Snowinu live catalog seed is incomplete.");
}

const manualPricing = await readFile("supabase/allow_manual_order_pricing.sql", "utf8");
if (!manualPricing.includes("v_delivery_price := null") ||
    !manualPricing.includes("Never apply automatic tariffs") ||
    manualPricing.includes("from public.delivery_rates") ||
    !manualPricing.includes("notify pgrst, 'reload schema'")) {
  throw new Error("Manual WhatsApp-agreed delivery fare migration is incomplete.");
}


const orderRateLimitSource = await readFile("supabase/create_customer_order.sql", "utf8");
const orderRateLimitMigration = await readFile("supabase/migrations/20261225_customer_order_phone_rate_limit.sql", "utf8");
for (const source of [orderRateLimitSource, orderRateLimitMigration]) {
  if (!source.includes("private.order_request_rate_limits") ||
      !source.includes("extensions.hmac") ||
      !source.includes("interval '10 minutes'") ||
      !source.includes("cardinality(v_recent_requests) >= 3") ||
      !source.includes("grant execute on function public.create_customer_order") ||
      !source.includes("to anon, authenticated")) {
    throw new Error("Customer order RPC must preserve guest checkout and enforce the three-per-phone rolling ten-minute limit.");
  }
}

const normalizedRateLimitMigration = await readFile("supabase/migrations/20261225_normalize_order_rate_limit_phone.sql", "utf8");
if (!orderRateLimitSource.includes("left(v_phone_digits, 2) = '00'") ||
    !orderRateLimitSource.includes("left(v_phone_digits, 3) in ('970', '972')") ||
    !normalizedRateLimitMigration.includes("left(v_phone_digits, 2) = '00'") ||
    !normalizedRateLimitMigration.includes("left(v_phone_digits, 3) in ('970', '972')")) {
  throw new Error("Customer order throttling must normalize local and international phone formats.");
}

const adminPage = await readFile("www/admin.html", "utf8");
const storeLinkMigration = await readFile("supabase/migrations/20261225_admin_link_store_user.sql", "utf8");
if (!adminPage.includes('id="store-link-form"') ||
    !adminPage.includes('rpc("admin_link_store_user"') ||
    !adminPage.includes("loadStoreLinkOptions") ||
    !storeLinkMigration.includes("auth.uid() is null or not public.is_admin()") ||
    !storeLinkMigration.includes("on conflict (store_id, user_id) do nothing") ||
    !storeLinkMigration.includes("grant execute on function public.admin_link_store_user") ||
    !storeLinkMigration.includes("to authenticated")) {
  throw new Error("Admin-only restaurant account linking must be present in the portal and protected by an admin-checked RPC.");
}


// Public Masarat pages must expose grouped pickup and delivery location selectors.
const publicShippingPage = await readFile("shipping.html", "utf8");
const publicTransferPage = await readFile("money-transfer.html", "utf8");
const pagesWorkflow = await readFile(".github/workflows/deploy-pages.yml", "utf8");
const requiredRegions = ["القدس وضواحيها", "الضفة الغربية", "الداخل الفلسطيني (48)", "قطاع غزة"];
const hasGroupedLocations = (page, ids) => ids.every(id =>
  page.includes('id="' + id + '" name="' + id + '"') &&
  requiredRegions.every(region => page.includes('<optgroup label="' + region + '">'))
);
if (!pagesWorkflow.includes("cp shipping.html site/shipping.html") ||
    !hasGroupedLocations(publicShippingPage, ["originCity", "destinationCity"]) ||
    !hasGroupedLocations(publicTransferPage, ["fromArea", "toArea"]) ||
    !publicShippingPage.includes('"عنوان الاستلام: "+value("originCity")') ||
    !publicShippingPage.includes('"عنوان التسليم: "+value("destinationCity")') ||
    !publicTransferPage.includes('"عنوان الاستلام: "+v("fromArea")') ||
    !publicTransferPage.includes('"عنوان التسليم: "+v("toArea")')) {
  throw new Error("Public Masarat pages must include grouped pickup and delivery location selectors and pass their selected values to WhatsApp inquiries.");
}

console.log("AHMEDKO release validation passed: app pages, offline shell, email OTP with backup phone contact, WhatsApp fallback, privacy-minimized Masarat interest page, wallet ledger, private receipt storage, manual pricing, wallet checkout, Snowinu catalog seed and protected partner flows.");
