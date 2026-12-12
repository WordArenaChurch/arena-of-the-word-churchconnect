const CACHE_NAME = 'word-arena-v3';
const urlsToCache = [
  './',
  './index.html',
  './login.html',
  './members.html',
  './attendance.html',
  './first-timers.html',
  './follow-up.html',
  './giving.html',
  './announcements.html',
  './directory.html',
  './inbox.html',
  './admin.html',
  './devotionals.html',
  './logo.jpg',
  './manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(urlsToCache);
    })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      if (response) {
        return response;
      }
      return fetch(event.request);
    })
  );
});