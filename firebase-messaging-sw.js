importScripts('https://www.gstatic.com/firebasejs/11.6.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/11.6.1/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyAxmvQfR7qsndqSyxGgo0sWSwhrVdds6_A",
  authDomain: "box-ranking.firebaseapp.com",
  databaseURL: "https://box-ranking-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "box-ranking",
  storageBucket: "box-ranking.firebasestorage.app",
  messagingSenderId: "32820595260",
  appId: "1:32820595260:web:966da7c4172edeba651139"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || 'BOX RANKING • Nuevo tiempo';
  const options = {
    body: payload.notification?.body || 'Un atleta ha registrado una marca en el WOD.',
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'%3E%3Crect width='512' height='512' rx='112' fill='%23eab308'/%3E%3Ctext x='256' y='325' font-size='240' text-anchor='middle'%3E🏋️%3C/text%3E%3C/svg%3E",
    tag: 'box-wod-push',
    renotify: true,
    data: { url: 'https://javiglvz-cloud.github.io/box-ranking/' }
  };
  self.registration.showNotification(title, options);
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || 'https://javiglvz-cloud.github.io/box-ranking/';
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if (client.url.includes('box-ranking') && 'focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) return clients.openWindow(targetUrl);
    })
  );
});
