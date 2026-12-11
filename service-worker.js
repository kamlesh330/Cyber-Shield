const CACHE_NAME = "cyber-shield-v1";

const FILES = [
  "./",
  "./index.html",
  "./password.html",
  "./phishing.html",
  "./fraud.html",
  "./quiz.html",
  "./manifest.json",
"./icon-192.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(FILES))
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});