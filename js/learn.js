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
/* Speech recognition writes numbers as digits. */
const ONES = ["", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz"], TENS = ["", "on", "yirmi", "otuz", "kırk", "elli", "altmış", "yetmiş", "seksen", "doksan"];
const number = n => n === 0 ? "sıfır" : [n >= 2000 ? ONES[Math.floor(n / 1000)] : "", n >= 1000 ? "bin" : "", n % 1000 >= 200 ? ONES[Math.floor(n % 1000 / 100)] : "", n % 1000 >= 100 ? "yüz" : "", TENS[Math.floor(n % 100 / 10)], ONES[n % 10]].filter(Boolean).join(" ");
function edits(a, b) {
  let row = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) { const last = row; row = [i]; for (let j = 1; j <= b.length; j++) row[j] = Math.min(last[j] + 1, row[j - 1] + 1, last[j - 1] + (a[i - 1] !== b[j - 1])); }
  return row[b.length];
}
/* Compares speech with a sentence word by word: {ok, words: [[word, heard?]]}. One wrong letter in a longer word is forgiven,
   because the recogniser errs too, but not two: istiyorum and istemiyorum are opposites. Any name may stand for Anna. */
function spoken(texts, want) {
  const words = want.split(" ").filter(w => norm(w)), flat = s => plain(s.replace(/(\d+)[:.](\d+)/g, "$1 $2").replace(/\d{1,4}/g, n => ` ${number(+n)} `));
  const near = (a, b) => a === b || (Math.min(a.length, b.length) > 3 && edits(a, b) <= 1);
  let best = null;
  for (const t of texts) {
    const h = flat(t).split(" ").filter(Boolean), all = near(h.join(""), flat(want).replace(/ /g, "")); let at = 0;
    const got = words.map(w => {
      const k = plain(w); if (all) return [w, true];
      if (k === "anna") { const on = at < h.length; at++; return [w, on]; }
      const i = h.findIndex((x, n) => n >= at && near(x, k)); if (i < 0) return [w, false];
      at = i + 1; return [w, true];
    });
    const n = got.filter(x => x[1]).length;
    if (!best || n > best.n) best = {n, text: t, ok: n === words.length, words: got};
  }
  return best || {n: 0, text: "", ok: false, words: words.map(w => [w, false])};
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
  const gaps = lines(day.quiz).filter((l, i) => day.test || !asked(l, i)).map(l => qGap(l, day.n));
  const src = day.test ? [...past, ...own] : own;
  const w = shuffle(wordsOf(src)), s = shuffle(src.flatMap(sentencesOf).filter(orderable));
  const n = day.test === 2 ? {gap: 14, mean: 2, hear: 4, type: 9, order: 5} : day.test ? {gap: 9, mean: 2, hear: 3, type: 7, order: 4} : {gap: 0, mean: 2, hear: 2, type: 6, order: 3};
  if (day.test) gaps.push(...pick(past.flatMap(d => lines(d.quiz).map(l => qGap(l, d.n))), n.gap));
  const take = k => w.splice(0, k);
  return [...take(n.mean).map(x => qMean(x, upTo)), ...take(n.hear).map(x => qHear(x, upTo)), ...shuffle(gaps), ...s.slice(0, n.order).map(qOrder), ...take(n.type).map(qType)];
}

/* A day is five short parts: 1 and 2 words, 3 grammar, 4 dialogue, 5 final check (lesson above).
   Parts 1 to 4 mix teaching cards (word, rule, table, ex, chat, note) with questions about what was just shown. */
const PARTS = 5, CARDS = ["word", "rule", "table", "ex", "chat", "note", "story"];
/* Practice data (data/practice.js, data/extra.js) is handed over once. */
let X = {TALKS: "", STORIES: [], AZ: {words: "", friends: ""}, PHRASES: [], SPEAK: "", HEAR: ""}, SAY = [], HEARD = [], ITEMS = {}, WORDS = [], SENT = [];
/* SAY: the sentences to speak. HEARD: Azerbaijani sentences to understand. ITEMS: everything review can ask, by card key:
   a Turkish word or sentence, "az:" + an Azerbaijani sentence, "g:day.number" for a grammar question. */
const setup = (x, days = []) => {
  X = x;
  const by = Object.fromEntries(X.PHRASES.flatMap(s => lines(s.l)).map(l => [l[0], l]));
  SAY = lines(X.SPEAK).flatMap((d, i) => d.map(tr => { const l = by[tr]; return {tr, m: [l[1], l[2]], az: l[3], day: i + 1, key: norm(tr), g: [[l[1]], [l[2]]]}; }));
  HEARD = lines(X.HEAR).map(([az, tr, en, ru], i) => ({az, tr, m: [en, ru], day: Math.floor(i / 2) + 1, key: "az:" + az}));
  WORDS = wordsOf(days); SENT = days.flatMap(sentencesOf);
  ITEMS = Object.fromEntries([
    ...days.flatMap(d => lines(d.quiz).map((l, i) => [`g:${d.n}.${i}`, {t: "gap", l, day: d.n}]).filter(asked)),
    ...HEARD.map(w => [w.key, {t: "hear", w}]), ...SAY.map(w => [w.tr, {t: "say", w}]), ...WORDS.map(w => [w.tr, {t: "word", w}])]);
  return SAY;
};
/* Every second grammar question is asked in the grammar step and kept for review, the others wait for the final check. */
const asked = (_, i) => i % 2 === 0;
const has = (s, key) => ` ${norm(s)} `.split(` ${key} `).length === 2;
/* A sentence of the course that uses the word, from its own day or earlier: first the exact form, then another form of it. */
function example(w) {
  const pool = SENT.filter(s => s.day <= w.day && norm(s.tr) !== w.key && s.tr.length < 60 && !s.tr.includes(" / ")).reverse(), stem = w.key.replace(/m[ae]k$/, "");
  return pool.find(s => has(s.tr, w.key)) || (stem.length > 3 ? pool.find(s => ` ${norm(s.tr)}`.includes(" " + stem)) : undefined);
}
/* Writing the word into a sentence. The word must stand there in its basic form. */
function qCloze(w) {
  const s = pick(SENT.filter(s => has(s.tr, w.key) && s.tr.split(" ").length > 2 && !s.tr.includes(" / ")), 1)[0];
  if (!s) return null;
  const at = lower(s.tr).search(new RegExp(`(?<![\\p{L}])${w.key}(?![\\p{L}])`, "u"));
  return at < 0 || lower(s.tr).length !== s.tr.length ? null : {k: "cloze", day: w.day, tr: w.tr, a: w.tr, s: s.tr.slice(0, at) + "___" + s.tr.slice(at + w.key.length), m: s.m, g: w.m, full: s.tr};
}
/* The question for a review card. The longer an item has been known, the less help it gets. */
function ask(key, c) {
  const x = ITEMS[key], {i} = card(c), q = !x ? null
    : x.t === "gap" ? qGap(x.l, x.day)
    : x.t === "hear" ? qHeard(x.w, i >= 3)
    : x.t === "say" ? (i < 3 ? qPhrase(x.w) : qSpeak(x.w))
    : i < 3 ? (Math.random() < .5 ? qHear : qMean)(x.w, WORDS) : i < 7 ? {...qType(x.w), tip: 1} : Math.random() < .5 && qCloze(x.w) || qType(x.w);
  return q && {...q, key};
}
/* Azerbaijani by ear: with the text at first, later only the voice. */
const qHeard = (w, blind) => ({...qSentence(w, HEARD, blind ? "azcatch" : "azmean"), tr: undefined, s: w.az, eq: w.tr, key: w.key});
/* Rough reading help for Azerbaijani, next to its audio: [English, Russian]. */
const MAP = [{c: "j", ç: "ch", ş: "sh", x: "kh", q: "g", ğ: "gh", ə: "a", ı: "i", j: "zh"},
  {a: "а", b: "б", c: "дж", ç: "ч", d: "д", e: "е", ə: "я", f: "ф", g: "г", ğ: "г", h: "х", x: "х", ı: "ы", i: "и", j: "ж", k: "к", q: "г", l: "л", m: "м", n: "н", o: "о", ö: "ё", p: "п", r: "р", s: "с", ş: "ш", t: "т", u: "у", ü: "ю", v: "в", y: "й", z: "з"}];
function readAz(s) {
  const a = lower(s);
  const ru = [...a].map((c, i) => { const start = !i || !/[a-zçğıöşüə]/.test(a[i - 1]); return start && {ə: "э", e: "э", ö: "о", ü: "у"}[c] || (MAP[1][c] ?? c); }).join("");
  return [[...a].map(c => MAP[0][c] ?? c).join(""), ru.replace(/йа/g, "я").replace(/йя/g, "я").replace(/йо/g, "ё").replace(/йё/g, "ё").replace(/йу/g, "ю").replace(/йю/g, "ю").replace(/йе/g, "е")];
}
const qSpeak = w => ({k: "speak", day: w.day, tr: w.tr, az: w.az, m: w.m, a: w.tr});
const qPhrase = w => ({...qSentence(w, SAY, Math.random() < .5 ? "mean" : "catch")});
function speakRun(n) {
  const w = SAY.filter(x => x.day === n), h = HEARD.filter(x => x.day === n), old = x => x.day < n;
  return [...w.map(x => ({k: "word", tr: x.tr, m: x.m, az: x.az, both: 1})), ...shuffle(w).map(qPhrase),
    ...h.map(x => ({k: "word", tr: x.tr, m: x.m, az: x.az, heard: 1})), ...shuffle(w).map(qSpeak), ...shuffle(h).map(x => qHeard(x, 1)),
    // Older sentences come back, so that they stay ready to use.
    ...pick(SAY.filter(old), 1).map(qSpeak), ...pick(HEARD.filter(old), 1).map(x => qHeard(x, 1))];
}
const story = n => X.STORIES.find(s => s.n === n);
/* The steps of a day in order. Step 7 ("Speak today") opens the day, step 6 is the short story, before the final check. */
const steps = n => story(n) ? [7, 1, 2, 3, 4, 6, 5] : [7, 1, 2, 3, 4, 5];
const qTalk = x => x[1] === "c"
  ? {k: "reply", day: +x[0], sit: [x[2], x[3]], said: x[4], a: x[5], m: [x[6], x[7]], o: shuffle([x[5], x[8], x[9]])}
  : {k: "write", day: +x[0], sit: [x[2], x[3]], said: x[4], a: x[5].split(" / "), m: [x[6], x[7]], keys: x[8]};
const talks = (ns, n) => pick(lines(X.TALKS).filter(x => ns.includes(+x[0])), n).map(qTalk);
/* "ok"/"almost" matches a model, "keys" has the key words, "no" has not. */
function checkOwn(text, q) {
  const r = q.a.map(m => check(text, m));
  if (r.includes("ok")) return "ok";
  if (r.includes("almost")) return "almost";
  const p = plain(text);
  return p && q.keys.split(",").every(k => k.split("~").some(a => p.includes(a))) ? "keys" : "no";
}
/* Azerbaijani: "to" Turkish word -> Azerbaijani, "from" Azerbaijani -> Turkish, "trap" false friend. */
function azPairs(list, pool, n) {
  return pick(list.filter(w => norm(w.az) !== norm(w.tr)), n).map((w, i) => {
    const back = i % 3 === 2, f = back ? "tr" : "az", out = [w];
    for (const x of shuffle(pool)) if (out.length < 3 && !out.some(o => norm(o.tr) === norm(x.tr) || norm(o.az) === norm(x.az) || o.m[0] === x.m[0] || o.m[1] === x.m[1])) out.push(x);
    return {k: back ? "azfrom" : "azto", s: back ? w.az : w.tr, a: w[f], m: w.m, o: shuffle(out.map(x => x[f]))};
  });
}
function azQuiz() {
  const w = lines(X.AZ.words).map(([tr, az, en, ru]) => ({tr, az, m: [en, ru]})), f = lines(X.AZ.friends).map(([s, t, a]) => ({s: s.split(" / ").pop(), t: t.split("~"), a: a.split("~")}));
  const trap = pick(f, 4).map(x => ({k: "aztrap", s: x.s, a: x.a, o: shuffle([x.a, x.t, pick(f.filter(y => y.a[0] !== x.a[0] && y.a[0] !== x.t[0]), 1)[0].a]), why: [`In Turkish it means: ${x.t[0]}.`, `В турецком это: ${x.t[1]}.`]}));
  return shuffle([...azPairs(w, w, 8), ...trap]);
}
function storyRun(s) {
  const l = lines(s.l).map(([tr, en, ru]) => ({tr, m: [en, ru], day: s.n})), [a] = shuffle(l), o = pick(l.filter(orderable), 1);
  return [...split(l, 3).map(x => ({k: "story", h: s.t, l: x})), ...lines(s.q).map(q => ({k: "read", day: s.n, tr: q[0], a: q[1], o: shuffle(q.slice(1, 4)), m: [q[4], q[5]]})), qSentence(a, l, "catch"), ...o.map(qOrder)];
}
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
/* The way of one new word: guess, see it if unknown, then recall it with help, then without, with other words in between.
   A miss sends the word back to the first rung, so nobody leaves the step without having recalled every word alone.
   With extra memory help there is one more, easier rung and the word returns sooner. */
const qGuess = w => ({...qMean(w, WORDS), k: "guess", st: "guess"});
const RUNG = {pick: w => (Math.random() < .5 ? qHear : qMean)(w, WORDS), tip: w => ({...qType(w), tip: 1}), free: (w, known) => !known && qCloze(w) || qType(w)};
function climb(q, good, help) {
  const w = ITEMS[q.tr].w, way = help ? ["pick", "tip", "free"] : ["tip", "free"];
  const to = (st, gap, more) => ({gap, q: {...RUNG[st](w, more?.known), st, miss: q.miss, known: q.known, ...more}});
  if (q.st === "guess") return good ? to("free", 3, {known: 1}) : to(way[0], help ? 1 : 2);
  if (!good) return to(way[0], 2, {miss: 1, known: 0});
  return q.st === "free" ? null : to(way[way.indexOf(q.st) + 1], help ? 3 : 5);
}
/* How well this person remembers (share of right review answers) sets how fast the gaps grow. The aim is about 9 of 10. */
const recall = hist => { const h = hist.slice(-60); return (h.reduce((a, b) => a + b, 0) + 9) / (h.length + 10); };
const pace = (hist, help) => { const x = recall(hist); return (x > .95 ? 1.15 : x >= .87 ? 1 : x >= .8 ? .8 : x >= .7 ? .65 : .5) * (help ? .75 : 1); };
/* Role-play: you hear one person's line and say the answer of the other from memory. */
const roles = (l, max) => l.map((x, i) => i && l[i - 1].who !== x.who && {k: "speak", day: x.day, tr: x.tr, m: x.m, a: x.tr, said: l[i - 1].tr, role: 1}).filter(x => x && x.said).filter((x, i, a) => a.length <= max || i % 2 === 0).slice(0, max);
function guide(day, days, part) {
  const all = wordsOf(days.filter(d => d.n <= Math.max(day.n, 2))), said = sentencesOf(day), out = [];
  if (part <= 2) {
    const w = wordsOf([day]), half = Math.ceil(w.length / 2), mine = part === 1 ? w.slice(0, half) : w.slice(half);
    // Every word starts with a guess. The rest of the way is built while learning, see climb().
    out.push(...mine.map(qGuess));
    // Words are for speaking: the step ends with two sentences said aloud that use the new words.
    const seen = new Set(), use = mine.map(example).filter(s => s && s.tr.split(" ").length < 7 && !seen.has(s.tr) && seen.add(s.tr));
    out.push(...pick(use, 2).map(s => ({...qSpeak(s), day: day.n})));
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
    out.push(...lines(day.quiz).map((l, i) => ({...qGap(l, day.n), key: `g:${day.n}.${i}`})).filter(asked));
  }
  if (part === 4) {
    const l = lines(day.dialog.l).map(([who, tr, en, ru]) => ({who, tr, m: [en, ru], day: day.n}));
    const [a, b] = shuffle(l);
    out.push({k: "chat", h: day.dialog.t, l}, qSentence(a, l, "mean"), qSentence(b, l, "catch"), ...roles(l, 3));
    out.push(...pick(l.filter(orderable), 1).map(qOrder), ...lines(X.TALKS).filter(x => +x[0] === day.n).map(qTalk), {k: "note", p: day.az}, ...azPairs(wordsOf([day]), all, 2));
  }
  if (part === 7) return speakRun(day.n);
  if (part === 6) return storyRun(story(day.n));
  return part === 5 ? lesson(day, days) : out;
}

/* Finding the right first day. Each level asks four things from its days; the first level with fewer than three right is the place to start. */
const LEVELS = [[1, 2], [3, 4], [5, 7], [8, 10], [11, 14], [15, 18], [19, 22], [23, 26], [27, 29]];
function levelRun(days) {
  return LEVELS.flatMap(([a, b], lv) => {
    const mine = days.filter(d => d.n >= a && d.n <= b), [x, y, z] = pick(wordsOf(mine).filter(w => w.tr.length > 2), 3);
    const gap = pick(mine.flatMap(d => lines(d.quiz).map(l => qGap(l, d.n))), 1)[0];
    return [qMean(x, WORDS), qHear(y, WORDS), gap, {...qType(z), tip: 1}].map(q => ({...q, lv}));
  });
}
/* Level run so far: null while going on, else the day to start with. */
function levelOf(asked, right, lv) { return right >= 3 ? (lv === LEVELS.length - 1 ? 30 : null) : asked - right > 1 ? LEVELS[lv][0] : null; }

/* Spaced repetition. Card: {i: days until the next look, e: how fast that grows, n: times forgotten, d: "YYYY-MM-DD" when due}.
   Right answers stretch the gap: 1 day, 4 days, then e times longer each time, up to a year.
   Items that are forgotten often get a smaller e, so they return more often than easy ones. */
const GAP = [0, 1, 3, 7, 14, 30, 60], YEAR = 365;
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const plus = (now, n) => { const d = new Date(now); d.setDate(d.getDate() + n); return iso(d); };
const daysTo = (from, to) => Math.round((Date.parse(to) - Date.parse(from)) / 864e5);
/* Cards from the first version only had a box number b. */
const card = c => ({i: c.i ?? GAP[c.b] ?? 0, e: c.e ?? 2.5, n: c.n ?? 0, d: c.d});
function grade(old, right, now = new Date(), rnd = Math.random, speed = 1) {
  if (!old) return {i: right ? 1 : 0, e: 2.5, n: 0, d: plus(now, right ? 1 : 0)};
  const c = card(old);
  if (!right) { const i = c.i >= 20 ? 3 : 1; return {i, e: Math.max(1.4, +(c.e - 0.2).toFixed(2)), n: c.n + 1, d: plus(now, i)}; }
  // An item remembered long after its date has proved a longer gap.
  const kept = c.i + Math.max(0, daysTo(c.d, iso(now)));
  let i = kept < 1 ? 1 : kept < 4 ? Math.max(kept + 1, Math.min(4, 4 * speed)) : kept * Math.max(1.25, c.e * speed);
  if (i > 4) i *= 0.92 + rnd() * 0.16; // spreads out words that were learnt on the same day
  i = Math.min(YEAR, Math.round(i));
  return {i, e: Math.min(3, +(c.e + 0.05).toFixed(2)), n: c.n, d: plus(now, i)};
}
/* Most at risk first: how late an item is compared with its gap. */
const due = (cards, now = new Date()) => { const t = iso(now), late = k => { const c = card(cards[k]); return (daysTo(c.d, t) + 1) / (c.i + 1); }; return Object.keys(cards).filter(k => cards[k].d <= t).sort((a, b) => late(b) - late(a)); };
/* 0 new, 1 settling (a week), 2 firm (a month), 3 long-term (four months and more) */
const strength = c => { const i = card(c).i; return i < 7 ? 0 : i < 30 ? 1 : i < 120 ? 2 : 3; };

const api = {lines, norm, check, spoken, levelRun, levelOf, shuffle, pick, wordsOf, synonym, sentencesOf, orderable, lesson, guide, setup, readAz, climb, recall, pace, ask, example, steps, talks, checkOwn, azQuiz, PARTS, CARDS, qMean, qHear, qType, grade, card, strength, due, iso, item: k => ITEMS[k]};
if (typeof module !== "undefined" && module.exports) module.exports = api; else root.Learn = api;
})(typeof window !== "undefined" ? window : globalThis);
