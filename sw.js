const CACHE_NAME = 'carnet-app-cache-v1';
const urlsToCache = [
  '/',
  '/index.html', // Asegúrate que el nombre de tu archivo HTML principal sea este
  'https://cdn.jsdelivr.net/npm/flatpickr/dist/flatpickr.min.css',
  'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600;700&family=Mulish:wght@500;700&display=swap',
  'https://cdn.jsdelivr.net/npm/flatpickr',
  'https://i.ibb.co/SwFGTY5v/Licnueva.jpg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request);
      })
  );
});