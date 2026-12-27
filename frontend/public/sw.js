// Lightweight Deepay Service Worker for PWA installability & future Web Push notifications.
// Intentionally does NOT cache private API responses.

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Network-first pass-through so user data is always fresh and private.
  if (event.request.method !== 'GET') return;
  event.respondWith(fetch(event.request));
});

// Ready for Web Push notifications when backend push keys (VAPID) are enabled.
self.addEventListener('push', (event) => {
  let payload = {
    title: 'Deepay Birthday Reminder',
    body: 'Someone special has a birthday today! Tap to celebrate.',
    url: '/dashboard',
  };

  if (event.data) {
    try {
      payload = { ...payload, ...event.data.json() };
    } catch {
      payload.body = event.data.text();
    }
  }

  event.waitUntil(
    self.registration.showNotification(payload.title, {
      body: payload.body,
      icon: '/logo2.png',
      badge: '/logo2.png',
      data: { url: payload.url || '/dashboard' },
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || '/dashboard';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if (client.url.includes(targetUrl) && 'focus' in client) {
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
      return undefined;
    })
  );
});
