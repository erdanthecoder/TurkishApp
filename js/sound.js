/* Plays the recorded clips. Azerbaijani texts start with "az:". Turkish texts without a clip use the device's own Turkish voice, if it has one. */
(function () {
const packs = {}, player = new Audio();
let url = null, stopAt = null, run = 0;
const pack = name => packs[name] ||= fetch(`audio/${name}.mp3`).then(r => { if (!r.ok) throw r.status; return r.arrayBuffer(); }).catch(() => { delete packs[name]; return null; });
const voice = () => (window.speechSynthesis ? speechSynthesis.getVoices() : []).find(v => /^tr/i.test(v.lang));
player.addEventListener("timeupdate", () => { if (stopAt !== null && player.currentTime >= stopAt) player.pause(); });

/* The iPhone only plays sound that starts directly from a tap, but a voice file may still have to load. So the very first tap
   starts a moment of silence on the same player; after that it may play at any time. */
const HUSH = "data:audio/wav;base64,UklGRjQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YRAAAAAAAAAAAAAAAAAAAAAAAAAA";
const TAPS = ["touchend", "click", "keydown"];
let open = false;
function unlock() {
  if (open || !player.paused) return;
  player.src = HUSH; stopAt = null;
  player.play().then(() => { open = true; TAPS.forEach(x => removeEventListener(x, unlock, true)); }, e => { if (e.name === "AbortError") open = true; });
}
TAPS.forEach(x => addEventListener(x, unlock, true));
/* "playback" lets the voices be heard even when the iPhone is switched to silent. */
try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) { /* only newer iPhones have it */ }
const failed = why => { dispatchEvent(new CustomEvent("soundfail", {detail: why})); return false; };

function stop() { run++; player.pause(); if (window.speechSynthesis) speechSynthesis.cancel(); }
async function say(text, slow) {
  stop();
  const me = run, clip = AUDIO[text], rate = slow ? 0.7 : 1;
  if (!clip) {
    const v = voice(); if (!v || text.startsWith("az:")) return false;
    const u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = rate * 0.9;
    speechSynthesis.speak(u);
    return new Promise(r => { u.onend = u.onerror = () => r(true); });
  }
  const [name, at, len] = clip, buf = await pack(name);
  if (me !== run) return false;
  if (url) URL.revokeObjectURL(url);
  url = null; stopAt = null;
  if (buf) { url = URL.createObjectURL(new Blob([buf.slice(at, at + len)], {type: "audio/mpeg"})); player.src = url; }
  else { // opened straight from disk: no fetch, so seek. 32 kbit/s = 4000 bytes a second
    player.src = `audio/${name}.mp3`;
    await new Promise(r => { player.onloadedmetadata = player.onerror = r; player.load(); });
    if (me !== run) return false;
    if (player.error) return failed("not loaded");
    player.currentTime = at / 4000; stopAt = (at + len) / 4000 - 0.03;
  }
  player.preservesPitch = true; player.playbackRate = rate;
  const done = new Promise(r => { player.onended = player.onpause = player.onerror = () => r(me === run); });
  try { await player.play(); } catch (e) { return me === run && e.name !== "AbortError" ? failed(e.name) : false; }
  return done;
}
if (window.speechSynthesis) speechSynthesis.getVoices();
window.Sound = {say, stop, load: pack, can: t => !!AUDIO[t] || (!t.startsWith("az:") && !!voice())};
})();
