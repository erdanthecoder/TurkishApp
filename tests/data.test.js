const test = require("node:test"), assert = require("node:assert");
const {days, lines, PHRASES, AZ} = require("./load.js")();
const both = (x, w) => assert.ok(Array.isArray(x) && x.length === 2 && x[0] && x[1], "missing language: " + w);

test("30 days in order, all bilingual", () => {
  assert.deepEqual(days.map(d => d.n), [...Array(30)].map((_, i) => i + 1));
  for (const d of days) {
    both(d.title, d.n); both(d.goal, d.n); both(d.az, d.n); both(d.dialog.t, d.n);
    for (const g of d.grammar) { both(g.h, d.n); both(g.p, d.n); }
    for (const [name, n, src] of [["words", 4, d.words], ["dialog", 4, d.dialog.l], ["quiz", 6, d.quiz], ...d.grammar.map(g => ["ex", 3, g.ex])])
      for (const l of lines(src)) assert.ok(l.length === n && l.every(x => x.trim()), `day ${d.n} ${name}: ${l.join("|")}`);
    for (const g of d.grammar) if (g.t) assert.equal(new Set(lines(g.t).map(r => r.length)).size, 1, `day ${d.n} table`);
  }
});
test("quiz items have a gap and 3 different options", () => {
  for (const d of days) for (const q of lines(d.quiz)) {
    assert.ok(q[0].includes("___"), q[0]);
    assert.equal(new Set(q[1].split(",")).size, 3, q[1]);
  }
});
test("bold markers are balanced", () => {
  const walk = (x, p) => typeof x === "string" ? assert.equal((x.match(/\*\*/g) || []).length % 2, 0, p + x.slice(0, 60)) : x && typeof x === "object" && Object.values(x).forEach(v => walk(v, p));
  for (const d of days) walk(d, "day " + d.n + ": ");
});
test("no word is taught twice", () => {
  const seen = {};
  for (const d of days) for (const [w] of lines(d.words)) { assert.ok(!seen[w], `${w}: days ${seen[w]} and ${d.n}`); seen[w] = d.n; }
});
test("phrasebook and Azerbaijani guide are complete", () => {
  for (const s of PHRASES) { both(s.t, "phrases"); for (const l of lines(s.l)) assert.equal(l.length, 4, l[0]); }
  for (const l of lines(AZ.words)) assert.equal(l.length, 4, l[0]);
  for (const l of [...lines(AZ.friends), ...lines(AZ.grammar)]) assert.equal(l.length, 3, l[0]);
});
test("every Turkish text has a clip that lies inside its pack", () => {
  const fs = require("fs"), path = require("path"), root = path.join(__dirname, "..");
  require("../audio/index.js");
  const list = JSON.parse(require("child_process").execFileSync("node", [path.join(root, "tools/list_audio.js")]));
  // Unclear single Azerbaijani words are left out on purpose, but never a sentence.
  const silent = list.filter(x => !window.AUDIO[x[2]]).map(x => x[2]);
  assert.ok(silent.length < 40 && silent.every(x => x.startsWith("az:") && !/[.?!]$/.test(x)), silent.join());
  assert.equal(Object.keys(window.AUDIO).length, list.length - silent.length);
  for (const [pack, , text] of list.filter(x => !silent.includes(x[2]))) {
    const [name, at, len] = window.AUDIO[text] || assert.fail("no audio: " + text);
    const f = path.join(root, "audio", name + ".mp3");
    assert.equal(name, pack); assert.ok(len > 500 && at + len <= fs.statSync(f).size, text);
  }
});

test("the offline set holds every file the page loads", () => {
  const fs = require("fs"), path = require("path"), root = path.join(__dirname, ".."), sw = fs.readFileSync(root + "/sw.js", "utf8"), html = fs.readFileSync(root + "/index.html", "utf8");
  const core = new Function("self", "location", "caches", sw.replace(/self\.addEventListener[\s\S]*/, "") + "; return CORE;")({location: {href: "https://x/TurkishApp/sw.js"}}, {}, {});
  for (const f of core) if (f !== "./") assert.ok(fs.existsSync(path.join(root, f)), f);
  for (const m of html.matchAll(/(?:src|href)="((?:js|data|css|audio)\/[^"]+)"/g)) assert.ok(core.includes(m[1]), m[1]);
});
