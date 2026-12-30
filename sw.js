const CACHE_NAME = 'charcut-tracker-v7-0';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon.svg', './sync.js', './visuals.js', './fonts/archivo-latin-wght-normal.woff2', './fonts/barlow-latin-500-normal.woff2', './fonts/barlow-latin-600-normal.woff2', './fonts/barlow-condensed-latin-600-normal.woff2', './fonts/barlow-condensed-latin-700-normal.woff2'];
self.addEventListener('install', event => { event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', event => { event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('charcut-tracker-') && key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', event => { if (event.request.method !== 'GET') return; if (new URL(event.request.url).origin !== self.location.origin) return; /* V6.10 : ne jamais mettre en cache les appels de synchro (autre origine) */ event.respondWith(fetch(event.request).then(response => { const copy=response.clone(); caches.open(CACHE_NAME).then(cache=>cache.put(event.request,copy)).catch(()=>{}); return response; }).catch(()=>caches.match(event.request).then(response=>response || caches.match('./index.html')))); });
self.addEventListener('push', event => {
  let data = { title: "Charcut’ Tracker", body: "Un rappel est à consulter.", url: "./" };
  try { if (event.data) data = { ...data, ...event.data.json() }; } catch (_) { if (event.data) data.body = event.data.text(); }
  event.waitUntil(self.registration.showNotification(data.title || "Charcut’ Tracker", { body: data.body || "Un rappel est à consulter.", icon: "./icon.svg", badge: "./icon.svg", data: { url: data.url || "./" }, tag: data.tag || "charcut-tracker-reminder" }));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const url = new URL((event.notification.data && event.notification.data.url) || "./", self.location.origin).href;
  event.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => { for (const client of list) { if (client.url.startsWith(self.location.origin) && "focus" in client) return client.focus(); } return self.clients.openWindow ? self.clients.openWindow(url) : undefined; }));
});
