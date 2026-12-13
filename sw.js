// Entfernt sich selbst, damit kein veralteter Cache die App blockiert.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.registration.unregister()); });
