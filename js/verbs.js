/* Turkish verb conjugator. Works in the browser (window.Verbs) and in Node (tests). */
(function (root) {
const V = "aıoueiöü", HARD = "fstkçşhp";
const PERSONS = ["ben", "sen", "o", "biz", "siz", "onlar"];
const last = s => { for (let i = s.length - 1; i >= 0; i--) if (V.includes(s[i])) return s[i]; return "e"; };
const A = s => "aıou".includes(last(s)) ? "a" : "e";
const I = s => ({a: "ı", ı: "ı", o: "u", u: "u", e: "i", i: "i", ö: "ü", ü: "ü"})[last(s)];
const endsV = s => V.includes(s[s.length - 1]);
/* Add a suffix written with A, I (harmony), D (d/t) and (y) (only after a vowel). */
function add(s, suf) {
  let y = suf.startsWith("(y)");
  if (y) { suf = suf.slice(3); if (endsV(s)) s += "y"; }
  for (const c of suf) s += c === "A" ? A(s) : c === "I" ? I(s) : c === "D" ? (HARD.includes(s[s.length - 1]) ? "t" : "d") : c;
  return s;
}
/* t becomes d before a vowel: git-, et- and the one-word compounds of etmek (kaybetmek), but not öğretmek or üretmek. */
const SOFT = {git: "gid", et: "ed", tat: "tad", güt: "güd"};
for (const x of ["kayb", "kayd", "aff", "hiss", "seyr", "redd", "hall", "keşf", "emr", "sabr", "bahs", "fark", "zann", "nakl", "vad", "şükr", "haps", "feth", "mahv", "terk", "akd", "azm", "defn", "zikr", "katl", "küfr", "resm", "devr", "neşr", "def"]) SOFT[x + "et"] = x + "ed";
const IR = ["al", "bil", "bul", "dur", "gel", "gör", "kal", "ol", "öl", "san", "var", "ver", "vur"];
const syl = s => [...s].filter(c => V.includes(c)).length;

function parts(verb) {
  const w = verb.split(" "), v = w.pop();
  return {pre: w.length ? w.join(" ") + " " : "", s: v.replace(/m[ae]k$/, "")};
}
/* Stem as it looks before a suffix that begins with a vowel or y. */
function before(s) {
  if (SOFT[s]) return SOFT[s];
  if (s === "de" || s === "ye") return s[0] + "i";
  return s;
}
function present(s) {
  if (s === "de" || s === "ye") return s[0] + "iyor";
  if (endsV(s)) {
    if (!"ae".includes(s[s.length - 1])) return s + "yor";
    s = s.slice(0, -1);
    return s + I(s) + "yor";
  }
  s = SOFT[s] || s;
  return s + I(s) + "yor";
}
function aorist(s) {
  if (endsV(s)) return s + "r";
  if (SOFT[s] || s === "vazgeç" || (syl(s) === 1 && !IR.includes(s))) return add(SOFT[s] || s, "Ar");
  return add(s, "Ir");
}
const Z = ["(y)Im", "sIn", "", "(y)Iz", "sInIz", "lAr"], K = ["m", "n", "", "k", "nIz", "lAr"];

/* tense: pres past mis fut aor prog used can must cond · mode: pos neg q nq */
function conjugate(verb, tense, p, mode = "pos") {
  const {pre, s} = parts(verb), neg = mode[0] === "n", q = mode.endsWith("q");
  const nego = add(s, "mA");
  let b;
  const z = b => {
    if (q) return p === 5 ? add(b, "lAr") + " " + "m" + I(add(b, "lAr")) : b + " " + add("m" + I(b), Z[p]);
    return add(b, Z[p]);
  };
  const k = b => {
    const f = add(b, K[p]);
    return q ? f + " m" + I(f) : f;
  };
  const past = b => { // b + (y)DI for compound tenses
    if (q) return p === 5 ? add(b, "lAr") + " " + add("m" + I(add(b, "lAr")), "ydI") : b + " " + add(add("m" + I(b), "ydI"), K[p]);
    return p === 5 ? add(add(b, "lAr"), "DI") : add(add(b, "DI"), K[p]);
  };
  const aorNeg = n => q ? z(n + "z") : p === 0 ? n + "m" : p === 3 ? add(n, "(y)Iz") : add(n + "z", Z[p]);
  const canPos = () => add(before(s), "(y)Abil") + "ir", canNeg = () => add(before(s), "(y)AmA");
  let r;
  switch (tense) {
    case "pres": r = z(neg ? s + "m" + I(s) + "yor" : present(s)); break;
    case "past": r = k(add(neg ? nego : s, "DI")); break;
    case "mis": r = z(add(neg ? nego : s, "mIş")); break;
    case "fut":
      b = add(neg ? nego : before(s), "(y)AcAk");
      r = !q && (p === 0 || p === 3) ? add(b.slice(0, -1) + "ğ", Z[p]) : z(b); break;
    case "aor": r = neg ? aorNeg(nego) : z(aorist(s)); break;
    case "can": r = neg ? aorNeg(canNeg()) : z(canPos()); break;
    case "must": r = z(add(neg ? nego : s, "mAlI")); break;
    case "prog": r = past(neg ? s + "m" + I(s) + "yor" : present(s)); break;
    case "used": r = past(neg ? nego + "z" : aorist(s)); break;
    case "cond":
      if (q) return null;
      b = neg ? nego + "z" : aorist(s);
      r = p === 5 ? add(add(b, "lAr"), "sA") : add(add(b, "sA"), K[p]); break;
    default: throw new Error("unknown tense " + tense);
  }
  return pre + r;
}
const api = {conjugate, PERSONS};
if (typeof module !== "undefined" && module.exports) module.exports = api; else root.Verbs = api;
})(typeof window !== "undefined" ? window : globalThis);
