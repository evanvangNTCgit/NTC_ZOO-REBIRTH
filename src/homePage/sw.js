/**
 * HUGE NOTE TO SELF
 * SW MUST BE IN THE SAME DIRECTORY AS JS TRYING TO REGISTER IT.
 */

let cacheName = 'CSv4';


const cachedFiles = [
  '/',
  '/stylesheets/homeStyles.css',
  '/index.html',
  '/manifest.json',
  '/script.js',
  '/adminscript.js',
  '/zooCrudFuncs.js',
  '/locationInformation/locations.html',
  'locationInformation/locations.js',
  '/formPages/contact.js',
  '/formPages/ContactOwner.html',
  '/formPages/RegistrationForm.html',
  '/formPages/registrationForm.js',
  '/components/Weather/WeatherComponent.js',
  '/components/AnimalCarousel/AnimalCard.js',
  '/components/testComponents/vangComponent.js',
  '/exports/animalClass.js',
  '/exports/API_Cooldown.js',
  '/exports/generateCSRFToken.js',
  '/exports/openWeatherAPI.js',
  '/exports/properString.js',
  '/exports/sanitize.js',
  '/exports/servicesEnumerations.js',
  '/exports/validateAnimalID.js',
  '/exports/validateDate.js',
  '/exports/validateEmail.js',
  '/exports/validateName.js',
  '/exports/validatePhoneNum.js',
  '/exports/validateSpecies.js',
  '/exports/API_Exports/OpenWeatherAPI.js',
  '/exports/API_Exports/getImageFromAPI.js',
  '/exports/API_Exports/postAnimalData.js',
  '/exports/API_Exports/getAnimalData.js',
  '/exports/zooState.js',
  '/exports/csrfTokenHandling.js',
  '/services/animalSectionUpdateService.js',
  '/documents/catPlaceholder.jpg',
  '/notify.js',
];

// Justice Code
// Lets me see the individual files that failed to cache.
// Function to cache files one by one and log results.
const cacheFilesIndividually = async (cache, files) => {
  for (const file of files) {
    try {
      await cache.add(file);
      console.log(`Cached successfully: ${file}`);
    } catch (error) {
      console.error(`Failed to cache: ${file}`, error);
    }
  }
};

// Install service worker and cahe files.
self.addEventListener('install', (event) => {
  event.waitUntil(
    // Open the cache
    caches
      .open(cacheName)
      .then((cache) => {
        console.log('Caching Files...');
        // Now all the files get cached.
        // return cache.addAll(cachedFiles);
        cacheFilesIndividually(cache, cachedFiles);
      })
      .then(() => {
        // Now force the service worker to activate.
        console.log('All files should be cached service worker installed');
        // self.skipWaiting();
      })
      .catch((err) => {
        console.log('Cache Failed:', err);
      })
  );
});

self.addEventListener('activate', (event) => {
  console.log('Service worker is activated');
  event.waitUntil(
    // Get all the cache keys or cache names
    // Then delete the old ones.
    caches.keys().then((keyList) => {
      return Promise.all(
        keyList.map((key) => {
          if (key !== cacheName) {
            console.log('Deleting old cache:', key);
            return caches.delete(key);
          }
        })
      );
    })
  );
});


// Now to handle for when service worker fetches files.
self.addEventListener('fetch', (event) => {
  // console.log('Fetched for', event.request.url);
  console.log('Fetching', event.request.url);
  event.respondWith(
    // Match the request to a cached file.
    caches.match(event.request).then((response) => {
      // Return for if we have the file/request cached other wise try to go through the network.
      return response || fetch(event.request)
    })
      .catch((err) => {
        console.log('A fetch has failed', err);
      })
  );
});
