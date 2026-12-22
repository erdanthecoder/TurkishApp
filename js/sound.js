/* Plays the recorded clips. Azerbaijani texts start with "az:". Turkish texts without a clip use the device's own Turkish voice, if it has one. */
(function () {
const packs = {}, player = new Audio();
let url = null, stopAt = null, run = 0;
const pack = name => packs[name] ||= fetch(`audio/${name}.mp3`).then(r => { if (!r.ok) throw r.status; return r.arrayBuffer(); }).catch(() => null);
const voice = () => (window.speechSynthesis ? speechSynthesis.getVoices() : []).find(v => /^tr/i.test(v.lang));
player.addEventListener("timeupdate", () => { if (stopAt !== null && player.currentTime >= stopAt) player.pause(); });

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
    player.currentTime = at / 4000; stopAt = (at + len) / 4000 - 0.03;
  }
  player.preservesPitch = true; player.playbackRate = rate;
  const done = new Promise(r => { player.onended = player.onpause = player.onerror = () => r(me === run); });
  try { await player.play(); } catch (e) { return false; }
  return done;
}
if (window.speechSynthesis) speechSynthesis.getVoices();
window.Sound = {say, stop, load: pack, can: t => !!AUDIO[t] || (!t.startsWith("az:") && !!voice())};
})();
