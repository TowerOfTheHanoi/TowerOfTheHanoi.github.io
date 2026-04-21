const cacheName = "DefaultCompany-Hanoi's Tower-1.0";
const contentToCache = [
    "Build/5b0ed13a979c7d0528d06d310c63d5d9.loader.js",
    "Build/b80eb21ec7569fea74c125b55ac20d6c.framework.js.unityweb",
    "Build/c1401b933ae7fa121cf7dc676262b874.data.unityweb",
    "Build/968f82fdb3d068223a783ed679de8578.wasm.unityweb",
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
