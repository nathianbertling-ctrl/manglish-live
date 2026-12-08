// Keeps the app shell available offline. Always tries the network first so updates show up straight away.
// Also receives voice notes shared from other apps (e.g. WhatsApp → Share → Manglish Live).
const CACHE = 'manglish-live-v11';
const SHARE = 'ml-share';
const FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== SHARE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function receiveShare(request) {
  try {
    const form = await request.formData();
    let file = form.getAll('audio').find(f => f && f.size);
    if (!file) for (const v of form.values()) if (v && typeof v === 'object' && v.size) { file = v; break; }
    if (file) {
      const c = await caches.open(SHARE);
      await c.put('shared-audio', new Response(file, {
        headers: { 'content-type': file.type || 'audio/ogg', 'x-name': encodeURIComponent(file.name || 'voice note') }
      }));
    }
  } catch (err) { /* the app shows a "try again" message if nothing arrived */ }
  return Response.redirect(new URL('./?share=note', self.registration.scope).href, 303);
}

self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method === 'POST' && url.origin === self.location.origin && url.pathname.endsWith('/share-target')) {
    e.respondWith(receiveShare(req));
    return;
  }
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  e.respondWith(
    fetch(req)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
        return res;
      })
      .catch(() => caches.match(req).then(r => r || caches.match('./index.html')))
  );
});
