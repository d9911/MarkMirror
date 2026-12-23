const CACHE_NAME = 'markmirror-static-v3.0.0';

const STATIC_FILES = [
  './',
  './index.html',
  './src/app/content/en.js',
  './src/app/content/es.js',
  './src/app/content/index.js',
  './src/app/content/ru.js',
  './src/app/main.js',
  './src/app/styles/base.css',
  './src/app/styles/layout.css',
  './src/app/styles/tokens.css',
  './src/features/analytics/analytics-panel.js',
  './src/features/analytics/analytics.css',
  './src/features/analytics/analytics.js',
  './src/features/analytics/index.js',
  './src/features/design-prompt/design.md',
  './src/features/design-prompt/index.js',
  './src/features/editor/editor-actions.js',
  './src/features/editor/editor.css',
  './src/features/editor/index.js',
  './src/features/editor/markdown-editor.js',
  './src/features/editor/simple-editor.js',
  './src/features/kaleidoscope/index.js',
  './src/features/kaleidoscope/ui/kaleidoscope.css',
  './src/features/kaleidoscope/ui/kaleidoscope.js',
  './src/features/kaleidoscope/ui/shader.js',
  './src/features/language/index.js',
  './src/features/language/language.js',
  './src/features/preview/domain/markdown-parser.js',
  './src/features/preview/index.js',
  './src/features/preview/ui/preview-panel.js',
  './src/features/preview/ui/preview.css',
  './src/features/pwa/index.js',
  './src/features/pwa/pwa-manager.js',
  './src/features/scrollbar/index.js',
  './src/features/scrollbar/scrollbar.css',
  './src/features/search-replace/index.js',
  './src/features/search-replace/search-replace.css',
  './src/features/search-replace/search-replace.js',
  './src/features/theme/index.js',
  './src/fonts/fonts.css',
  './src/fonts/martian-mono-cyrillic-wdth-normal.woff2',
  './src/fonts/martian-mono-latin-wdth-normal.woff2',
  './src/fonts/onest-cyrillic-wght-normal.woff2',
  './src/fonts/onest-latin-wght-normal.woff2',
  './src/fonts/unbounded-latin-wght-normal.woff2',
  './src/manifest.webmanifest',
  './src/shared/current-year.js',
  './src/shared/file-handler.js',
  './src/shared/i18n/en.js',
  './src/shared/i18n/es.js',
  './src/shared/i18n/index.js',
  './src/shared/i18n/ru.js',
  './src/shared/markdown-elements.js',
  './src/shared/notice.js',
  './src/shared/storage.js',
  './src/vendor/codemirror.js',
  './src/vendor/highlight/highlight.min.js',
  './src/vendor/libs/marked.min.js',
  './src/vendor/libs/purify.min.js',
  './src/img/favicon.ico',
  './src/img/icon-32x32.png',
  './src/img/icon-48x48.png',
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
