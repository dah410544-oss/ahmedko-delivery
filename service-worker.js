const CACHE_NAME = "ahmedko-live-v99";
const appUrl = path => new URL(path, self.registration.scope).toString();
const APP_SHELL = [appUrl("index.html"), appUrl("manifest.webmanifest"), appUrl("icon.svg"), appUrl("live-app.js"), appUrl("app-polish.css")];
const OPTIONAL_OFFLINE_PAGES = [appUrl("account.html"), appUrl("account-deletion.html"), appUrl("wallet.html"), appUrl("money-transfer.html"), appUrl("customer.html"), appUrl("admin.html"), appUrl("driver.html"), appUrl("restaurant.html"), appUrl("privacy.html"), appUrl("terms.html"), appUrl("partners.html"), appUrl("shipping.html"), appUrl("taj-menu.html"), appUrl("auto-o2-menu.js")];
const NAVIGATION_TIMEOUT_MS = 1400;

async function cacheResponse(request, response) {
  if (!response || !response.ok || response.type !== "basic") return response;
  try { await (await caches.open(CACHE_NAME)).put(request, response.clone()); }
  catch (error) { console.warn("AHMEDKO cache write failed:", error); }
  return response;
}

async function refreshInBackground(request) {
  try { await cacheResponse(request, await fetch(request, { cache: "no-cache" })); }
  catch { /* Keep the last known good copy when offline. */ }
}

self.addEventListener("push", event => {
  let payload = {};
  try { payload = event.data ? event.data.json() : {}; }
  catch { payload = { body: event.data ? event.data.text() : "" }; }
  const title = payload.title || "أحمدكو ديلفري";
  const options = { body: payload.body || payload.message || "لديك تحديث جديد من أحمدكو.", icon: appUrl("icon.svg"), badge: appUrl("icon.svg"), tag: payload.tag || "ahmedko-update", renotify: Boolean(payload.renotify), requireInteraction: Boolean(payload.requireInteraction), vibrate: Array.isArray(payload.vibrate) ? payload.vibrate : [160, 80, 160], data: { url: payload.url || appUrl("index.html") } };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const target = new URL(event.notification.data && event.notification.data.url ? event.notification.data.url : appUrl("index.html"), self.registration.scope).toString();
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const client of windows) {
      if (client.url.startsWith(self.registration.scope) && "focus" in client) { await client.navigate(target); return client.focus(); }
    }
    return self.clients.openWindow(target);
  })());
});

self.addEventListener("message", event => { if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting(); });
self.addEventListener("install", event => { event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("ahmedko-live-") && key !== CACHE_NAME).map(key => caches.delete(key)));
    if (self.registration.navigationPreload) await self.registration.navigationPreload.enable().catch(() => {});
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const isNavigation = request.mode === "navigate" || request.destination === "document";
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request, { ignoreSearch: false });
    if (isNavigation) {
      const networkTask = (async () => {
        const preload = await event.preloadResponse;
        const response = preload || await fetch(request, { cache: "no-cache" });
        await cacheResponse(request, response);
        return response;
      })();
      let timer;
      const timeout = new Promise(resolve => { timer = setTimeout(() => resolve(null), NAVIGATION_TIMEOUT_MS); });
      const response = await Promise.race([networkTask, timeout]);
      clearTimeout(timer);
      if (response) return response;
      if (cached) { event.waitUntil(networkTask.catch(() => {})); return cached; }
      try { const lateResponse = await networkTask; if (lateResponse) return lateResponse; } catch {}
      return (await cache.match(appUrl("index.html"))) || Response.error();
    }
    // Static assets use stale-while-revalidate: repeat visits render instantly
    // from cache while the newest copy is fetched for the next page load.
    const isStaticAsset = ["style", "script", "image", "font", "manifest", "worker"].includes(request.destination);
    const networkTask = fetch(request, { cache: "no-cache" }).then(response => cacheResponse(request, response));
    if (isStaticAsset && cached) {
      event.waitUntil(networkTask.catch(() => {}));
      return cached;
    }
    try {
      return await networkTask;
    } catch {
      if (cached) return cached;
      return Response.error();
    }
  })());
});
