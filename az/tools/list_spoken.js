// Prints every text that a speaking exercise can ask for, as JSON.
const X = require("../tests/load.js")(), L = require("../js/learn.js"), V = require("../js/verbs.js"), all = new Set(L.setup(X.days, V.conjugate, X.SAMPLES).map(x => x.tr));
for (const d of X.days) for (const s of L.sentencesOf(d)) all.add(s.tr);
for (const w of L.wordsOf(X.days)) { all.add(w.tr); const e = L.example(w); if (e) all.add(e.tr); }
console.log(JSON.stringify([...all]));
