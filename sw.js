// self.addEventListener("fetch", (event) => {
//   event.respondWith(
//     caches
//       .match(event.request)
//       .then((response) => {
//         return response || fetch(event.request);
//       })
//       .catch((err) => {
//         console.error(err);
//       })
//   );
// });

// self.addEventListener("message", (event) => {
//   // some async work
//   event.waitUntil(
//     someAsyncFunction().then((result) => {
//       event.source.postMessage(result); // respond properly
//     })
//   );
// });

// const CACHE_NAME = "arivelle-cache-v1";
// const urlsToCache = ["/", "/index.html", "/style.css", "/images/logo.png"];

// self.addEventListener("install", (event) => {
//   event.waitUntil(
//     caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache))
//   );
// });

// self.addEventListener("fetch", (event) => {
//   event.respondWith(
//     caches
//       .match(event.request)
//       .then((response) => response || fetch(event.request))
//   );
// });

const CACHE_NAME = "arivelle-cache-v1";
const urlsToCache = [
  "./",
  "./index.html",
  "./styles.css",
  "./index.js",
  "./images/arivelle_app_icon.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
      .catch((err) => console.error("Cache failed:", err))
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches
      .match(event.request)
      .then((response) => response || fetch(event.request))
  );
});
