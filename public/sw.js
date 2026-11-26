// Service worker: appka funguje i offline.
// CACHE a PRECACHE_FILES doplní při buildu scripts/sw-build.mjs
const CACHE = 'tzt-dev';
const PRECACHE_FILES = [];
const BASE = new URL('./', self.location).pathname;
const PRECACHE = ['', ...PRECACHE_FILES].map((p) => BASE + p);

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Stránka: nejdřív síť (ať je vidět nová verze), offline z cache.
// Ostatní soubory: z cache, a když tam nejsou, ze sítě (a uložit).
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(BASE + 'index.html', copy));
          }
          return res;
        })
        .catch(() => caches.match(BASE + 'index.html', { ignoreVary: true })),
    );
    return;
  }
  event.respondWith(
    caches.match(req, { ignoreVary: true }).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
      }
      return res;
    })),
  );
});
