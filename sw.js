/* ============================================
   GIVE TO GAIN — Service Worker
   Network-first with offline fallback.
   Bump CACHE_NAME when you change cached files' structure.
   ============================================ */

const CACHE_NAME = 'give-to-gain-v2';
const CORE = [
    './',
    'index.html',
    'css/style.css',
    'js/content.js',
    'js/main.js',
    'js/stories.js',
    'assets/logo.png',
    'favicon.svg'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            // add one by one so a single missing file can't break install
            .then((cache) => Promise.all(CORE.map((url) => cache.add(url).catch(() => {}))))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((names) => Promise.all(names.filter((n) => n !== CACHE_NAME).map((n) => caches.delete(n))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const req = event.request;
    const url = new URL(req.url);

    // Only handle same-origin GETs; never touch YouTube, fonts, or video range requests
    if (req.method !== 'GET' || url.origin !== self.location.origin || req.headers.has('range')) return;
    if (/\.(mp4|webm|mov)$/i.test(url.pathname)) return;

    event.respondWith(
        fetch(req)
            .then((response) => {
                if (response.ok) {
                    const copy = response.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
                }
                return response;
            })
            .catch(() => caches.match(req).then((hit) => hit || (req.mode === 'navigate' ? caches.match('index.html') : Response.error())))
    );
});
