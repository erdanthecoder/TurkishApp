const test = require("node:test"), assert = require("node:assert");
const L = require("../js/learn.js"), {days} = require("./load.js")();
const all = L.wordsOf(days);

test("answer checking", () => {
  assert.equal(L.check("  Günaydın ", "günaydın"), "ok");
  assert.equal(L.check("nasılsın", "nasılsın?"), "ok");
  assert.equal(L.check("IŞIK", "ışık"), "ok");
  assert.equal(L.check("cocuk", "çocuk"), "almost");
  assert.equal(L.check("kapi", "kapı"), "almost");
  assert.equal(L.check("masa", "kapı"), "no");
  assert.equal(L.check("", "o"), "no");
});
test("synonyms are accepted, unrelated words are not", () => {
  const w = t => all.find(x => x.tr === t);
  assert.ok(L.synonym("hastane", w("hastane"), all) === false);
  assert.ok(L.synonym("izlemek", w("bakmak"), all)); // both "смотреть"
  assert.ok(!L.synonym("masa", w("kapı"), all));
});
test("every day builds valid exercises", () => {
  for (const d of days) for (let i = 0; i < 100; i++) {
    const q = L.lesson(d, days);
    assert.ok(q.length >= (d.test === 2 ? 40 : d.test ? 28 : 16), `day ${d.n}: ${q.length}`);
    for (const x of q) {
      if (x.k === "mean") { assert.equal(x.o.filter(o => o[0] === x.a[0]).length, 1); assert.equal(new Set(x.o.map(o => o[0])).size, 4); assert.equal(new Set(x.o.map(o => o[1])).size, 4, x.o.join("/")); }
      if (x.k === "hear") { assert.ok(x.o.includes(x.a)); assert.equal(new Set(x.o).size, 4); }
      if (x.k === "gap") assert.ok(x.o.includes(x.a));
      if (x.k === "order") assert.equal(L.norm([...x.o].sort().join(" ")), L.norm(x.a.replace(/[.?!]$/, "").split(" ").sort().join(" ")));
      assert.ok(x.day <= d.n);
    }
  }
});
test("spaced repetition moves forward and resets", () => {
  const now = new Date(2026, 11, 31);
  let c = L.grade(null, true, now); assert.deepEqual(c, {b: 1, d: "2027-01-01"});
  c = L.grade(c, true, now); assert.deepEqual(c, {b: 2, d: "2027-01-03"});
  assert.deepEqual(L.grade(c, false, now), {b: 0, d: "2026-12-31"});
  assert.deepEqual(L.due({a: {b: 1, d: "2027-01-01"}, b: {b: 0, d: "2026-12-31"}}, now), ["b"]);
});
test("guided parts teach every word and rule before asking about it", () => {
  for (const d of days) {
    const taught = [1, 2].flatMap(p => L.guide(d, days, p)).filter(x => x.k === "word").map(x => x.tr);
    assert.deepEqual(taught, L.lines(d.words).map(w => w[0]));
    for (let p = 1; p <= 4; p++) for (let i = 0; i < 20; i++) {
      const g = L.guide(d, days, p), seen = new Set();
      assert.ok(g.some(x => !L.CARDS.includes(x.k)) && L.CARDS.includes(g[0].k));
      for (const x of g) {
        if (x.k === "word") seen.add(x.tr);
        if (p < 3 && ["mean", "hear", "type"].includes(x.k)) assert.ok(seen.has(x.tr));
        if (x.k === "pair") for (const l of [0, 1]) assert.equal(new Set(x.o.map(m => m[l])).size, x.o.length, `day ${d.n}: ${x.o}`);
        if (p > 2 && (x.k === "mean" || x.k === "catch")) for (const l of [0, 1]) assert.equal(new Set(x.o.map(m => m[l])).size, 3);
      }
    }
  }
  console.log("# screens per part, day 8:", [1, 2, 3, 4, 5].map(p => L.guide(days[7], days, p).length).join());
});
