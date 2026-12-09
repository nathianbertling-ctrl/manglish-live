// Keeps the app shell and phrasebook available offline. Tries the network first so updates show up straight away,
// but falls back to the saved copy after a few seconds when the signal is weak (buses, hill stations).
// Also receives voice notes and text messages shared from other apps (e.g. WhatsApp → Share → Manglish Live).
const CACHE = 'manglish-live-v14';
const SHARE = 'ml-share';
const AUDIO = 'ml-audio'; // phrase audio saved by the app; kept across updates
const LIBS = 'ml-libs';   // the photo text reader, downloaded on first use; kept across updates
const FILES = ['./', './index.html', './phrases.js', './manifest.json', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== SHARE && k !== AUDIO && k !== LIBS).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function receiveShare(request) {
  try {
    const form = await request.formData();
    let file = form.getAll('audio').find(f => f && f.size);
    if (!file) for (const v of form.values()) if (v && typeof v === 'object' && v.size) { file = v; break; }
    if (file && /^image\//.test(file.type || '')) {
      // a photo: read the writing in it
      const c = await caches.open(SHARE);
      await c.put('shared-image', new Response(file, { headers: { 'content-type': file.type } }));
      return Response.redirect(new URL('./?share=image', self.registration.scope).href, 303);
    }
    if (file) {
      const c = await caches.open(SHARE);
      await c.put('shared-audio', new Response(file, {
        headers: { 'content-type': file.type || 'audio/ogg', 'x-name': encodeURIComponent(file.name || 'voice note') }
      }));
    } else {
      // a text message: read it in the Reply tab
      const text = ['text', 'title'].map(k => form.get(k)).find(v => typeof v === 'string' && v.trim());
      if (text) {
        const c = await caches.open(SHARE);
        await c.put('shared-text', new Response(text, { headers: { 'content-type': 'text/plain;charset=utf-8' } }));
        return Response.redirect(new URL('./?share=text', self.registration.scope).href, 303);
      }
    }
  } catch (err) { /* the app shows a "try again" message if nothing arrived */ }
  return Response.redirect(new URL('./?share=note', self.registration.scope).href, 303);
}

const fromCache = req => caches.match(req, { ignoreSearch: true })
  .then(r => r || (req.mode === 'navigate' ? caches.match('./index.html') : undefined));

function networkFirst(req) {
  return new Promise(resolve => {
    let done = false;
    const finish = r => { if (!done && r) { done = true; resolve(r); } };
    // slow network: answer from the saved copy, and let the download carry on to refresh it
    const slow = setTimeout(() => fromCache(req).then(finish), 3500);
    fetch(req)
      .then(res => {
        clearTimeout(slow);
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        finish(res);
      })
      .catch(() => {
        clearTimeout(slow);
        fromCache(req).then(r => { if (!done) { done = true; resolve(r || Response.error()); } });
      });
  });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method === 'POST' && url.origin === self.location.origin && url.pathname.endsWith('/share-target')) {
    e.respondWith(receiveShare(req));
    return;
  }
  // the photo reader's program and language files: keep them so photos can be read offline later
  if (req.method === 'GET' && /(^|\.)jsdelivr\.net$/.test(url.hostname) && /tesseract/.test(url.pathname)) {
    e.respondWith(caches.open(LIBS).then(c => c.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) c.put(req, res.clone());
      return res;
    }))));
    return;
  }
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  e.respondWith(networkFirst(req));
});
