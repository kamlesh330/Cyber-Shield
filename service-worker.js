const CACHE_NAME = "cyber-shield-v1";

const FILES = [
  "./",
  "./Index.html",
  "./Password.html",
  "./Phishing.html",
  "./Fraud.html",
  "./Quiz.html",
  "./manifest.json"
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