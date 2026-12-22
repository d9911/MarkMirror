const CACHE_NAME = 'markmirror-static-v2.3.0';

const STATIC_FILES = [
  './',
  './index.html',
  './src/app/main.js',
  './src/app/styles/main.css',
  './src/features/analytics/analytics-panel.js',
  './src/features/analytics/analytics.js',
  './src/features/analytics/index.js',
  './src/features/editor/editor-actions.css',
  './src/features/editor/editor-actions.js',
  './src/features/editor/index.js',
  './src/features/editor/markdown-editor.js',
  './src/features/editor/simple-editor.js',
  './src/features/language/index.js',
  './src/features/language/language.js',
  './src/features/preview/domain/markdown-parser.js',
  './src/features/preview/index.js',
  './src/features/preview/ui/preview-panel.js',
  './src/features/pwa/index.js',
  './src/features/pwa/pwa-manager.js',
  './src/features/search-replace/index.js',
  './src/features/search-replace/search-replace.js',
  './src/manifest.webmanifest',
  './src/shared/file-handler.js',
  './src/shared/storage.js',
  './src/vendor/codemirror.js',
  './src/vendor/highlight/default.min.css',
  './src/vendor/highlight/github-dark.min.css',
  './src/img/icon-192x192.png',
  './src/img/icon-512x512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(STATIC_FILES))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((names) => Promise.all(
        names
          .filter((name) => name.startsWith('markmirror-') && name !== CACHE_NAME)
          .map((name) => caches.delete(name)),
      ))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;

      return fetch(event.request).then((networkResponse) => {
        if (!networkResponse || networkResponse.status !== 200) return networkResponse;

        const responseToCache = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseToCache));
        return networkResponse;
      });
    }),
  );
});
