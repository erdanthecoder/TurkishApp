/* Plays the recorded clips. Azerbaijani texts start with "az:". Turkish texts without a clip use the device's own Turkish voice, if it has one.
   A clip is a few kilobytes inside a large file, so only that piece is fetched, unless the whole file is already stored.
   There are two ways to play: "tag" (an audio element) and "web" (Web Audio). If one does not start, the other is tried.
   Events on window: "soundstate" {text, state: "load" | "play" | "end"} and "soundfail" (detail: why). */
(function () {
const packs = {}, clips = new Map(), player = new Audio(), KEY = "turkce30-sound";
let url = null, run = 0, finish = null, source = null, ctx = null, open = false;
let way = "tag"; try { way = localStorage.getItem(KEY) === "web" ? "web" : "tag"; } catch (e) { /* private mode */ }
const AC = window.AudioContext || window.webkitAudioContext;
const voice = () => (window.speechSynthesis ? speechSynthesis.getVoices() : []).find(v => /^tr/i.test(v.lang));
const tell = (text, state) => dispatchEvent(new CustomEvent("soundstate", {detail: {text, state}}));
const late = (p, ms, why) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(Object.assign(new Error(why), {name: why})), ms))]);

/* The iPhone only allows sound that starts directly from a tap. The first tap opens both ways with a moment of silence. */
const HUSH = (() => { const n = 800, v = new DataView(new ArrayBuffer(44 + n * 2)), w = (at, s) => [...s].forEach((c, i) => v.setUint8(at + i, c.charCodeAt(0))); w(0, "RIFF"); v.setUint32(4, 36 + n * 2, true); w(8, "WAVEfmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 16000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, "data"); v.setUint32(40, n * 2, true); return URL.createObjectURL(new Blob([v.buffer], {type: "audio/wav"})); })();
function unlock() {
  if (AC) { try { ctx ||= new AC(); if (ctx.state !== "running") ctx.resume().catch(() => {}); } catch (e) { ctx = null; } }
  if (open || !player.paused) return;
  player.src = HUSH;
  player.play().then(() => { open = true; }, e => { if (e.name !== "NotAllowedError") open = true; });
}
for (const x of ["touchend", "click", "keydown"]) addEventListener(x, unlock, true);

/* The bytes of one clip. */
const stored = async name => { try { for (const k of await caches.keys()) if (k.startsWith("turkce30-sound-")) { const r = await (await caches.open(k)).match(`audio/${name}.mp3`); if (r) return r.arrayBuffer(); } } catch (e) { /* no store */ } return null; };
const inPack = name => packs[name] ||= stored(name).then(b => { if (!b) delete packs[name]; return b; });
async function fetchClip([name, at, len]) {
  const whole = await inPack(name); if (whole) return whole.slice(at, at + len);
  let r; for (let i = 0; ; i++) try { r = await late(fetch(`audio/${name}.mp3`, {headers: {Range: `bytes=${at}-${at + len - 1}`}}), 12000, "slow"); if (!r.ok) throw new Error(r.status); break; } catch (e) { if (i) throw e; }
  const b = await r.arrayBuffer(); if (r.status === 206 && b.byteLength === len) return b;
  if (b.byteLength < at + len) throw new Error("short"); // a server without ranges sends everything
  packs[name] = Promise.resolve(b); return b.slice(at, at + len);
}
function clip(text) { let p = clips.get(text); if (!p) { p = fetchClip(AUDIO[text]); clips.set(text, p); p.catch(() => clips.delete(text)); } return p; }

function stop() { run++; const f = finish; finish = null; player.pause(); if (source) { try { source.stop(); } catch (e) { /* not started */ } source = null; } if (window.speechSynthesis) speechSynthesis.cancel(); if (f) f(false); }
/* Both ways: start, make sure that it really moves, then resolve to a promise for the end. */
async function byTag(src, rate, me, seek) {
  player.onended = player.onerror = player.onpause = player.ontimeupdate = null; player.src = src;
  if (seek) { await new Promise(r => { player.onloadedmetadata = player.onerror = r; player.load(); }); player.currentTime = seek[0]; }
  player.preservesPitch = player.webkitPreservesPitch = true; player.playbackRate = player.defaultPlaybackRate = rate;
  const from = player.currentTime; await late(player.play(), 3000, "stuck"); if (me !== run) return null;
  for (let i = 0; i < 12 && player.currentTime <= from && !player.ended && me === run; i++) await new Promise(r => setTimeout(r, 100));
  if (me === run && player.currentTime <= from && !player.ended) { player.pause(); throw Object.assign(new Error("stuck"), {name: "stuck"}); }
  return new Promise(r => { if (player.ended) return r(true); finish = r; const end = () => { if (me === run) { finish = null; r(true); } };
    player.onended = player.onerror = end; player.onpause = end; if (seek) player.ontimeupdate = () => { if (player.currentTime >= seek[1]) player.pause(); }; });
}
async function byWeb(bytes, rate, me) {
  if (!ctx) throw Object.assign(new Error("no web audio"), {name: "NotAllowedError"});
  try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) { /* only newer iPhones have it: heard in silent mode too */ }
  if (ctx.state !== "running") await late(ctx.resume(), 1500, "NotAllowedError");
  const b = await new Promise((ok, no) => { const p = ctx.decodeAudioData(bytes.slice(0), ok, no); if (p) p.catch(no); }); if (me !== run) return null;
  const s = source = ctx.createBufferSource(), t0 = ctx.currentTime; s.buffer = b; s.playbackRate.value = rate; s.connect(ctx.destination); s.start();
  for (let i = 0; i < 15 && me === run && ctx.currentTime <= t0; i++) await new Promise(r => setTimeout(r, 100));
  if (me === run && ctx.currentTime <= t0) throw Object.assign(new Error("stuck"), {name: "stuck"});
  return new Promise(r => { if (me !== run) return r(false); finish = r; const end = () => { if (me === run && finish) { finish = null; r(true); } }; s.onended = end; setTimeout(end, 1000 * b.duration / rate + 400); });
}
async function say(text, slow) {
  stop(); const me = run, rate = slow ? 0.7 : 1, at = AUDIO[text];
  if (!at) {
    const v = voice(); if (!v || text.startsWith("az:")) return false;
    const u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = rate * 0.9; speechSynthesis.speak(u); tell(text, "play");
    return new Promise(r => { u.onend = u.onerror = () => { tell(text, "end"); r(true); }; });
  }
  const over = v => { tell(text, "end"); return v; }; tell(text, "load");
  let bytes = null, why = "";
  if (location.protocol !== "file:") try { bytes = await clip(text); } catch (e) { why = "not loaded"; }
  if (me !== run) return over(false);
  if (why) { over(); dispatchEvent(new CustomEvent("soundfail", {detail: why})); return false; }
  for (const w of bytes ? (way === "web" ? ["web", "tag"] : ["tag", "web"]) : ["disk"]) {
    try {
      let done;
      if (w === "web") done = byWeb(bytes, rate, me);
      else if (w === "disk") done = byTag(`audio/${at[0]}.mp3`, rate, me, [at[1] / 4000, (at[1] + at[2]) / 4000 - 0.03]); // opened from disk: 32 kbit/s = 4000 bytes a second
      else { if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(new Blob([bytes], {type: "audio/mpeg"})); done = byTag(url, rate, me); }
      tell(text, "play"); return over(!!await done);
    } catch (e) { if (me !== run) return over(false); why = e.name; }
  }
  over(); dispatchEvent(new CustomEvent("soundfail", {detail: why})); return false;
}
if (window.speechSynthesis) speechSynthesis.getVoices();
window.Sound = {say, stop, can: t => !!AUDIO[t] || (!t.startsWith("az:") && !!voice()),
  /* Fetches clips ahead, so that they start at once. */
  ready: texts => { if (location.protocol !== "file:") for (const x of texts) if (AUDIO[x]) clip(x).catch(() => {}); },
  way: () => way, other: () => { way = way === "tag" ? "web" : "tag"; try { localStorage.setItem(KEY, way); } catch (e) { /* private mode */ } return way; }};
})();
