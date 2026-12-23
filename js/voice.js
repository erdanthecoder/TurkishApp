/* Turns what the learner says into Turkish text. On claude.ai the page may use Claude's dictation, elsewhere (or when that
   does not work here) the browser's own speech recognition. Nothing is recorded or stored by this app.
   Voice.on() tells if a microphone can be used. Voice.listen(partial) must be called straight from a tap and resolves to a
   list of possible texts, best first, empty if nothing was heard. It rejects with "again" (tap once more, another way will be
   tried), "off" (no microphone here) or "busy". */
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
function byBrowser(partial) {
  return new Promise((ok, no) => {
    const r = new Rec(); let best = [], error = "";
    r.lang = "tr-TR"; r.interimResults = true; r.maxAlternatives = 5; r.continuous = false;
    r.onresult = e => { const all = [...e.results], x = all[all.length - 1], before = all.slice(0, -1).map(y => y[0].transcript).join(" "); best = [...x].map(a => `${before} ${a.transcript}`.trim()).filter(Boolean); partial(best[0] || ""); };
    r.onerror = e => { error = e.error; };
    r.onend = () => { end = null; if (best.length) return ok(best); if (["not-allowed", "service-not-allowed", "audio-capture", "language-not-supported"].includes(error)) { noRec = true; no("off"); } else if (error === "network") no("busy"); else ok([]); };
    end = () => r.stop();
    try { r.start(); } catch (e) { end = null; no("busy"); }
  });
}
window.Voice = api;
})();
