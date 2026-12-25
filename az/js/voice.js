/* Turns what the learner says into Azerbaijani text. On claude.ai the page may use Claude's dictation, elsewhere (or when that
   does not work here) the browser's own speech recognition. Nothing is recorded or stored by this app.
   Voice.on() tells if a microphone can be used. Voice.listen(partial) must be called straight from a tap and resolves to a
   list of possible texts, best first, empty if nothing was heard. It rejects with "again" (tap once more, another way will be
   tried), "off" (no microphone here) or "busy". Voice.record and Voice.judge are
   the way without recognition in the browser, always used on the iPhone. */
(function () {
const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
let dict = null, noDict = false, noRec = !Rec, end = null;
const api = {change: () => {}, on: () => !!(dict && !noDict) || !noRec, stop: () => { if (end) end(); }, listen: partial => dict && !noDict ? byClaude(partial) : noRec ? Promise.reject("off") : byBrowser(partial)};
if (window.claude && window.claude.use) window.claude.use("dictation").then(d => { dict = d; api.change(); }, () => {});
const lost = () => api.on() ? "again" : "off";

function byClaude(partial) {
  let text = "", guess = "", timer = 0, off = [];
  const finish = () => { clearTimeout(timer); dict.stop().catch(() => {}); };
  const wait = ms => { clearTimeout(timer); timer = setTimeout(finish, ms); };
  return new Promise((ok, no) => {
    const close = () => { clearTimeout(timer); off.forEach(f => f()); end = null; };
    const fail = code => { close(); if (["unavailable", "not_granted", "invalid_argument"].includes(code)) { noDict = true; no(lost()); } else if (code === "stopped") ok([]); else no("busy"); };
    let heard = false;
    off = [dict.onPartial(e => { guess = e.text; if (guess) wait(1800); partial(text + guess); }),
      dict.onFinal(e => { text += e.text; guess = ""; partial(text); wait(1100); }),
      dict.onState(e => { if (e.state === "listening") { heard = true; wait(8000); } if (e.state === "idle" && heard) { const t = (text || guess).trim(); if (!t && ["unavailable", "not_granted", "upstream_error", "rate_limited"].includes(e.reason)) fail(e.reason); else { close(); ok(t ? [t] : []); } } })];
    end = finish;
    dict.start({language: "az"}).catch(e => { if (!heard) fail(e && e.code); });
  });
}
/* Safari on the iPhone may never report that it has finished, or stay silent for ever. So the app itself ends the listening:
   after a pause in speaking, or when nothing comes at all. */
let live = null, silent = 0, broken = 0;
function byBrowser(partial) {
  return new Promise((ok, no) => {
    const r = live = new Rec(); let best = [], error = "", over = false, timer = 0;
    const finish = () => {
      if (over) return; over = true; clearTimeout(timer); end = null; live = null;
      try { r.abort(); } catch (e) { /* already ended */ }
      if (best.length) { silent = broken = 0; return ok(best); }
      if (["not-allowed", "service-not-allowed", "audio-capture", "language-not-supported"].includes(error) || (error === "network" && ++broken > 1) || (error !== "network" && ++silent > 1)) { noRec = true; return no("off"); }
      if (error === "network") no("busy"); else ok([]);
    };
    const wait = (ms, f) => { clearTimeout(timer); timer = setTimeout(f, ms); };
    const halt = () => { if (over) return; try { r.stop(); } catch (e) { /* not started */ } wait(1500, finish); };
    r.lang = "az-AZ"; r.interimResults = true; r.maxAlternatives = 5; r.continuous = false;
    r.onresult = e => { const all = [...e.results], x = all[all.length - 1], before = all.slice(0, -1).map(y => y[0].transcript).join(" "); const now = [...x].map(a => `${before} ${a.transcript}`.trim()).filter(Boolean); if (!now.length) return; best = now; partial(best[0]); wait(x.isFinal ? 700 : 1800, halt); };
    r.onerror = e => { error = e.error; wait(300, finish); };
    r.onend = finish;
    end = halt; wait(9000, halt);
    try { r.start(); } catch (e) { error = "service-not-allowed"; finish(); }
  });
}
/* The app's own ear, where the browser cannot recognise speech: it records, stops by itself after a pause, and js/ear.js judges. */
const AC = window.AudioContext || window.webkitAudioContext;
let noMic = !(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && AC);
api.canRecord = () => !noMic;
const session = type => { try { if (navigator.audioSession) navigator.audioSession.type = type; } catch (e) { /* only newer iPhones have it */ } };
/* Resolves to {url, pcm, peak, rate, spoke}. Must be called straight from a tap. level(0..1) is called while listening.
   Rejects with an Error whose name says why. */
api.record = level => {
  session("play-and-record");
  const ctx = new AC(); if (ctx.state !== "running") ctx.resume().catch(() => {});
  let stream = null, quit = false; end = () => { quit = true; };
  const off = () => { end = null; if (stream) stream.getTracks().forEach(x => x.stop()); ctx.close().catch(() => {}); session("auto"); };
  return navigator.mediaDevices.getUserMedia({audio: {echoCancellation: true, noiseSuppression: true, autoGainControl: true}}).then(x => new Promise((ok, no) => {
    stream = x; if (ctx.state !== "running") ctx.resume().catch(() => {});
    const src = ctx.createMediaStreamSource(stream), node = ctx.createScriptProcessor(4096, 1, 1), parts = []; let time = 0, last = 0, peak = 0, noise = 1, spoke = false;
    const dead = setTimeout(() => { if (!parts.length) { node.onaudioprocess = null; off(); no(Object.assign(new Error("no sound data"), {name: "NoData"})); } }, 3500);
    const finish = () => { clearTimeout(dead); node.onaudioprocess = null; src.disconnect(); node.disconnect(); const rate = ctx.sampleRate; off(); const pcm = thin(parts, rate); ok({url: URL.createObjectURL(wav(pcm)), pcm, peak, rate, spoke}); };
    node.onaudioprocess = e => {
      const d = e.inputBuffer.getChannelData(0); let sum = 0; for (const v of d) { sum += v * v; if (Math.abs(v) > peak) peak = Math.abs(v); }
      const loud = Math.sqrt(sum / d.length); parts.push(new Float32Array(d)); time += d.length / ctx.sampleRate; noise = Math.min(noise, Math.max(loud, .001)); level(Math.min(1, loud * 8));
      if (loud > Math.max(.008, noise * 3)) { spoke = true; last = time; }
      if (quit || time > 10 || (spoke && time - last > 1.2) || (!spoke && time > 6)) finish();
    };
    src.connect(node); node.connect(ctx.destination);
    end = () => { quit = true; };
  })).catch(e => { off(); if (["NotAllowedError", "NotFoundError", "SecurityError"].includes(e && e.name)) noMic = true; throw e; });
};
/* To 16 kHz: every new sample is the average of the old ones it covers. */
function thin(parts, rate) {
  const all = new Float32Array(parts.reduce((n, p) => n + p.length, 0)); let n = 0; for (const p of parts) { all.set(p, n); n += p.length; }
  const step = rate / 16000, out = new Float32Array(Math.floor(all.length / step));
  for (let i = 0; i < out.length; i++) { const a = Math.floor(i * step), b = Math.max(a + 1, Math.floor((i + 1) * step)); let v = 0; for (let j = a; j < b; j++) v += all[j]; out[i] = v / (b - a); }
  return out;
}
function wav(pcm) {
  const v = new DataView(new ArrayBuffer(44 + pcm.length * 2)), text = (at, s) => [...s].forEach((c, i) => v.setUint8(at + i, c.charCodeAt(0))); let max = .05; for (const x of pcm) max = Math.max(max, Math.abs(x));
  text(0, "RIFF"); v.setUint32(4, 36 + pcm.length * 2, true); text(8, "WAVEfmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 16000, true); v.setUint32(28, 32000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); text(36, "data"); v.setUint32(40, pcm.length * 2, true);
  pcm.forEach((x, i) => v.setInt16(44 + i * 2, x / max * 29000, true));
  return new Blob([v.buffer], {type: "audio/wav"});
}
let ear = null, count = 0; const open = {};
function worker() {
  if (ear) return ear;
  ear = new Worker("js/ear.js");
  ear.onmessage = ({data: d}) => { if ("loading" in d) { for (const k in open) open[k].loading(d.loading); return; } const o = open[d.id]; delete open[d.id]; if (o) d.error ? o.no(new Error(d.error)) : o.ok(d); };
  ear.onerror = e => { const all = Object.values(open); for (const k in open) delete open[k]; ear.terminate(); ear = null; all.forEach(o => o.no(new Error(e.message || "worker"))); };
  return ear;
}
api.warm = () => { try { worker().postMessage({warm: 1}); } catch (e) { /* the recording is then compared by ear */ } };
/* Judges a recording: {ok, words}. loading(0..1) reports the download of the model the first time. */
api.judge = (pcm, text, loading) => new Promise((ok, no) => {
  const id = ++count; let timer = setTimeout(late, 60000);
  function late() { if (open[id]) { delete open[id]; no(new Error("too slow")); } }
  open[id] = {ok: x => { clearTimeout(timer); ok(x); }, no: e => { clearTimeout(timer); no(e); }, loading: p => { clearTimeout(timer); timer = setTimeout(late, 60000); loading(p); }};
  try { worker().postMessage({id, pcm, text}); } catch (e) { open[id].no(e); delete open[id]; }
});
window.Voice = api;
})();
