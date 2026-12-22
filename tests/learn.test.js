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
    assert.ok(q.length >= (d.test === 2 ? 40 : d.test ? 28 : 20), `day ${d.n}: ${q.length}`);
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
