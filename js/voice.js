/* Turns what the learner says into Turkish text. On claude.ai the page may use Claude's dictation, elsewhere (or when that
   does not work here) the browser's own speech recognition. Nothing is recorded or stored by this app.
   Voice.on() tells if a microphone can be used. Voice.listen(partial) must be called straight from a tap and resolves to a
   list of possible texts, best first, empty if nothing was heard. It rejects with "again" (tap once more, another way will be
   tried), "off" (no microphone here) or "busy". Voice.record(started) records until Voice.stop(), at most 10 seconds. */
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
    dict.start({language: "tr"}).catch(e => { if (!heard) fail(e && e.code); });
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
    r.lang = "tr-TR"; r.interimResults = true; r.maxAlternatives = 5; r.continuous = false;
    r.onresult = e => { const all = [...e.results], x = all[all.length - 1], before = all.slice(0, -1).map(y => y[0].transcript).join(" "); const now = [...x].map(a => `${before} ${a.transcript}`.trim()).filter(Boolean); if (!now.length) return; best = now; partial(best[0]); wait(x.isFinal ? 700 : 1800, halt); };
    r.onerror = e => { error = e.error; wait(300, finish); };
    r.onend = finish;
    end = halt; wait(9000, halt);
    try { r.start(); } catch (e) { error = "service-not-allowed"; finish(); }
  });
}
/* Recording, for browsers that cannot recognise speech. Resolves to an address of the sound, which stays in this page's memory. */
let noMic = !(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
api.canRecord = () => !noMic;
api.retry = () => { noRec = !Rec; silent = broken = 0; };
api.record = started => {
  let quit = false; end = () => { quit = true; };
  return navigator.mediaDevices.getUserMedia({audio: true}).then(stream => new Promise((ok, no) => {
    const off = () => stream.getTracks().forEach(x => x.stop());
    if (quit) { off(); end = null; return ok(null); }
    const rec = live = new MediaRecorder(stream), parts = []; let timer = 0;
    rec.ondataavailable = e => { if (e.data.size) parts.push(e.data); };
    rec.onstop = () => { clearTimeout(timer); off(); end = null; live = null; ok(parts.length ? URL.createObjectURL(new Blob(parts, {type: rec.mimeType || parts[0].type})) : null); };
    rec.onerror = () => { off(); end = null; no("busy"); };
    end = () => { if (rec.state !== "inactive") rec.stop(); };
    timer = setTimeout(() => end && end(), 10000);
    rec.start(); started();
  }), e => { end = null; if (e && e.name !== "AbortError") noMic = true; throw "off"; });
};
window.Voice = api;
})();
