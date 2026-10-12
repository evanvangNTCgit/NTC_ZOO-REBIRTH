const CACHE_NAME = "ntc-zoo-cache-32";
const APP_SHELL = [
  "/",
  "/vangStyles.css",
  "/scripts/navScript.js",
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
