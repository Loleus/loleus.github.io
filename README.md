# Loleus
start_page
https://loleus.github.io/

## PWA

The site is installable and caches its local app shell and assets for offline use.
Third-party media embeds still require an internet connection. Service-worker updates
are downloaded in the background and take effect after the current page is closed.
When changing the precached files, increment `CACHE_NAME` in `sw.js` so the new
version is installed as a separate cache and activated on the next visit.
