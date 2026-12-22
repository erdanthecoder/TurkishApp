// Prints every Turkish text that needs audio as JSON: [pack, voice, text].
const {days, lines, PHRASES, TALKS, STORIES} = require("../tests/load.js")();
const out = [], seen = new Set();
const put = (pack, voice, text) => { if (!seen.has(text)) { seen.add(text); out.push([pack, voice, text]); } };
for (const d of days) {
  const k = "d" + String(d.n).padStart(2, "0");
  for (const w of lines(d.words)) put(k, 0, w[0]);
  for (const g of d.grammar) for (const e of lines(g.ex)) put(k, 0, e[0]);
  // Exercise sentences with the gap filled in, except sums, word pairs and quotations.
  for (const q of lines(d.quiz)) { const a = q[1].split(",")[0], s = q[0].replace("___", a === "—" ? "" : a); if (!/[=→"]/.test(s)) put(k, 0, s); }
  for (const l of lines(d.dialog.l)) put(k, l[0] === "A" ? 0 : 1, l[1]);
}
const pack = n => "d" + String(n).padStart(2, "0");
for (const x of lines(TALKS)) { put(pack(x[0]), 1, x[4]); for (const r of x[5].split(" / ")) put(pack(x[0]), 0, r); }
for (const s of STORIES) for (const l of lines(s.l)) put(pack(s.n), 0, l[0]);
for (const s of PHRASES) for (const l of lines(s.l)) put("phrases", 0, l[0]);
console.log(JSON.stringify(out));
