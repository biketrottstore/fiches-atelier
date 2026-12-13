// Service worker minimal : permet d'installer l'appli sur le téléphone.
// Il ne garde rien en cache : les fiches viennent toujours de Firebase, en direct.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
