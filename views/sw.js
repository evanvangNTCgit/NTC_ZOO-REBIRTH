const CACHE_NAME = "ntc-zoo-cache-33";
const APP_SHELL = [
  "/",
  "/dist/vangStyles.css",
  "/dist/bootstrap.min.css",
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

        // Make sure we received a valid response.
        if (!networkResponse || networkResponse.status !== 200) {
          throw new Error("Network response was not valid.");
        }

        // Clone the response because one copy is returned
        // and the other copy is saved to the cache.
        const responseClone = networkResponse.clone();

        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseClone);
        });

        // Return the newest version from the internet.
        return networkResponse;
      })
      .catch(() => {

        // If the internet failed, use the cached version.
        return caches.match(event.request);
      })
  );
});
