/* Offline support. The app itself is stored as one complete set and always opened from there, so it starts at once and files
   of two versions never mix. A changed VERSION loads a new set in the background; the page then switches over (see js/app.js).
   The website workflow writes the commit into VERSION and the checksum of the sound files into SOUND.
   Nothing slow may happen while activating: the browser holds back every page load until that is finished. */
const VERSION = "turkce30-v13", SOUND = "turkce30-sound-1", EAR = "turkce30-ear1";
const CORE = ["./", "index.html", "css/style.css", "js/verbs.js", "js/learn.js", "js/sound.js", "js/voice.js", "js/ear.js", "js/app.js", "audio/index.js", "manifest.webmanifest",
  "voice/tokens.js", "voice/ort.wasm.min.js", "voice/ort-wasm-simd-threaded.mjs", "icons/icon-192.png", "fonts/onest-latin.woff2", "fonts/onest-latin-ext.woff2", "fonts/onest-cyrillic.woff2",
  ...["week1", "week2", "week3", "week4", "week5", "extra", "practice"].map(f => `data/${f}.js`)];
/* The Azerbaijani app in az/ is a separate app with its own worker. */
const OTHER = new URL("az/", self.location.href).pathname;
const AUDIO = [...Array(30)].map((_, i) => `audio/d${String(i + 1).padStart(2, "0")}.mp3`).concat("audio/phrases.mp3", "audio/az.mp3");
self.addEventListener("install", e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE.map(u => new Request(u, {cache: "reload"})))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("turkce30-") && ![VERSION, SOUND, EAR].includes(k)) await caches.delete(k);
  await self.clients.claim();
})()));
/* The page asks for one sound file at a time, when no lesson is running. */
self.addEventListener("message", e => { if (AUDIO.includes(e.data)) e.waitUntil(caches.open(SOUND).then(async c => { if (!await c.match(e.data)) await c.add(e.data); }).catch(() => {}).then(() => e.ports[0] && e.ports[0].postMessage(1))); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || (u.pathname + "/").startsWith(OTHER) || e.request.headers.has("range") || /\.(onnx|wasm)$/.test(u.pathname)) return; // js/ear.js keeps the model itself
  const sound = u.pathname.endsWith(".mp3");
  e.respondWith(caches.open(sound ? SOUND : VERSION).then(async c => {
    const old = await c.match(e.request.mode === "navigate" ? "./" : e.request, {ignoreSearch: true}).catch(() => null);
    if (old) return old;
    const r = await fetch(e.request);
    if (sound && r.status === 200) c.put(e.request, r.clone()).catch(() => {});
    return r;
  }));
});
