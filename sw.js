// Service worker : installation sur le téléphone + notifications push.
// Il ne garde rien en cache : les fiches viennent toujours de Firebase, en direct.
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");
firebase.initializeApp({
  apiKey: "AIzaSyDOieMul7rE31bjbZTeG4WyvCBFW3-wGNw",
  authDomain: "biketrottstore2212.firebaseapp.com",
  projectId: "biketrottstore2212",
  storageBucket: "biketrottstore2212.firebasestorage.app",
  messagingSenderId: "518863129572",
  appId: "1:518863129572:web:6083c370106486717355f1"
});
firebase.messaging(); // affiche tout seul les notifications reçues quand l'appli est fermée
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = new URL("./", self.registration.scope).href;
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then((l) => {
    for (const c of l) if (c.url.startsWith(url) && "focus" in c) return c.focus();
    return clients.openWindow(url);
  }));
});
