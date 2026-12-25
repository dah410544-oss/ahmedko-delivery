import { access, readFile } from "node:fs/promises";

const requiredFiles = [
  "www/index.html",
  "www/download.html",
  "www/account.html",
  "www/wallet.html",
  "www/money-transfer.html",
  "www/customer.html",
  "www/driver.html",
  "www/restaurant.html",
  "www/admin.html",
  "www/privacy.html",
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

const manifest = JSON.parse(await readFile("www/manifest.webmanifest", "utf8"));
const moneyTransfer = await readFile("www/money-transfer.html", "utf8");
if (!moneyTransfer.includes("لم يبدأ استقبال الحوالات بعد") ||
    !moneyTransfer.includes("جهة مالية مرخّصة") ||
    !moneyTransfer.includes("هذا استفسار اهتمام فقط") ||
    !moneyTransfer.includes("لا ترسل أموالاً")) {
  throw new Error("Future money-transfer page must remain interest-only and clearly state licensed-partner and customer-safety limits.");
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
const appSource = await readFile("_app/index.html", "utf8");
if (!appSource.includes("overflow-x:clip;overflow-y:visible") ||
    appSource.includes("body.ak-native-app{box-sizing:border-box;width:100%;max-width:100%;overflow-x:hidden")) {
  throw new Error("The Android app root must preserve vertical document scrolling and avoid hidden overflow on the body.");
}

const bundledApp = await readFile("www/index.html", "utf8");
if (!appSource.includes('href="money-transfer.html"') ||
    !appSource.includes("خدمات الحوالات") ||
    !appSource.includes('id="akAppHome"') ||
    !appSource.includes('customer.html#orderForm') ||
    !bundledApp.includes('id="akAppHome"') ||
    !bundledApp.includes('customer.html#orderForm') ||
    bundledApp.includes('navigator.serviceWorker.register')) {
  throw new Error("The native app source/bundle is missing its customer home or still registers a website service worker.");
}

const homeDesignMarkers = [
  'class="ak-home-hero"',
  'class="ak-home-scooter"',
  'class="ak-home-categories"',
  'class="ak-home-service-grid"',
  'id="akHomeAssistantButton"',
  'class="mobile-bottom-nav"'
];
if (homeDesignMarkers.some(marker => !appSource.includes(marker) || !bundledApp.includes(marker)) ||
    !appSource.includes('كل خدمات النقل') ||
    !appSource.includes('أسطول ووسائل توصيل متنوعة') ||
    !appSource.includes('content:"♛"')) {
  throw new Error("The Ahmedko reference-inspired native home design is incomplete or missing from the bundled Android app.");
}

if (!appSource.includes('grid-template-columns:repeat(5,minmax(0,1fr))') ||
    !bundledApp.includes('grid-template-columns:repeat(5,minmax(0,1fr))')) {
  throw new Error("The mobile bottom navigation must allocate equal width to its five visible actions.");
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
  "www/index.html", "www/account.html", "www/wallet.html", "www/money-transfer.html",
  "www/customer.html", "www/driver.html", "www/restaurant.html", "www/admin.html"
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
  "www/index.html", "www/account.html", "www/wallet.html", "www/customer.html",
  "www/driver.html", "www/restaurant.html", "www/admin.html", "www/live-app.js"
]) {
  const source = await readFile(file, "utf8");
  if (/Authorization["']?\s*:\s*["']Bearer\s*["']\s*\\+\s*SUPABASE_KEY/i.test(source) ||
      /Authorization["']?\s*:\s*["']Bearer\s+sb_publishable_/i.test(source)) {
    throw new Error("Supabase publishable key must not be sent as a Bearer token in " + file);
  }
}

// Palestinian WhatsApp links must use the international country code without a leading local zero.
for (const file of ["www/account.html", "www/wallet.html", "www/customer.html", "www/driver.html", "www/restaurant.html", "www/admin.html", "www/index.html", "www/live-app.js"]) {
  const source = await readFile(file, "utf8");
  if (source.includes("wa.me/972")) {
    throw new Error("WhatsApp contact link uses an incorrect country prefix in " + file);
  }
}
for (const file of ["www/account.html", "www/wallet.html"]) {
  const source = await readFile(file, "utf8");
  if (!source.includes("https://wa.me/970598463438?text=")) {
    throw new Error("Customer-service WhatsApp fallback must use the verified second Ahmedko contact number in " + file);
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
if (!home.includes("if(canCreateStoreOrder)") ||
    !home.includes("catalogRealtimeClient.auth.getSession()") ||
    !home.includes("تسجيل الدخول إلى حسابك")) {
  throw new Error("Restaurant checkout must request customer sign-in before creating a store order.");
}

const customer = await readFile("www/customer.html", "utf8");
if (customer.includes("window.location.assign(whatsappUrl)") ||
    !customer.includes("تأكيد وإرسال الطلب إلى أحمدكو") ||
    !customer.includes("إرسال نسخة للمكتب عبر واتساب (اختياري)")) {
  throw new Error("Customer delivery orders must complete in-app, with WhatsApp only as an optional fallback.");
}

if (!customer.includes('id="rememberContactDetails"') ||
    !customer.includes('id="clearSavedContact"') ||
    !customer.includes('const CONTACT_STORAGE_KEY="ahmedko.customer.contact.v1"') ||
    !customer.includes('name:payload.p_customer_name') ||
    !customer.includes('phone:payload.p_customer_phone') ||
    !customer.includes('لا نحفظ عنوانك أو تفاصيل طلباتك هنا')) {
  throw new Error("Optional on-device contact autofill must require customer consent, provide a clear action, and store only name and phone.");
}

if (!customer.includes('aria-label="خطوات طلب التوصيل"') ||
    !customer.includes('strong>أرسل طلبك</strong>') ||
    !customer.includes('strong>نراجع التفاصيل</strong>') ||
    !customer.includes('strong>تأكيدك أولاً</strong>') ||
    !customer.includes('موافقتك عليها')) {
  throw new Error("Customer checkout must explain the request, office review, and customer-confirmation steps before delivery.");
}

if (!customer.includes('id="receiverPhone"') ||
    !customer.includes('noteParts.push("هاتف المستلم: "+receiverPhone)') ||
    !customer.includes('(noteParts.join("\\n")||"لا يوجد")')) {
  throw new Error("The optional recipient phone must be stored with order notes and included in the WhatsApp copy.");
}
if (!customer.includes("restoreEmailAccountTracking") ||
    !customer.includes("if(!session?.user)") ||
    !customer.includes("emailTrackingState") ||
    !customer.includes('id="trackingMessage"') ||
    !customer.includes("el.hidden=false") ||
    !customer.includes("enable-order-notifications") ||
    customer.includes('id="otpForm"') ||
    customer.includes('channel:"whatsapp"') ||
    !customer.includes('rpc("create_customer_order"') ||
    !customer.includes('rpc("get_my_customer_orders"')) {
  throw new Error("Email-authenticated customer order creation and tracking are incomplete or inactive phone OTP remains.");
}

const customerOrderRpc = await readFile("supabase/create_customer_order.sql", "utf8");
const customerOrderMigration = await readFile("supabase/migrations/20261212_link_customer_orders_to_auth.sql", "utf8");
if (!customerOrderRpc.includes("vehicle_type, customer_user_id") ||
    !customerOrderRpc.includes("p_vehicle_type, auth.uid()") ||
    !customerOrderMigration.includes("customer_user_id") ||
    !customerOrderMigration.includes("auth.uid()")) {
  throw new Error("Authenticated customer orders must be linked server-side to auth.uid() in the RPC and production migration.");
}

const customerWalletSql = await readFile("supabase/customer_wallet.sql", "utf8");
const customerTrackingSql = await readFile("supabase/customer_phone_tracking.sql", "utf8");
const walletOrderPaymentSql = await readFile("supabase/wallet_order_payment.sql", "utf8");
const customerTrackingMigration = await readFile("supabase/migrations/20261224_customer_email_order_access.sql", "utf8");
const walletPaymentMigration = await readFile("supabase/migrations/20261225_email_wallet_order_payment.sql", "utf8");
if (!customerTrackingSql.includes("o.customer_user_id = auth.uid()") ||
    !customerTrackingSql.includes("o.customer_user_id is null") ||
    !customerTrackingSql.includes("v_phone_digits is not null") ||
    !customerTrackingSql.includes("o.order_type::text") ||
    !customerTrackingSql.includes("o.vehicle_type::text") ||
    !walletOrderPaymentSql.includes("v_order.customer_user_id is distinct from auth.uid()") ||
    !walletOrderPaymentSql.includes("v_order.customer_user_id is not null") ||
    !walletOrderPaymentSql.includes("v_phone_digits is null") ||
    !walletOrderPaymentSql.includes("email_confirmed_at is not null") ||
    !walletOrderPaymentSql.includes("set search_path = ''") ||
    !customerTrackingMigration.includes("o.customer_user_id=auth.uid()") ||
    !customerTrackingMigration.includes("o.customer_user_id is null") ||
    !customerTrackingMigration.includes("o.vehicle_type::text") ||
    !customerTrackingMigration.includes("email_confirmed_at is not null") ||
    !customerTrackingSql.includes("email_confirmed_at is not null") ||
    !walletPaymentMigration.includes("v_order.customer_user_id is distinct from auth.uid()") ||
    !walletPaymentMigration.includes("email_confirmed_at is not null") ||
    !walletPaymentMigration.includes("wallet_transactions_one_delivery_debit_per_order") ||
    !customerWalletSql.includes("p_payment_method is null") ||
    !customerWalletSql.includes("u.email_confirmed_at is not null") ||
    !customerWalletSql.includes("set search_path = ''") ||
    !walletPaymentMigration.includes("create or replace function public.wallet_request_topup") ||
    !walletPaymentMigration.includes("p_payment_method is null") ||
    !walletPaymentMigration.includes("u.email_confirmed_at is not null") ||
    !walletPaymentMigration.includes("revoke all on function public.wallet_request_topup") ||
    walletPaymentMigration.includes("create unique index if not exists wallet_transactions_one_delivery_payment_per_order")) {
  throw new Error("Email-authenticated customers must track and pay their own linked orders; migrations must retain legacy ownership checks and one-time wallet debits.");
}

const driverLifecycleSql = await readFile("supabase/driver_order_lifecycle.sql", "utf8");
const productionReadinessSql = await readFile("supabase/production_readiness.sql", "utf8");
for (const [name, sql] of [
  ["customer order RPC", customerOrderRpc],
  ["driver lifecycle migration", driverLifecycleSql],
  ["production readiness migration", productionReadinessSql]
]) {
  if (!sql.includes("vehicle_type, customer_user_id") ||
      !sql.includes("p_vehicle_type, auth.uid()")) {
    throw new Error(name + " must link signed-in customer orders to auth.uid() while leaving guest orders unlinked.");
  }
  if (sql.includes("if p_pickup_region_id is null or p_delivery_region_id is null") ||
      !sql.includes("if p_pickup_region_id is not null") ||
      !sql.includes("if p_delivery_region_id is not null") ||
      !sql.includes("if p_pickup_region_id is not null and p_delivery_region_id is not null")) {
    throw new Error(name + " must support manual addresses when region IDs are omitted, while validating supplied regions and pricing known routes.");
  }
}

const account = await readFile("www/account.html", "utf8");
if (!account.includes('signInWithOtp({email') ||
    !account.includes('type:"email"') ||
    !account.includes('backup_phone') ||
    !account.includes('emailRedirectTo:window.location.href') ||
    !account.includes('signInWithPassword')) {
  throw new Error("Customer email verification, backup phone contact or staff login is incomplete.");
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

const serviceWorker = await readFile("www/service-worker.js", "utf8");
if (!serviceWorker.includes('appUrl("money-transfer.html")')) {
  throw new Error("Offline app shell is missing the future money-transfer information page.");
}
for (const asset of ['privacy.html','taj-menu.html','auto-o2-menu.js','manifest.webmanifest','icon.svg']) {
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
    !walletCheckout.includes("wallet_pay_delivery_order") ||
    !walletCheckout.includes("customer_user_id") ||
    !walletCheckout.includes("create_customer_order")) {
  throw new Error("Wallet checkout migration is missing verified customer-order ownership or wallet RPCs.");
}
const setupGuide = await readFile("supabase/PRODUCTION_SETUP.md", "utf8");
if (!setupGuide.includes("supabase/wallet_checkout.sql") ||
    !setupGuide.includes("لا تشغّل") ||
    !setupGuide.includes("wallet_order_payment.sql") ||
    !setupGuide.includes("migrations/20261225_email_wallet_order_payment.sql") ||
    !setupGuide.includes("orders.customer_user_id")) {
  throw new Error("Production setup must document the canonical wallet migration and exclude the legacy alternative.");
}
const snowinuSeed = await readFile("supabase/snowinu_menu_seed.sql", "utf8");
if (!snowinuSeed.includes("مطعم سنونو (SNOWINU)") ||
    !snowinuSeed.includes("بوكس المشاركة 3 أفراد") ||
    !snowinuSeed.includes("تشكن تندر")) {
  throw new Error("Snowinu live catalog seed is incomplete.");
}

const manualPricing = await readFile("supabase/allow_manual_order_pricing.sql", "utf8");
if (!manualPricing.includes("v_price_count = 0") ||
    !manualPricing.includes("v_delivery_price := null") ||
    !manualPricing.includes("notify pgrst, 'reload schema'")) {
  throw new Error("Manual office-agreed delivery pricing migration is incomplete.");
}

const appNav = appSource.match(/<nav class="mobile-bottom-nav"[\s\S]*?<\/nav>/)?.[0] || "";
const navTargets = [...appNav.matchAll(/<a\s+href="([^"]+)"/g)].map(match => match[1]);
if (navTargets.length !== 5 ||
    !navTargets.includes("#home") ||
    !navTargets.includes("#market") ||
    !navTargets.includes("customer.html#ordersList") ||
    !navTargets.includes("wallet.html") ||
    !navTargets.includes("account.html") ||
    !customer.includes('id="ordersList"')) {
  throw new Error("Customer bottom navigation must expose home, categories, orders, wallet and account, with a real orders destination.");
}

const liveApp = await readFile("www/live-app.js", "utf8");
if (!liveApp.includes('href.startsWith("customer.html")') ||
    !liveApp.includes('href==="wallet.html"') ||
    !liveApp.includes('href==="account.html"')) {
  throw new Error("Customer bottom navigation must highlight the active orders, wallet or account page.");
}

if (!liveApp.includes("if(dy>=pullThreshold&&event.cancelable)event.preventDefault();") ||
    liveApp.includes("if(event.cancelable)event.preventDefault();") ||
    !liveApp.includes('html,body{overscroll-behavior-y:auto}')) {
  throw new Error("Native pull-to-refresh must not cancel ordinary touch scrolling; only a deliberate pull past its threshold may be intercepted.");
}

const appPolish = await readFile("www/app-polish.css", "utf8");
if (!appPolish.includes('.mobile-bottom-nav a[aria-current="page"]') ||
    !appPolish.includes('.mobile-bottom-nav a[href="#home"]')) {
  throw new Error("Customer bottom navigation must visibly highlight the active destination.");
}
if (!appPolish.includes("grid-template-columns:repeat(5,minmax(0,1fr))!important")) {
  throw new Error("Customer bottom navigation must use five evenly sized destinations on mobile.");
}

console.log("AHMEDKO release validation passed: app pages, offline shell, email OTP with backup phone contact, WhatsApp fallback, wallet ledger, private receipt storage, manual pricing, wallet checkout, Snowinu catalog seed and protected partner flows.");
