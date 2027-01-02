const CACHE_NAME = 'noctune-studio-v158';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './demo/demo-cover.jpg',
  './demo/demo.lrc',
  './demo/dao-nay-cover.jpg',
  './demo/dao-nay.lrc',
  './demo/doi-khi-cover.jpg',
  './demo/doi-khi.lrc',
  './demo/is-there-someone-else-cover.jpg',
  './demo/is-there-someone-else.lrc',
  './demo/my-only-vice-cover.jpg',
  './demo/my-only-vice.lrc',
  './demo/reminder-cover.jpg',
  './demo/reminder.lrc',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(ASSETS.map((url) => cache.add(url)))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  // Bypass Service Worker for audio/media streaming & HTTP Range requests
  const url = req.url.toLowerCase();
  if (req.headers.has('range') || url.endsWith('.mp3') || url.endsWith('.flac') || url.endsWith('.m4a') || url.endsWith('.wav') || url.endsWith('.ogg')) {
    return;
  }
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req)
        .then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => {
          if (req.mode === 'navigate') return caches.match('./index.html');
          return new Response('', { status: 504 });
        });
    })
  );
});
