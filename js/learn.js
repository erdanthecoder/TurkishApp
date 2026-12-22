/* Learning logic without any page code: answer checking, question building, spaced repetition.
   Works in the browser (window.Learn) and in Node (tests). */
(function (root) {
const lines = s => (s || "").trim().split("\n").filter(Boolean).map(l => l.split("|"));
const lower = s => s.replace(/İ/g, "i").replace(/I/g, "ı").toLowerCase();
const norm = s => lower(s).normalize("NFC").replace(/[’'`.,!?…:;"«»()\-]/g, " ").replace(/\s+/g, " ").trim();
const plain = s => norm(s).replace(/[ıîşçğöüûâ]/g, c => ({ı: "i", î: "i", ş: "s", ç: "c", ğ: "g", ö: "o", ü: "u", û: "u", â: "a"})[c]);
/* "ok" exact, "almost" only the special letters differ, "no" wrong */
function check(given, want) {
  const g = norm(given), w = norm(want);
  if (!g) return "no";
  if (g === w || g.replace(/ /g, "") === w.replace(/ /g, "")) return "ok";
  return plain(given).replace(/ /g, "") === plain(want).replace(/ /g, "") ? "almost" : "no";
}
const shuffle = (a, rnd = Math.random) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n, rnd) => shuffle(a, rnd).slice(0, n);

const gloss = s => s.replace(/\(.*?\)/g, "").split(",").map(x => x.trim().toLowerCase()).filter(Boolean);
/* Words as objects: tr, m [English, Russian], az, day, key (for comparing), g (single meanings) */
const wordsOf = days => days.flatMap(d => lines(d.words).map(([tr, en, ru, az]) => ({tr, m: [en, ru], az, day: d.n, key: norm(tr), g: [gloss(en), gloss(ru)]})));
const shares = (a, b) => [0, 1].some(l => a.g[l].some(x => b.g[l].includes(x)));
/* Another course word with a shared meaning is not a mistake. */
function synonym(given, word, all) {
  const key = norm(given), w = all.find(x => x.key === key && x.tr !== word.tr);
  return !!w && shares(w, word);
}
const sentencesOf = d => [...d.grammar.flatMap(g => lines(g.ex)), ...lines(d.dialog.l).map(l => l.slice(1))]
  .map(([tr, en, ru]) => ({tr, m: [en, ru], day: d.n}));
const orderable = s => { const n = s.tr.split(" ").length; return n >= 3 && n <= 7 && !/[.?!].+/.test(s.tr) && !s.tr.includes(" / "); };

const qGap = (l, day) => { const o = l[1].split(","); return {k: "gap", day, s: l[0], a: o[0], o: shuffle(o), m: [l[2], l[3]], why: [l[4], l[5]]}; };
/* Wrong options: same kind of word if possible, and no two options with a shared meaning. */
function others(w, all, n) {
  const verb = x => /m[ae]k$/.test(x.tr), pool = shuffle(all);
  const out = [w];
  for (const x of [...pool.filter(x => verb(x) === verb(w)), ...pool.filter(x => verb(x) !== verb(w))])
    if (out.length <= n && !out.some(o => o.tr === x.tr || shares(o, x))) out.push(x);
  return out.slice(1);
}
const qMean = (w, all) => ({k: "mean", day: w.day, tr: w.tr, a: w.m, o: shuffle([w, ...others(w, all, 3)]).map(x => x.m)});
const qHear = (w, all) => ({k: "hear", day: w.day, tr: w.tr, m: w.m, a: w.tr, o: shuffle([w, ...others(w, all, 3)]).map(x => x.tr)});
const qType = w => ({k: "type", day: w.day, tr: w.tr, m: w.m, a: w.tr});
const qOrder = s => ({k: "order", day: s.day, a: s.tr, m: s.m, o: shuffle(s.tr.replace(/[.?!]$/, "").split(" "))});

/* Exercises for one day. Test days mix in the earlier days of the week, the last day the whole month. */
function lesson(day, days) {
  const own = days.filter(d => d.n === day.n), past = day.test === 2 ? days.filter(d => d.n < day.n) : days.filter(d => d.n < day.n && d.n >= day.n - 6);
  const upTo = wordsOf(days.filter(d => d.n <= Math.max(day.n, 2)));
  const gaps = lines(day.quiz).map(l => qGap(l, day.n));
  const src = day.test ? [...past, ...own] : own;
  const w = shuffle(wordsOf(src)), s = shuffle(src.flatMap(sentencesOf).filter(orderable));
  const n = day.test === 2 ? {gap: 14, mean: 2, hear: 4, type: 9, order: 5} : day.test ? {gap: 9, mean: 2, hear: 3, type: 7, order: 4} : {gap: 0, mean: 3, hear: 2, type: 5, order: 3};
  if (day.test) gaps.push(...pick(past.flatMap(d => lines(d.quiz).map(l => qGap(l, d.n))), n.gap));
  const take = k => w.splice(0, k);
  return [...take(n.mean).map(x => qMean(x, upTo)), ...take(n.hear).map(x => qHear(x, upTo)), ...shuffle(gaps), ...s.slice(0, n.order).map(qOrder), ...take(n.type).map(qType)];
}

/* A day is five short parts: 1 and 2 words, 3 grammar, 4 dialogue, 5 final check (lesson above).
   Parts 1 to 4 mix teaching cards (word, rule, table, ex, chat, note) with questions about what was just shown. */
const PARTS = 5, CARDS = ["word", "rule", "table", "ex", "chat", "note"];
function split(a, max) {
  const n = Math.ceil(a.length / max), out = [];
  for (let i = 0; i < n; i++) out.push(a.slice(Math.round(i * a.length / n), Math.round((i + 1) * a.length / n)));
  return out;
}
/* A whole sentence: choose its meaning after reading ("mean") or only hearing it ("catch"). */
function qSentence(s, pool, k) {
  const out = [s];
  for (const x of shuffle(pool)) if (out.length < 3 && !out.some(o => o.m[0] === x.m[0] || o.m[1] === x.m[1])) out.push(x);
  return {k, day: s.day, tr: s.tr, a: s.m, o: shuffle(out).map(x => x.m)};
}
function guide(day, days, part) {
  const all = wordsOf(days.filter(d => d.n <= Math.max(day.n, 2))), said = sentencesOf(day), out = [];
  if (part <= 2) {
    const w = wordsOf([day]), half = Math.ceil(w.length / 2), mine = part === 1 ? w.slice(0, half) : w.slice(half);
    for (const b of split(mine, 4)) {
      out.push(...b.map(x => ({k: "word", tr: x.tr, m: x.m, az: x.az})));
      out.push({k: "pair", day: day.n, w: b.map(x => [x.tr, x.m]), o: shuffle(b.map(x => x.m))});
      out.push(...shuffle(b).map((x, i) => i % 2 ? qHear(x, all) : qMean(x, all)));
    }
    out.push(...pick(mine, 3).map(x => ({...qType(x), tip: 1})));
  }
  if (part === 3) {
    for (const g of day.grammar) {
      out.push({k: "rule", h: g.h, p: g.p});
      if (g.t) out.push({k: "table", h: g.h, t: g.t});
      const ex = lines(g.ex).map(([tr, en, ru]) => ({tr, m: [en, ru], day: day.n}));
      if (!ex.length) continue;
      out.push(...split(ex, 3).map(e => ({k: "ex", h: g.h, e})));
      const [a, b] = shuffle(ex), ord = pick(ex.filter(orderable), 1);
      out.push(qSentence(a, said, "mean"));
      if (ord.length) out.push(qOrder(ord[0])); else if (b) out.push(qSentence(b, said, "catch"));
    }
    out.push(...lines(day.quiz).map(l => qGap(l, day.n)));
  }
  if (part === 4) {
    const l = lines(day.dialog.l).map(([who, tr, en, ru]) => ({who, tr, m: [en, ru], day: day.n}));
    const [a, b, c] = shuffle(l);
    out.push({k: "chat", h: day.dialog.t, l}, qSentence(a, l, "mean"), qSentence(b, l, "catch"), qSentence(c, l, "catch"));
    out.push(...pick(l.filter(orderable), 2).map(qOrder), {k: "note", p: day.az});
  }
  return part === 5 ? lesson(day, days) : out;
}

/* Spaced repetition. Card: {b: box, d: "YYYY-MM-DD" when due} */
const GAP = [0, 1, 3, 7, 14, 30, 60];
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const plus = (now, n) => { const d = new Date(now); d.setDate(d.getDate() + n); return iso(d); };
function grade(card, right, now = new Date()) {
  const b = right ? Math.min((card ? card.b : 0) + 1, GAP.length - 1) : 0;
  return {b, d: plus(now, GAP[b])};
}
const due = (cards, now = new Date()) => { const t = iso(now); return Object.keys(cards).filter(k => cards[k].d <= t).sort((a, b) => cards[a].d < cards[b].d ? -1 : 1); };

const api = {lines, norm, check, shuffle, pick, wordsOf, synonym, sentencesOf, orderable, lesson, guide, PARTS, CARDS, qMean, qHear, qType, grade, due, iso};
if (typeof module !== "undefined" && module.exports) module.exports = api; else root.Learn = api;
})(typeof window !== "undefined" ? window : globalThis);
