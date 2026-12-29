// Service worker for "Us": keeps the app working offline AND up to date.
//
//   App page (./ and index.html)  network-first, cached copy if offline or slow
//   Other files from this site    cached copy now, refreshed in the background
//   Google Fonts                  cached, so the app looks right offline
//   Everything else (API, POSTs)  not touched; the browser handles it as usual
//
// Deploys that only change index.html need no edit here. Bump CACHE_NAME if the
// caching rules change. All paths must stay relative (the site is in a sub-folder).

const CACHE_PREFIX = 'us-';
const CACHE_NAME = CACHE_PREFIX + 'v2';
const NETWORK_TIMEOUT_MS = 3000;

const APP_PAGE = new URL('./index.html', self.location).href;
const APP_ROOT = new URL('./', self.location).href;
const OPTIONAL_ASSETS = ['./manifest.json', './icon.svg', './icon-192.png', './icon-512.png'];
// Must match the stylesheet link in index.html.
const FONT_CSS = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Jost:wght@200;300;400;500&display=swap';

// Fetch a URL and cache it if successful. Rejects only if the network fails.
// 'no-cache' makes the browser check with the server instead of trusting its own
// HTTP cache (GitHub Pages would otherwise allow a 10-minute-old copy).
// `event` keeps the worker alive until the copy is saved.
function fetchAndCache(event, url, options = { cache: 'no-cache' }) {
  const network = fetch(url, options);
  event.waitUntil(network.then(response => {
    if (!response.ok || response.redirected) return;
    const copy = response.clone();
    return caches.open(CACHE_NAME).then(cache => cache.put(url, copy));
  }).catch(() => {}));
  return network;
}

function fromCache(url) {
  return caches.open(CACHE_NAME).then(cache => cache.match(url, { ignoreVary: true }));
}

function offlineResponse() {
  return new Response(
    '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width">' +
    '<body style="background:#090606;color:#eee;font-family:sans-serif;text-align:center;padding:4em 1em">' +
    'You are offline. Connect to the internet and reopen Us.',
    { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
  );
}

// The app itself: newest version from the server, so deploys show up right away.
// Falls back to the saved copy if the network fails, errors or takes too long
// (a slow download still finishes and is saved for next time).
async function appPage(event) {
  const network = fetchAndCache(event, APP_PAGE)
    // A browser refuses a redirected response for a page load, so rewrap it.
    .then(r => r.redirected ? new Response(r.body, r) : r);
  const good = network.then(r => r.ok ? r : Promise.reject(r));
  const timeout = new Promise((_, reject) => setTimeout(reject, NETWORK_TIMEOUT_MS));
  try {
    return await Promise.race([good, timeout]);
  } catch {
    // Nothing saved yet: wait for the network, however long it takes.
    return (await fromCache(APP_PAGE)) || network.catch(offlineResponse);
  }
}

// Saved copy immediately, refresh it in the background for next time.
async function staleWhileRevalidate(event, url, options) {
  const network = fetchAndCache(event, url, options);
  network.catch(() => {}); // offline is fine when we have a saved copy
  return (await fromCache(url)) || network.catch(() => Response.error());
}

// Font files never change at a given URL, so the saved copy is always good.
async function cacheFirst(event, url, options) {
  return (await fromCache(url)) ||
    fetchAndCache(event, url, options).catch(() => Response.error());
}

// Fonts are requested with CORS (Google allows it) so we can see the status and
// never save an error page. A plain stylesheet request would hide it ("opaque").
const FONT_OPTIONS = { mode: 'cors', credentials: 'omit' };

// Save the fonts at install so they work offline after the very first visit.
// Only the "latin" files (English); other alphabets are saved if ever used.
async function precacheFonts(cache) {
  const response = await fetch(FONT_CSS, FONT_OPTIONS);
  if (!response.ok) return;
  await cache.put(FONT_CSS, response.clone());
  const blocks = (await response.text()).split('/* ').filter(b => b.startsWith('latin */'));
  const files = blocks.flatMap(b => b.match(/https:\/\/fonts\.gstatic\.com\/[^)]+/g) || []);
  await cache.addAll([...new Set(files)]);
}

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(async cache => {
    // 'reload' skips the browser's HTTP cache.
    const add = url => cache.add(new Request(url, { cache: 'reload' }));
    await add(APP_PAGE); // required: without it there is no offline app
    // Optional: one failure (e.g. fonts unreachable) must not stop the install.
    await Promise.allSettled([...OPTIONAL_ASSETS.map(add), precacheFonts(cache)]);
    await self.skipWaiting();
  }));
});

self.addEventListener('activate', event => {
  // Delete this app's old caches only; other sites on github.io share the storage.
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys
        .filter(k => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME)
        .map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin === self.location.origin) {
    const page = url.origin + url.pathname; // ignore ?query
    event.respondWith(page === APP_ROOT || page === APP_PAGE
      ? appPage(event)
      : staleWhileRevalidate(event, request.url));
  } else if (url.hostname === 'fonts.googleapis.com') {
    event.respondWith(staleWhileRevalidate(event, request.url, FONT_OPTIONS));
  } else if (url.hostname === 'fonts.gstatic.com') {
    event.respondWith(cacheFirst(event, request.url, FONT_OPTIONS));
  }
  // Anything else (including api.anthropic.com) goes straight to the network.
});
