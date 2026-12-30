// 《감독실 인박스》 서비스 워커 — 오프라인 앱 셸 + 새 버전 자동 새로고침
const VERSION = 'v1.3.0';
const CACHE = 'gaffers-inbox-' + VERSION;
const SHELL = [
  './', './index.html', './css/style.css',
  './js/app.js', './js/core.js', './js/dialogue.js',
  './js/data/registry.js', './js/data/personas.js',
  './js/data/scenario-a.js', './js/data/scenario-b.js', './js/data/scenario-c.js',
  './manifest.webmanifest', './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return; // API는 캐시하지 않음

  // 네트워크 우선(최신 버전), 실패 시 캐시 폴백
  event.respondWith(
    fetch(req).then((res) => {
      if (res && res.ok && res.type === 'basic') {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
      }
      return res;
    }).catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
  );
});

// 새 서비스 워커가 활성화되면 열려 있는 탭을 한 번 자동 새로고침
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});
