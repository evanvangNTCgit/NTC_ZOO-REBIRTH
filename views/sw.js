const CACHE_NAME = "ntc-zoo-cache-34";
const APP_SHELL = [
  "/",
  "/bootstrap.min.css",
  "/vangStyles.css",
  "/scripts/bootstrap.bundle.min.js",
  "/dist/site.bundle.js",
  "/dist/contact.bundle.js",
  "/dist/location.bundle.js",
  "/dist/registration.bundle.js",
  "/favicon/site.webmanifest",
  "/favicon/favicon.ico",
  "/favicon/favicon-16x16.png",
  "/favicon/favicon-32x32.png",
  "/favicon/apple-touch-icon.png",
  "/favicon/android-chrome-192x192.png",
  "/favicon/android-chrome-512x512.png",
  "/documents/safarianimals.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});


self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        // Cache only successful responses.
        if (networkResponse.ok) {
          const responseClone = networkResponse.clone();

          event.waitUntil(
            caches.open(CACHE_NAME).then((cache) => {
              return cache.put(event.request, responseClone);
            })
          );
        }

        // Return the network response, including legitimate 404 responses.
        return networkResponse;
      })
      .catch(async () => {
        // If the network fails, try the cache.
        const cachedResponse = await caches.match(event.request);

        if (cachedResponse) {
          return cachedResponse;
        }

        // No network response or cached response is available.
        return Response.error();
      })
  );
});

