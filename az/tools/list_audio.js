// Prints every text that needs audio as JSON: [pack, voice, "az:" + text].
const {days, lines, SAMPLES, TRAPS} = require("../tests/load.js")(), L = require("../js/learn.js");
const out = [], seen = new Set();
for (const d of days) {
  const k = "d" + String(d.n).padStart(2, "0");
  const put = (voice, text) => { if (!seen.has(text)) { seen.add(text); out.push([k, voice, "az:" + text]); } };
  for (const w of lines(d.words)) put(0, w[0]);
  for (const w of L.wordsOf([d])) for (const s of lines(SAMPLES)) if (s[0] === w.tr) put(0, s[1]);
  for (const s of lines(d.say)) put(0, s[0]);
  for (const h of lines(d.hear)) { put(1, h[0]); put(1, h[1]); }
  for (const l of lines(d.dialog.l)) put(l[0] === "A" ? 0 : 1, l[1]);
  for (const g of d.grammar) for (const e of lines(g.ex)) put(0, e[0]);
  for (const q of lines(d.quiz)) put(0, q[0].replace("___", q[1].split(",")[0]));
  for (const x of lines(d.talk)) { put(1, x[3]); for (const r of x[4].split(" / ")) put(0, r); }
  if (d.story) for (const l of lines(d.story.l)) put(0, l[0]);
}
for (const w of lines(TRAPS)) if (!seen.has(w[0])) out.push(["d40", 0, "az:" + w[0]]);
console.log(JSON.stringify(out));
