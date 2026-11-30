const CACHE_NAME = "pwa-cache-v1";
const urlsToCache = ["/", "/offline"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(urlsToCache);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.mode === "navigate" && event.request.method === "GET") {
    event.respondWith(fetch(event.request).catch(() => caches.match("/offline")));
  }
});

function notificationUrl(value) {
  try {
    const url = new URL(value || "/", self.location.origin);
    if (url.origin === self.location.origin) return url.href;
  } catch {
    // Invalid links fall back to the home page.
  }
  return self.location.origin + "/";
}

self.addEventListener("push", (event) => {
  let data;
  try {
    data = event.data?.json();
  } catch {
    return;
  }
  if (!data || typeof data.title !== "string") return;
  event.waitUntil(Promise.all([
    self.registration.showNotification(data.title, {
      body: typeof data.message === "string" ? data.message : "",
      data: { url: notificationUrl(data.url) },
    }),
    self.clients.matchAll({ type: "window" }).then(clients => {
      for (const client of clients) client.postMessage({ type: "MILIFY_NOTIFICATION_RECEIVED" });
    }),
  ]));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = notificationUrl(event.notification.data?.url);
  event.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(async clients => {
    const existing = clients.find(client => client.url === url);
    return existing ? existing.focus() : self.clients.openWindow(url);
  }));
});
