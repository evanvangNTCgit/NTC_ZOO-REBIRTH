const CACHE_NAME = "ntc-zoo-cache-37";

const APP_SHELL = [
  // Main pages
  "/",

  // CSS
  "/bootstrap.min.css",
  "/vangStyles.css",

  // JavaScript
  "/scripts/bootstrap.bundle.min.js",
  "/dist/site.bundle.js",
  "/dist/animal.bundle.js",
  "/dist/contact.bundle.js",
  "/dist/location.bundle.js",
  "/dist/registration.bundle.js",

  // Favicon / PWA
  "/favicon/site.webmanifest",
  "/favicon/favicon.ico",
  "/favicon/favicon-16x16.png",
  "/favicon/favicon-32x32.png",
  "/favicon/apple-touch-icon.png",
  "/favicon/android-chrome-192x192.png",
  "/favicon/android-chrome-512x512.png",

  // Website images
  "/documents/safarianimals.png",
  "/documents/woman-petting-giraffe.avif",
  "/documents/hand-holding-compass.avif",
  "/documents/handshakeHd.avif",
  "/documents/happy-gorrilla.avif",
  "/documents/happy-mountain-goat.avif",
  "/documents/pandaHdPortrait.avif",
  "/documents/paperwork-on-desk.avif",
  "/documents/zookeeper-with-falcon.avif",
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
  const { request } = event;

  // Only handle GET requests.
  if (request.method !== "GET") {
    return;
  }

  const url = new URL(request.url);

  // Ignore requests to other origins.
  if (url.origin !== self.location.origin) {
    return;
  }

  // Network-first for EJS pages rendered by Express.
  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request);

          if (response.ok) {
            const cache = await caches.open(CACHE_NAME);
            await cache.put(request, response.clone());
          }

          return response;
        } catch {
          // First, try the exact page that was requested.
          const cachedPage = await caches.match(request);

          if (cachedPage) {
            return cachedPage;
          }

          // If that page isn't cached, try the homepage.
          const cachedHome = await caches.match("/");

          if (cachedHome) {
            return cachedHome;
          }

          return Response.error();
        }
      })()
    );

    return;
  }

  // Cache-first for static assets.
  event.respondWith(
    (async () => {
      const cachedResponse = await caches.match(request);

      if (cachedResponse) {
        return cachedResponse;
      }

      try {
        const response = await fetch(request);

        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(request, response.clone());
        }

        return response;
      } catch {
        // Don't return HTML for a missing CSS or JS file.
        return Response.error();
      }
    })()
  );
});