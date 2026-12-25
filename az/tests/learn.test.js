const test = require("node:test"), assert = require("node:assert");
const L = require("../js/learn.js"), {days, lines, TRAPS, SAMPLES} = require("./load.js")();
const say = L.setup(days, require("../js/verbs.js").conjugate, SAMPLES);
const all = L.wordsOf(days);

test("answer checking", () => {
  assert.equal(L.check("  Axşam ", "axşam"), "ok");
  assert.equal(L.check("necəsən", "necəsən?"), "ok");
  assert.equal(L.check("IŞIQ", "ışıq"), "ok");
  assert.equal(L.check("cay", "çay"), "almost"); assert.equal(L.check("men", "mən"), "almost"); assert.equal(L.check("qapi", "qapı"), "almost");
  assert.equal(L.check("masa", "qapı"), "no"); assert.equal(L.check("", "o"), "no");
});
test("dictation forgives a letter, not a word", () => {
  assert.equal(L.checkDict("Mən evdəyəm", "Mən evdəyəm."), "ok"); assert.equal(L.checkDict("men evdeyem", "Mən evdəyəm."), "almost");
  assert.equal(L.checkDict("Mən evdəyim", "Mən evdəyəm."), "almost"); assert.equal(L.checkDict("Mən evdə", "Mən evdəyəm."), "no"); assert.equal(L.checkDict("", "Mən evdəyəm."), "no");
  for (const d of days) for (const q of L.dictation([d], 9)) assert.equal(L.checkDict(q.a, q.a), "ok");
});
test("synonyms are accepted, unrelated words are not", () => {
  const w = t => all.find(x => x.tr === t);
  assert.ok(L.synonym("işıq", w("işıq"), all) === false);
  assert.ok(!L.synonym("masa", w("qapı"), all));
});
test("every day builds valid exercises", () => {
  for (const d of days) for (let i = 0; i < 100; i++) {
    const q = L.lesson(d, days);
    assert.ok(q.length >= (d.test === 2 ? 40 : d.test ? 28 : 10), `day ${d.n}: ${q.length}`);
    for (const x of q) {
      if (x.k === "mean") { assert.equal(x.o.filter(o => o[0] === x.a[0]).length, 1); assert.equal(new Set(x.o.map(o => o[0])).size, 4); assert.equal(new Set(x.o.map(o => o[1])).size, 4, x.o.join("/")); }
      if (x.k === "hear") { assert.ok(x.o.includes(x.a)); assert.equal(new Set(x.o).size, 4); }
      if (x.k === "gap") assert.ok(x.o.includes(x.a));
      if (x.k === "order") assert.equal(L.norm([...x.o].sort().join(" ")), L.norm(x.a.replace(/[.?!]$/, "").split(" ").sort().join(" ")));
      assert.ok(x.day <= d.n);
    }
    assert.ok(q.some(x => x.k === "dict"), "day " + d.n);
  }
});
test("spaced repetition stretches, shrinks and never ends", () => {
  const now = new Date(2026, 11, 31), mid = () => 0.5;
  let c = L.grade(null, true, now); assert.deepEqual(c, {i: 1, e: 2.5, n: 0, d: "2027-01-01"});
  const gaps = [c.i], hard = [];
  for (let n = 0; n < 9; n++) { c = L.grade(c, true, new Date(c.d + "T12:00"), mid); gaps.push(c.i); }
  assert.deepEqual(gaps.slice(0, 5), [1, 4, 10, 26, 69]); assert.equal(c.i, 365); assert.equal(L.strength(c), 3);
  // Forgotten: back soon, and from then on more often than before.
  const lost = L.grade(c, false, now); assert.equal(lost.i, 3); assert.ok(lost.e < c.e && lost.n === 1);
  // Remembered although it was a month late: the gap that was proved counts.
  assert.ok(L.grade({i: 4, e: 2.5, n: 0, d: "2026-12-01"}, true, now, mid).i > 60);
  // Cards of the first version keep their progress.
  assert.equal(L.card({b: 4, d: "2027-01-01"}).i, 14);
  assert.deepEqual(L.due({a: {i: 1, d: "2027-01-01"}, b: {i: 30, d: "2026-12-30"}, c: {i: 1, d: "2026-12-30"}}, now), ["c", "b"]);
});
test("review can ask everything it holds, with less help as time goes on", () => {
  const keys = [...all.map(w => w.tr), ...say.map(w => w.tr), ...L.heard().map(h => h.key), ...days.flatMap(d => [0, 2, 4].map(i => `g:${d.n}.${i}`))];
  assert.equal(new Set(keys).size, 456 + 120 + 80 + 120);
  for (const k of keys) for (const i of [1, 4, 30]) for (let n = 0; n < 4; n++) {
    const q = L.ask(k, {i, d: "2027-01-01"}); assert.equal(q.key, k);
    if (q.o) { const a = JSON.stringify(q.a); assert.equal(q.o.filter(o => JSON.stringify(o) === a).length, 1, k); }
    if (i === 30) assert.ok({w: ["type", "cloze"], s: ["speak"], a: ["hcatch"], g: ["gap"]}[k.startsWith("h:") ? "a" : k.startsWith("g:") ? "g" : all.some(w => w.tr === k) ? "w" : "s"].includes(q.k), k + q.k);
    if (q.k === "cloze") { assert.ok(!L.norm(q.s).split(" ").includes(L.norm(q.a))); assert.equal(L.norm(q.s.replace("___", q.a)), L.norm(q.full)); }
  }
  assert.equal(L.ask("not a card", {i: 1}), null);
});
test("guided parts teach every word and rule before asking about it", () => {
  for (const d of days) {
    assert.deepEqual([1, 2].flatMap(p => L.guide(d, days, p)).filter(x => x.st === "guess").map(x => x.tr), L.lines(d.words).map(w => w[0]));
    for (let p = 3; p <= 4; p++) for (let i = 0; i < 20; i++) {
      const g = L.guide(d, days, p);
      assert.ok(g.some(x => !L.CARDS.includes(x.k)) && L.CARDS.includes(g[0].k));
      for (const x of g) {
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
test("stories and the Turkish quiz build valid questions", () => {
  for (const d of days.filter(d => d.story)) { const g = L.guide(d, days, 6); assert.equal(g.filter(x => x.k === "read").length, 3); for (const x of g) if (x.o && x.k !== "order") assert.equal(new Set(x.o.map(String)).size, 3); }
  for (let i = 0; i < 200; i++) { const q = L.bridge(TRAPS); assert.equal(q.length, 12); for (const x of q) { assert.equal(new Set(x.o.map(String)).size, 3, JSON.stringify(x)); assert.ok(x.o.map(String).includes(String(x.a))); } }
});
test("Speak today: three sentences to say and two to understand", () => {
  assert.equal(say.length, 120); assert.equal(new Set(say.map(x => x.tr)).size, 120);
  for (const d of days) {
    assert.equal(say.filter(x => x.day === d.n).length, 3); assert.equal(L.steps(d.n)[0], 7);
    const g = L.guide(d, days, 7);
    for (const x of g) if (x.o) for (const l of [0, 1]) assert.equal(new Set(x.o.map(m => m[l])).size, 3);
    assert.ok(g.filter(x => x.k === "speak").length >= 3); assert.ok(g.filter(x => x.k === "hcatch").length >= 2); assert.equal(g.filter(x => x.heard).length, 2);
  }
  assert.deepEqual(L.readAz("Yaxşıyam"), ["yakhshiyam", "яхшыям"]);
});
test("role-play: the other person speaks first", () => {
  for (const d of days) {
    const l = lines(d.dialog.l), r = L.guide(d, days, 4).filter(x => x.role);
    assert.ok(r.length >= 1 && r.length <= 3, `day ${d.n}: ${r.length}`);
    for (const x of r) { const i = l.findIndex((y, n) => y[1] === x.tr && n && l[n - 1][1] === x.said); assert.ok(i > 0 && l[i][0] !== l[i - 1][0]); }
  }
});
test("a new word is only finished after it was recalled without help", () => {
  const g = L.guide(days[0], days, 1)[0];
  for (const help of [0, 1]) {
    let q = L.climb(g, false, help).q; const seen = [q.st];
    while ((q = L.climb(q, true, help)?.q)) seen.push(q.st);
    assert.deepEqual(seen, help ? ["pick", "tip", "free"] : ["free"]);
    const known = L.climb(g, true, help).q; assert.ok(known.st === "free" && known.known && !known.tip);
    const back = L.climb(known, false, help).q; assert.ok(back.st === "pick" && back.miss && !back.known);
  }
});
test("weak recall shortens the gaps, strong recall stretches them", () => {
  const h = p => Array.from({length: 60}, (_, i) => i / 60 < p ? 1 : 0), now = new Date(2027, 0, 10), c = {i: 10, e: 2.5, n: 0, d: "2027-01-10"};
  const next = (p, help) => L.grade(c, true, now, () => .5, L.pace(h(p), help)).i;
  assert.ok(next(.6, 0) < next(.8, 0) && next(.8, 0) < next(.9, 0) && next(.9, 0) < next(1, 0)); assert.ok(next(.9, 1) < next(.9, 0));
  assert.ok(next(0, 1) > 10); assert.equal(L.pace([], 0), 1);
});
test("speech is compared word by word", () => {
  const ok = (h, w) => L.spoken([].concat(h), w).ok;
  assert.ok(ok("salam necəsiniz", "Salam, necəsiniz?")); assert.ok(ok("saat 3", "Saat üç.")); assert.ok(ok("250 manat", "İki yüz əlli manat."));
  assert.ok(ok("mənim adım Dənizdir", "Mənim adım Annadır.")); assert.ok(!ok("bunu istəmirəm", "Bunu istəyirəm.")); assert.ok(!ok("gəlirsən", "Gəlirəm.")); assert.ok(!ok("gəlmirəm", "Gəlirəm.")); assert.equal(L.checkDict("çay istəmirəm", "Çay istəyirəm."), "no");
  assert.ok(ok(["bunu istəmirəm", "bunu istəyirəm"], "Bunu istəyirəm.")); assert.ok(!ok([], "Bəli.")); assert.ok(!ok("", "Bəli."));
  const x = L.spoken(["bir kilo alma zəhmət olmasa"], "Bir kilo pomidor, zəhmət olmasa."); assert.deepEqual([x.n, x.ok, x.words[2]], [4, false, ["pomidor,", false]]);
  for (const w of say) assert.ok(ok(w.tr.toLocaleLowerCase("tr").replace(/[.,?!]/g, ""), w.tr), w.tr);
});
test("the level check finds the first weak level", () => {
  const run = L.levelRun(days); assert.equal(run.length, 48);
  for (const q of run) assert.ok(["mean", "hear", "gap", "type"].includes(q.k) && q.lv >= 0);
  assert.equal(L.levelOf(1, 0, 2), null); assert.equal(L.levelOf(2, 0, 0), 1); assert.equal(L.levelOf(3, 1, 2), 6); assert.equal(L.levelOf(4, 2, 1), 3);
  assert.equal(L.levelOf(3, 3, 1), null); assert.equal(L.levelOf(3, 3, 11), 40);
});
test("words end in spoken sentences", () => {
  const n = days.filter(d => L.guide(d, days, 1).some(q => q.k === "speak")).length; assert.ok(n >= 38, n);
});
test("the app's ear knows every sentence it can be asked to judge", () => {
  global.self = global.self || {}; require("../voice/tokens.js");
  for (const d of days) for (const p of L.steps(d.n)) for (let i = 0; i < 4; i++) for (const q of L.guide(d, days, p)) if (q.k === "speak") assert.ok(self.TOKENS[q.tr], q.tr);
  for (const w of say) assert.ok(self.TOKENS[w.tr], w.tr);
});
