/* Azerbaijani verb conjugator. Works in the browser (window.Verbs) and in Node (tests).
   A question has the same form as a statement, only the voice rises, so there is no separate question form. */
(function (root) {
const V = "aıoueəiöü", BACK = "aıou";
const PERSONS = ["mən", "sən", "o", "biz", "siz", "onlar"];
const last = s => { for (let i = s.length - 1; i >= 0; i--) if (V.includes(s[i])) return s[i]; return "ə"; };
const A = s => BACK.includes(last(s)) ? "a" : "ə";
const I = s => ({a: "ı", ı: "ı", o: "u", u: "u", e: "i", ə: "i", i: "i", ö: "ü", ü: "ü"})[last(s)];
const endsV = s => V.includes(s[s.length - 1]);
const syl = s => [...s].filter(c => V.includes(c)).length;
/* Adds a suffix written with A (a/ə), I (ı/i/u/ü), K (q after a back vowel, else k), G (ğ/y) and (y) (only after a vowel). */
function add(s, suf) {
  if (suf.startsWith("(y)")) { suf = suf.slice(3); if (endsV(s)) s += "y"; }
  for (const c of suf) s += c === "A" ? A(s) : c === "I" ? I(s) : c === "K" ? (BACK.includes(last(s)) ? "q" : "k") : c === "G" ? (BACK.includes(last(s)) ? "ğ" : "y") : c;
  return s;
}
/* t becomes d before a vowel: get-, et- and longer stems in -t (eşit-, unut-, öyrət-), but not yat-, sat-, tut-. */
const soft = s => s === "get" || s === "et" || (s.endsWith("t") && syl(s) > 1) ? s.slice(0, -1) + "d" : s;
function parts(verb) {
  const w = verb.split(" "), v = w.pop();
  return {pre: w.length ? w.join(" ") + " " : "", s: v.replace(/m(aq|ək)$/, "")};
}
/* Personal endings after a consonant or a vowel, and the short ones of the past and of "if". */
const LONG = ["(y)Am", "sAn", "", "(y)IK", "sInIz", "lAr"], SHORT = ["m", "n", "", "K", "nIz", "lAr"];

/* tense: pres past perf fut aor can must cond prog let · mode: pos neg */
function conjugate(verb, tense, p, mode = "pos") {
  const {pre, s} = parts(verb), neg = mode === "neg", no = add(s, "mA"), so = soft(s);
  const long = b => add(b, LONG[p]), short = b => add(b, SHORT[p]);
  const now = neg ? add(s, "mIr") : add(so, "(y)Ir");
  let r;
  switch (tense) {
    case "pres": r = long(now); break;
    case "past": r = short(add(neg ? no : s, "dI")); break;
    case "perf": {
      const b = neg ? no : s;
      if (p === 2 || p === 5) { r = neg ? add(no, "yIb") : add(so, "(y)Ib"); if (p === 5) r = add(r, "lAr"); }
      // Before s the ş of the ending drops: gəlmisən.
      else r = p === 1 || p === 4 ? add(add(b, "mI"), LONG[p]) : long(add(b, "mIş"));
      break;
    }
    case "fut": {
      const b = add(neg ? no : so, "(y)AcA");
      r = p === 0 || p === 3 ? add(b, "G") + (p === 0 ? A(b) + "m" : I(b) + (BACK.includes(last(b)) ? "q" : "k")) : add(add(b, "K"), LONG[p]); break;
    }
    case "aor": r = !neg ? long(add(so, "(y)Ar")) : p === 0 || p === 3 ? long(no + "r") : long(no + "z"); break;
    case "can": r = add(so, "(y)A") + " " + conjugate("bilmək", "pres", p, mode); break;
    case "must": { const b = add(neg ? no : s, "mAlI"); r = p === 2 ? add(b, "dIr") : p === 5 ? add(b, "dIrlAr") : p === 0 ? b + "y" + A(b) + "m" : p === 3 ? b + "y" + I(b) + (BACK.includes(last(b)) ? "q" : "k") : long(b); break; }
    case "cond": r = short(add(neg ? no : s, "sA")); break;
    case "prog": r = p === 5 ? add(add(now, "dI"), "lAr") : short(add(now, "dI")); break;
    case "let": {
      const b = neg ? no : so, y = endsV(b) ? b + "y" : b;
      r = [y + I(b) + "m", neg ? no : s, add(neg ? no : s, "sIn"), add(y, "AK"), y + I(b) + "n", add(add(neg ? no : s, "sIn"), "lAr")][p]; break;
    }
    default: throw new Error("unknown tense " + tense);
  }
  return pre + r;
}
const api = {conjugate, PERSONS};
if (typeof module !== "undefined" && module.exports) module.exports = api; else root.Verbs = api;
})(typeof window !== "undefined" ? window : globalThis);
