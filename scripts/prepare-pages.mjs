import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const appDir = path.resolve(process.env.AHMEDKO_PAGES_APP_DIR || "site/app");
const indexPath = path.join(appDir, "index.html");
const manifestPath = path.join(appDir, "manifest.webmanifest");

const html = await readFile(indexPath, "utf8");
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));

if (!html.includes("</body>")) {
  throw new Error("Hosted app index.html has no closing body tag.");
}
if (html.includes("AHMEDKO_PWA_INSTALL_V1")) {
  throw new Error("PWA install bootstrap already exists; refusing duplicate injection.");
}

const configuredBasePath = process.env.AHMEDKO_PAGES_BASE_PATH || "./";
const appBasePath = configuredBasePath === "./"
  ? "./"
  : configuredBasePath.replace(/^\/*/, "/").replace(/\/*$/, "/");
manifest.id = appBasePath;
manifest.start_url = appBasePath;
manifest.scope = appBasePath;
manifest.icons = [
  { src: "icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
  { src: "icon-512.png", sizes: "512x512", type: "image/png", purpose: "any maskable" }
];
for (const shortcut of manifest.shortcuts || []) {
  if (typeof shortcut.url === "string" && shortcut.url.startsWith("/ahmedko-delivery/")) {
    shortcut.url = shortcut.url.replace("/ahmedko-delivery/", appBasePath);
  }
}

const bootstrap = `
<!-- AHMEDKO_PWA_INSTALL_V1: browser-only PWA install and offline registration -->
<style id="ahmedko-pwa-install-style">
  #ahmedkoPwaInstall{position:fixed;z-index:120;right:14px;bottom:calc(82px + env(safe-area-inset-bottom));display:none;align-items:center;gap:10px;max-width:min(390px,calc(100vw - 28px));padding:10px 12px;border:1px solid #f5c32b;border-radius:15px;background:#071a35;color:#fff;box-shadow:0 10px 30px #071a3550;font:13px system-ui,Tahoma,Arial}
  #ahmedkoPwaInstall[hidden]{display:none!important}
  #ahmedkoPwaInstall button{min-height:42px;border:0;border-radius:10px;padding:9px 13px;background:#f5c32b;color:#071a35;font-weight:900;white-space:nowrap;cursor:pointer}
  #ahmedkoPwaInstall span{line-height:1.55}
  @media(min-width:700px){#ahmedkoPwaInstall{bottom:20px}}
</style>
<aside id="ahmedkoPwaInstall" hidden aria-live="polite">
  <span id="ahmedkoPwaInstallText">ثبّت أحمدكو للوصول السريع.</span>
  <button id="ahmedkoPwaInstallButton" type="button">تثبيت التطبيق</button>
</aside>
<script>
(() => {
  const bar = document.getElementById('ahmedkoPwaInstall');
  const button = document.getElementById('ahmedkoPwaInstallButton');
  const message = document.getElementById('ahmedkoPwaInstallText');
  if (!bar || !button) return;
  const isStandalone = () =>
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;
  if (isStandalone()) return;

  let installPrompt = null;
  const isAppleMobile = /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const show = () => { bar.hidden = false; bar.style.display = 'flex'; };

  if (isAppleMobile) {
    message.textContent = 'للتثبيت على iPhone: اضغط مشاركة ثم «إضافة إلى الشاشة الرئيسية».';
    show();
  }
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
    message.textContent = 'ثبّت أحمدكو على هاتفك للوصول السريع.';
    show();
  });
  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    bar.hidden = true;
    bar.style.display = 'none';
  });
  button.addEventListener('click', async () => {
    if (installPrompt) {
      const promptEvent = installPrompt;
      installPrompt = null;
      await promptEvent.prompt();
      const choice = await promptEvent.userChoice;
      if (choice && choice.outcome === 'accepted') {
        message.textContent = 'بدأ تثبيت أحمدكو.';
        button.hidden = true;
      } else {
        message.textContent = 'يمكنك تثبيت أحمدكو لاحقاً من قائمة المتصفح.';
      }
      return;
    }
    if (isAppleMobile) {
      message.textContent = 'افتح قائمة المشاركة في Safari ثم اختر «إضافة إلى الشاشة الرئيسية».';
      return;
    }
    message.textContent = 'افتح قائمة المتصفح ⋮ ثم اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».';
  });

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./service-worker.js', { scope: './', updateViaCache: 'none' })
        .then(registration => registration.update().catch(() => {}))
        .catch(error => console.warn('AHMEDKO offline/PWA registration failed:', error));
    }, { once: true });
  }
})();
</script>
`;

const updatedHtml = html.replace("</body>", bootstrap + "\n</body>");
await writeFile(indexPath, updatedHtml);
await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + "\n");

const checkHtml = await readFile(indexPath, "utf8");
const checkManifest = JSON.parse(await readFile(manifestPath, "utf8"));
if (!checkHtml.includes("navigator.serviceWorker.register") ||
    !checkHtml.includes("beforeinstallprompt") ||
    checkManifest.start_url !== appBasePath ||
    checkManifest.scope !== appBasePath ||
    checkManifest.icons.length !== 2) {
  throw new Error("Hosted PWA install configuration failed post-write validation.");
}
console.log("Hosted PWA configured: scoped manifest, service worker registration and install prompt.");
