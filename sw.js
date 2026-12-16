/*
 * GhostLink is shut down.
 *
 * Returning visitors may still have the old proxy service worker registered
 * from when the app was live. This replacement takes control, clears the
 * worker's caches and unregisters itself, so later visits go straight to the
 * network and load the shutdown notice.
 */
self.addEventListener("install", () => {
    self.skipWaiting();
});

self.addEventListener("activate", (event) => {
    event.waitUntil((async () => {
        try {
            if (self.registration.navigationPreload) {
                await self.registration.navigationPreload.disable();
            }
        } catch (error) { /* navigation preload not available */ }

        try {
            const keys = await caches.keys();
            await Promise.all(keys.map((key) => caches.delete(key)));
        } catch (error) { /* no cache storage */ }

        try { await self.clients.claim(); } catch (error) { /* no window clients */ }

        try { await self.registration.unregister(); } catch (error) { /* already removed */ }
    })());
});
