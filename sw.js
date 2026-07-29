const CACHE_NAME = 'lzsh-workbench-v4';

self.addEventListener('install', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.map(k => caches.delete(k))))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

// 不缓存，每次从网络获取
self.addEventListener('fetch', event => {
  event.respondWith(fetch(event.request));
});
