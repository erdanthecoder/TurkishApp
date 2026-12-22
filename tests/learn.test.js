const test = require("node:test"), assert = require("node:assert");
const L = require("../js/learn.js"), {days, lines, TALKS, STORIES, AZ, PHRASES, SPEAK} = require("./load.js")();
const say = L.setup({TALKS, STORIES, AZ, PHRASES, SPEAK});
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
test("situations: model answers pass their own check, wrong ones don't", () => {
  for (const d of days) {
    const q = L.talks([d.n], 9), w = q.find(x => x.k === "write"), c = q.find(x => x.k === "reply");
    assert.equal(q.length, 2); assert.ok(c.o.includes(c.a) && new Set(c.o).size === 3);
    for (const m of w.a) { assert.equal(L.checkOwn(m, w), "ok"); assert.equal(L.checkOwn("şey " + m, w), "keys", m); }
    assert.equal(L.checkOwn("bilmem ki", w), "no"); assert.equal(L.checkOwn("", w), "no");
  }
});
test("stories and the Azerbaijani quiz build valid questions", () => {
  for (const s of STORIES) { const g = L.guide(days[s.n - 1], days, 6); assert.equal(g.filter(x => x.k === "read").length, 3); for (const x of g) if (x.o && x.k !== "order") assert.equal(new Set(x.o.map(String)).size, 3); }
  for (let i = 0; i < 200; i++) { const q = L.azQuiz(); assert.equal(q.length, 12); for (const x of q) { assert.equal(new Set(x.o.map(String)).size, 3, JSON.stringify(x)); assert.ok(x.o.map(String).includes(String(x.a))); } }
});
test("Speak today: three different sentences a day in both languages", () => {
  assert.equal(say.length, 90); assert.equal(new Set(say.map(x => x.tr)).size, 90);
  for (const d of days) {
    assert.equal(say.filter(x => x.day === d.n).length, 3); assert.equal(L.steps(d.n)[0], 7);
    const g = L.guide(d, days, 7);
    for (const x of g) if (x.o) for (const l of [0, 1]) assert.equal(new Set(x.o.map(m => m[l])).size, 3);
    assert.equal(g.filter(x => x.k === "speakaz").length >= 3, true);
  }
  assert.deepEqual(L.readAz("Yaxşıyam"), ["yakhshiyam", "яхшыям"]);
});
