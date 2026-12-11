const cacheName = 'mbbs-pocket-0.2.0';
const shell = [
  './', './index.html', './styles.css', './app.js', './assets/curriculum.txt',
  './assets/curriculum-questions.json', './assets/shoulder.json', './assets/atlas.json',
  './assets/mbbs-chapter-guides.pdf', './assets/shoulder-reference.pdf', './assets/shoulder-diagram.png', './assets/shoulder-hero.png',
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(shell)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(names => Promise.all(names.filter(name =>
    name.startsWith('mbbs-pocket-') && name !== cacheName).map(name => caches.delete(name))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const {request} = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope) || request.headers.has('Range')) return;
  event.respondWith(fetch(request).then(response => {
    if (response.ok) {
      const saved = response.clone();
      event.waitUntil(caches.open(cacheName).then(cache => cache.put(request, saved)).catch(() => {}));
    }
    return response;
  }).catch(async () => (await caches.match(request)) ??
    (request.mode === 'navigate' ? caches.match('./index.html') : Response.error())));
});
