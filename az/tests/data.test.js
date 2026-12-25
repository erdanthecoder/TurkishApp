const test = require("node:test"), assert = require("node:assert"), fs = require("fs"), path = require("path"), root = path.join(__dirname, "..");
const {days, lines, TENSES, TRAPS, TOPICS, SAMPLES} = require("./load.js")(), {conjugate} = require("../js/verbs.js"), L = require("../js/learn.js");
const both = (x, w) => assert.ok(Array.isArray(x) && x.length === 2 && x[0] && x[1], "missing language: " + w);

test("40 days in order, all bilingual and complete", () => {
  assert.deepEqual(days.map(d => d.n), [...Array(40)].map((_, i) => i + 1));
  for (const d of days) {
    both(d.title, d.n); both(d.goal, d.n); both(d.note, d.n); both(d.dialog.t, d.n);
    for (const g of d.grammar) { both(g.h, d.n); both(g.p, d.n); if (g.t) assert.equal(new Set(lines(g.t).map(r => r.length)).size, 1, `day ${d.n} table`); }
    const parts = [["words", 4, d.words, d.test ? 8 : 12], ["dialog", 4, d.dialog.l], ["quiz", 6, d.quiz, 6], ["say", 5, d.say, 3], ["hear", 4, d.hear, 2], ...d.grammar.map(g => ["ex", 3, g.ex])];
    if (d.story) { both(d.story.t, d.n); parts.push(["story", 3, d.story.l, 7], ["read", 6, d.story.q, 3]); }
    for (const [name, n, src, count] of parts) { const l = lines(src); if (count) assert.equal(l.length, count, `day ${d.n} ${name}`); for (const x of l) assert.ok(x.length === n && x.every(y => y.trim()), `day ${d.n} ${name}: ${x.join("|")}`); }
    assert.deepEqual(lines(d.talk).map(x => x[0] + x.length), ["c9", "w8"], "day " + d.n);
    assert.ok(lines(d.say).every(x => TOPICS[x[4]]));
  }
  assert.ok(days.filter(d => d.story).length >= 13);
});
test("quiz items have one gap and 3 different options", () => {
  for (const d of days) for (const q of lines(d.quiz)) { assert.equal(q[0].split("___").length, 2, q[0]); assert.equal(new Set(q[1].split(",")).size, 3, q[1]); }
});
test("bold markers are balanced", () => {
  const walk = (x, p) => typeof x === "string" ? assert.equal((x.match(/\*\*/g) || []).length % 2, 0, p + x.slice(0, 60)) : x && typeof x === "object" && Object.values(x).forEach(v => walk(v, p));
  for (const d of days) walk(d, "day " + d.n + ": ");
});
test("no word is taught twice", () => {
  const seen = {};
  for (const d of days) for (const [w] of lines(d.words)) { assert.ok(!seen[w], `${w}: days ${seen[w]} and ${d.n}`); seen[w] = d.n; }
});
test("only Azerbaijani letters, no Turkish or Cyrillic ones", () => {
  const ok = (s, w) => assert.match(s, /^[a-pq-vx-zçğıöşüəİ0-9 .,!?:'…\/-]+$/i, `day ${w}: ${s}`);
  for (const d of days) for (const s of [...lines(d.words), ...lines(d.say), ...lines(d.hear), ...lines(d.quiz), ...d.grammar.flatMap(g => lines(g.ex)), ...(d.story ? lines(d.story.l) : [])].map(x => x[0]).concat(lines(d.dialog.l).map(x => x[1]))) ok(s.replace("___", ""), d.n);
});
test("every word has a sentence, and the sentence really uses it", () => {
  L.setup(days, conjugate, SAMPLES);
  for (const w of L.wordsOf(days)) { const e = L.example(w); assert.ok(e && e.m[0] && e.m[1], w.tr); assert.ok(L.norm(e.tr).includes(w.key.replace(/(m(aq|ək)|[qk])$/, "").slice(0, 3)) || ["getmək", "etmək", "eşitmək", "oğul"].some(x => w.tr.endsWith(x)), `${w.tr}: ${e.tr}`); }
  for (const s of lines(SAMPLES)) assert.ok(s.length === 4 && L.item(s[0]), s[0]);
  for (const x of lines(TRAPS)) assert.equal(x.length, 3);
});
test("the verb tables of the lessons agree with the conjugator", () => {
  const P = ["mən", "sən", "o", "biz", "siz", "onlar"], all = new Set();
  for (const w of L.wordsOf(days)) if (L.isVerb(w.tr) || w.tr === "yemək") for (const t of TENSES) for (let p = 0; p < 6; p++) for (const m of ["pos", "neg"]) all.add(p + conjugate(w.tr, t.id, p, m));
  let n = 0;
  for (const d of days) for (const g of d.grammar) if (g.t && [8, 9, 16, 17, 19, 21, 22, 23, 29, 30, 31].includes(d.n) || (d.n === 37 && /-ırdı/.test(g.h[0]))) for (const r of lines(g.t).slice(1)) { const p = P.indexOf(r[0]); if (p < 0) continue; for (const c of r.slice(1)) { n++; assert.ok(all.has(p + c), `day ${d.n}: ${r[0]} ${c}`); } }
  assert.ok(n > 100, n);
});
test("every text has a clip that lies inside its pack", () => {
  require("../audio/index.js");
  const list = JSON.parse(require("child_process").execFileSync("node", [path.join(root, "tools/list_audio.js")])).map(([k, , x]) => [k, x.slice(3)]);
  // Unclear single words are left out on purpose, but never a sentence.
  const silent = list.filter(x => !window.AUDIO[x[1]]).map(x => x[1]);
  assert.ok(silent.length < 25 && silent.every(x => !/[.?!]$/.test(x)), silent.join());
  for (const [pack, text] of list.filter(x => !silent.includes(x[1]))) {
    const [name, at, len] = window.AUDIO[text], f = path.join(root, "audio", name + ".mp3");
    assert.equal(name, pack); assert.ok(len > 500 && at + len <= fs.statSync(f).size, text);
  }
});
test("the offline set holds every file the page loads", () => {
  const sw = fs.readFileSync(root + "/sw.js", "utf8"), html = fs.readFileSync(root + "/index.html", "utf8");
  const core = new Function("self", "location", "caches", sw.replace(/self\.addEventListener[\s\S]*/, "") + "; return CORE;")({}, {}, {});
  for (const f of core) if (f !== "./") assert.ok(fs.existsSync(path.join(root, f)), f);
  for (const m of html.matchAll(/(?:src|href)="((?:js|data|css|audio)\/[^"]+)"/g)) assert.ok(core.includes(m[1]), m[1]);
  assert.ok(html.includes("window.AZ40 = 1"));
});
