// Increment CACHE_VERSION whenever application shell changes.
const CACHE_VERSION = 'chinese-vocab-pwa-v6-cumulative-uiux3-r5-native-input';
const SHELL = ['./','./index.html','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./modules/hanzi-writing/writing.js','./modules/hanzi-writing/writing.css'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_VERSION).then(cache => cache.addAll(SHELL)));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith('chinese-vocab-pwa-') && name !== CACHE_VERSION).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});
self.addEventListener('message', event => {
  if (event.data?.type === 'SKIP_WAITING') self.skipWaiting();
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) {
    if(url.href === 'https://cdn.jsdelivr.net/npm/hanzi-writer@3.7.3/dist/hanzi-writer.min.js') event.respondWith((async()=>{const c=await caches.open('cn-hanzi-assets-v1');const old=await c.match(request);if(old)return old;const r=await fetch(request);if(r.ok||r.type==='opaque')await c.put(request,r.clone());return r;})());
    return;
  }
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try { const response = await fetch(request); if(response.ok) { const cache=await caches.open(CACHE_VERSION); await cache.put('./index.html',response.clone()); } return response; }
      catch { return (await caches.match(request)) || (await caches.match('./index.html')) || Response.error(); }
    })());
    return;
  }
  event.respondWith(caches.match(request).then(cached => cached || fetch(request).then(response => {
    if(response.ok && SHELL.some(path => new URL(path,self.registration.scope).href === url.href)) {
      const copy=response.clone(); caches.open(CACHE_VERSION).then(cache=>cache.put(request,copy));
    }
    return response;
  })));
});
