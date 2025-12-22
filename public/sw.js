const CACHE_NAME = "simple-website-v1";

// Install event - skip waiting immediately
self.addEventListener("install", (event) => {
  console.log("[Service Worker] Installing...");
  event.waitUntil(
    self.skipWaiting().then(() => {
      console.log("[Service Worker] Skipped waiting");
    }),
  );
});

// Activate event - clean up old caches and take control immediately
self.addEventListener("activate", (event) => {
  console.log("[Service Worker] Activating...");
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== CACHE_NAME) {
              console.log("[Service Worker] Deleting old cache:", cacheName);
              return caches.delete(cacheName);
            }
          }),
        );
      })
      .then(() => {
        console.log("[Service Worker] Claiming clients");
        return self.clients.claim();
      }),
  );
});

// Fetch event - network first, fallback to cache
self.addEventListener("fetch", (event) => {
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        // Only cache successful responses
        if (
          !response ||
          response.status !== 200 ||
          response.type === "opaque"
        ) {
          return response;
        }

        // Clone the response
        const responseToCache = response.clone();

        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseToCache);
        });

        return response;
      })
      .catch(() => {
        // If network fails, try cache
        return caches.match(event.request).then((response) => {
          if (response) {
            return response;
          }
          // For navigation requests, return a basic offline message
          if (event.request.mode === "navigate") {
            return new Response(
              "<!DOCTYPE html><html><body><h1>Offline</h1><p>You are currently offline. Please check your internet connection.</p></body></html>",
              { headers: { "Content-Type": "text/html" } },
            );
          }
          return new Response("Offline - content not available", {
            headers: { "Content-Type": "text/plain" },
          });
        });
      }),
  );
});
