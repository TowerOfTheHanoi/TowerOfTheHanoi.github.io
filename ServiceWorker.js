const cacheName = "DefaultCompany-Hanoi's Tower-1.0";
const contentToCache = [
    "Build/cb01384c63f770335b69e95bd33859b9.loader.js",
    "Build/b80eb21ec7569fea74c125b55ac20d6c.framework.js.unityweb",
    "Build/0ccbe12dd52700be8acbf5491b66c241.data.unityweb",
    "Build/0eec8be22b9539f195ff6506c58d1f3f.wasm.unityweb",
    "TemplateData/style.css"

];

self.addEventListener('install', function (e) {
    console.log('[Service Worker] Install');
    
    e.waitUntil((async function () {
      const cache = await caches.open(cacheName);
      console.log('[Service Worker] Caching all: app shell and content');
      await cache.addAll(contentToCache);
    })());
});

self.addEventListener('fetch', function (e) {
    e.respondWith((async function () {
      let response = await caches.match(e.request);
      console.log(`[Service Worker] Fetching resource: ${e.request.url}`);
      if (response) { return response; }

      response = await fetch(e.request);
      const cache = await caches.open(cacheName);
      console.log(`[Service Worker] Caching new resource: ${e.request.url}`);
      cache.put(e.request, response.clone());
      return response;
    })());
});
