/**
 * HUGE NOTE TO SELF
 * SW MUST BE IN THE SAME DIRECTORY AS JS TRYING TO REGISTER IT.
 */

let cacheName = 'CSv1';

// TODO
// Left off on trying to cache all the proper files.
// I believe I just have to rename the file paths.
// Files to cache.
const cachedFiles = [
  './index.html',
  './manifest.json',
  './script.js',
  '/src/stylesheets/homeStyles.css',
  '/src/locationInformation/locations.html',
  '/src/formPages/contact.js',
  '/src/formPages/ContactOwner.html',
  '/src/formPages/RegistrationForm.html',
  '/src/formPages/registrationForm.js',
  '/src/exports/animalClass.js',
  '/src/exports/API_Cooldown.js',
  '/src/exports/generateCSRFToken.js',
  '/src/exports/getImageFromAPI.js',
  '/src/exports/openWeatherAPI.js',
  '/src/exports/properString.js',
  '/src/exports/sanitize.js',
  '/src/exports/servicesEnumerations.js',
  '/src/exports/validateAnimalID.js',
  '/src/exports/validateDate.js',
  '/src/exports/validateEmail.js',
  '/src/exports/validateName.js',
  '/src/exports/validatePhoneNum.js',
  '/src/exports/validateSpecies.js',
];

// Install service worker and cahe files.
self.addEventListener('install', (event) => {
  event.waitUntil(
    // Open the cache
    caches
      .open(cacheName)
      .then((cache) => {
        console.log('Caching Files...');
        // Now all the files get cached.
        return cache.addAll(cachedFiles);
      })
      .then(() => {
        // Now force the service worker to activate.
        self.skipWaiting();
      })
      .catch((err) => {
        console.log('Cache Failed:', err);
      })
  );
});

self.addEventListener('activate', (event) => {
  console.log('Service worker is now activated.');
  event.waitUntil(
    // Look for old caches to delete.
    caches.keys().then(function (keyList) {
      // Promise to delete all old caches...
      return Promise.all(
        // Find the old caches and if they are not matched to current on network delete them.
        keyList.map(function (key) {
          if (key !== cacheName) {
            console.log('Removing Old Cache', key);
            return caches.delete(key);
          }
        })
      );
    })
  );

  // This service worker will now be the controller.
  return self.clients.claim();
  /**
   * "controller" means it actively manages requests and responses between a web page and the network,
   * sitting in the middle to intercept, modify, or serve content from a cache,
   * essentially acting as a proxy or interceptor for the page,
   * giving it power over offline functionality and performance
   */
});

// Now to handle for when service worker fetches files.
self.addEventListener('fetch', (event) => {
  // console.log('Fetched for', event.request.url);
  console.log('Fetched Event has Occured');
  event.respondWith(
    caches.match(event.request).then((response) => {
      // Return for if we have the file/request cached other wise try to go through the network.
      return response || fetch(event.request);
    })
  );
});
