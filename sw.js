/* Offline support: the app and all audio are stored on first visit, then kept up to date. */
const CACHE = "turkce30-v10";
// The speech model is large and never changes, so it is kept across updates. It is only stored once it has been used.
const EAR = "turkce30-ear1";
const CORE = ["./", "index.html", "css/style.css", "js/verbs.js", "js/learn.js", "js/sound.js", "js/voice.js", "js/ear.js", "js/app.js", "audio/index.js", "manifest.webmanifest",
  "icons/icon-192.png", "fonts/onest-latin.woff2", "fonts/onest-latin-ext.woff2", "fonts/onest-cyrillic.woff2",
  ...["week1", "week2", "week3", "week4", "week5", "extra", "practice"].map(f => `data/${f}.js`)];
const AUDIO = [...Array(30)].map((_, i) => `audio/d${String(i + 1).padStart(2, "0")}.mp3`).concat("audio/phrases.mp3", "audio/az.mp3");
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("turkce30-") && k !== CACHE && k !== EAR) await caches.delete(k);
  await self.clients.claim();
  const c = await caches.open(CACHE);
  await Promise.allSettled(AUDIO.map(a => c.add(a)));
})()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  if (/\/voice\/.+\.(onnx|wasm)$/.test(e.request.url)) { e.respondWith(caches.open(EAR).then(async c => { const old = await c.match(e.request); if (old) return old; const r = await fetch(e.request); if (r.status === 200) c.put(e.request, r.clone()).catch(() => {}); return r; })); return; }
  // Audio comes from the store. Everything else is fetched fresh, so an update shows at once; offline or slow, the stored copy is used.
  e.respondWith(caches.open(CACHE).then(async c => {
    const old = await c.match(e.request, {ignoreSearch: true}), sound = e.request.url.endsWith(".mp3");
    if (old && sound) return old;
    const fresh = fetch(e.request, sound ? {} : {cache: "no-cache"}).then(r => { if (r.status === 200) c.put(e.request, r.clone()).catch(() => {}); return r; });
    if (!old) return fresh;
    fresh.catch(() => {});
    return Promise.race([fresh.catch(() => old), new Promise(ok => setTimeout(ok, 2500, old))]);
  }));
});
