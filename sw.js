self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // 기본 네트워크 요청 통과 (환율 API 및 지도 실시간 연동 유지)
  event.respondWith(fetch(event.request).catch(() => caches.match(event.request)));
});