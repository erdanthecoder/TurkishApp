// Prints every text that a speaking exercise can ask for, as JSON.
const X = require("../tests/load.js")(), L = require("../js/learn.js"), all = new Set(L.setup(X, X.days).map(x => x.tr));
for (const d of X.days) { for (const l of L.lines(d.dialog.l)) all.add(l[1]); for (const g of d.grammar) for (const l of L.lines(g.ex)) all.add(l[0]); }
for (const w of L.wordsOf(X.days)) { all.add(w.tr); const e = L.example(w); if (e) all.add(e.tr); }
console.log(JSON.stringify([...all]));
