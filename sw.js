const CACHE_NAME = "newhome-v2";
const APP_SHELL = [
  "./",
  "./index.html",
  "./index.js",
  "./manifest.webmanifest",
  "./css/style.css",
  "./assets/bang.jpg",
  "./assets/bgc.jpg",
  "./assets/cards.jpg",
  "./assets/lotto.jpg",
  "./assets/me.jpg",
  "./assets/punchball.jpg",
  "./assets/show.jpg",
  "./assets/space.jpg",
  "./assets/spantro.jpg",
  "./assets/sphero.jpg",
  "./assets/fonts/Barlow/Barlow-Regular.ttf",
  "./assets/pwa-icon-192.png",
  "./assets/pwa-icon-512.png",
  "./assets/project-covers/70show.jpg",
  "./assets/project-covers/bang.jpg",
  "./assets/project-covers/cardscube.jpg",
  "./assets/project-covers/cosmo.jpg",
  "./assets/project-covers/fullspeed.png",
  "./assets/project-covers/fullspeed2skid.jpg",
  "./assets/project-covers/glutzelek.png",
  "./assets/project-covers/inwazja.jpg",
  "./assets/project-covers/lottomat.jpg",
  "./assets/project-covers/mutacjedna.png",
  "./assets/project-covers/neuroevolution.jpg",
  "./assets/project-covers/punchball.jpg",
  "./assets/project-covers/qlearning.png",
  "./assets/project-covers/revolvepwa.jpg",
  "./assets/project-covers/spantro.jpg",
  "./assets/project-covers/spheroplace.jpg",
  "./assets/project-covers/woozle.jpg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const cacheNames = await caches.keys();
    await Promise.all(cacheNames
      .filter((name) => name.startsWith("newhome-") && name !== CACHE_NAME)
      .map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const requestUrl = new URL(request.url);
  if (request.method !== "GET" || requestUrl.origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cachedResponse = await cache.match(request, { ignoreSearch: true });
    if (cachedResponse) return cachedResponse;

    try {
      const response = await fetch(request);
      if (response.ok && response.type === "basic") {
        await cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      if (request.mode === "navigate") {
        const offlinePage = await cache.match(new URL("./", self.registration.scope).href);
        if (offlinePage) return offlinePage;
      }
      throw error;
    }
  })());
});
