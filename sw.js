'use strict';

const CACHE_NAME = 'car00-nfc-v2';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './fonts.css',
  './text-fx.js',
  './app.js',
  './favicon.svg',
  './icon-maskable.svg',
  './manifest.webmanifest',
  './404.html',
  './fonts/ChakraPetch-latin-5cd61ddc.woff2',
  './fonts/ChakraPetch-latin-7a493887.woff2',
  './fonts/ChakraPetch-latin-893df0b5.woff2',
  './fonts/ChakraPetch-latin-ccefa6be.woff2',
  './fonts/ChakraPetch-latin-ext-02896947.woff2',
  './fonts/ChakraPetch-latin-ext-17f68e98.woff2',
  './fonts/ChakraPetch-latin-ext-5771d102.woff2',
  './fonts/ChakraPetch-latin-ext-c57004e2.woff2',
  './fonts/JetBrainsMono-latin-0a7197f9.woff2',
  './fonts/JetBrainsMono-latin-ext-c8b23d7b.woff2',
  './fonts/SpaceGrotesk-latin-4ecc7e89.woff2',
  './fonts/SpaceGrotesk-latin-ext-c0b2233d.woff2'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(request);

      const networkPromise = fetch(request)
        .then((response) => {
          if (response && response.ok && response.type === 'basic') {
            cache.put(request, response.clone()).catch(() => {});
          }
          return response;
        })
        .catch(() => null);

      if (cached) {
        event.waitUntil(networkPromise);
        return cached;
      }

      const networkResponse = await networkPromise;
      if (networkResponse) {
        return networkResponse;
      }

      if (request.mode === 'navigate') {
        const fallback = await cache.match('./index.html');
        if (fallback) return fallback;
      }

      return Response.error();
    })
  );
});
