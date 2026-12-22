const test = require("node:test"), assert = require("node:assert");
const {conjugate: c, PERSONS} = require("../js/verbs.js"), {days, lines} = require("./load.js")();

// The hand-written person tables in the lessons must agree with the conjugator.
const TABLE = {8: "pres", 15: "past", 18: "fut", 19: "aor", 23: "can", 24: "must", 25: "mis", 26: "cond"};
test("lesson tables match the conjugator", () => {
  let n = 0;
  for (const d of days) for (const g of d.grammar) {
    const t = lines(g.t); if (!t.length || !(d.n in TABLE || d.n === 20)) continue;
    if (!t[0][0].startsWith("Person")) continue;
    t[0].slice(1).forEach((v, i) => {
      const neg = d.n === 20 || v.startsWith("not");
      const verb = v.startsWith("not") ? "gelmek" : v;
      t.slice(1).forEach((r, p) => { n++; assert.equal(c(verb, TABLE[d.n] || "aor", p, neg ? "neg" : "pos"), r[i + 1], `day ${d.n}`); });
    });
  }
  assert.ok(n >= 120, "checked " + n);
});
test("tricky forms", () => {
  for (const [v, t, p, m, want] of [
    ["gitmek", "pres", 0, "pos", "gidiyorum"], ["yemek", "pres", 0, "pos", "yiyorum"], ["demek", "fut", 2, "pos", "diyecek"],
    ["söylemek", "pres", 2, "pos", "söylüyor"], ["anlamak", "pres", 0, "neg", "anlamıyorum"], ["yürümek", "pres", 1, "pos", "yürüyorsun"],
    ["taşımak", "pres", 2, "pos", "taşıyor"], ["oynamak", "pres", 2, "pos", "oynuyor"], ["yemek", "pres", 0, "neg", "yemiyorum"],
    ["gelmek", "pres", 1, "q", "geliyor musun"], ["gelmek", "pres", 5, "q", "geliyorlar mı"], ["gelmek", "past", 1, "q", "geldin mi"],
    ["yapmak", "past", 3, "nq", "yapmadık mı"], ["gelmek", "fut", 0, "neg", "gelmeyeceğim"], ["okumak", "fut", 4, "q", "okuyacak mısınız"],
    ["yardım etmek", "aor", 4, "q", "yardım eder misiniz"], ["içmek", "aor", 0, "neg", "içmem"], ["yapmak", "aor", 3, "neg", "yapmayız"],
    ["gelmek", "aor", 1, "nq", "gelmez misin"], ["yapmak", "can", 0, "neg", "yapamam"], ["okumak", "can", 0, "pos", "okuyabilirim"],
    ["yemek", "can", 0, "neg", "yiyemem"], ["gitmek", "can", 0, "q", "gidebilir miyim"], ["gitmek", "must", 0, "neg", "gitmemeliyim"],
    ["gelmek", "mis", 0, "neg", "gelmemişim"], ["gelmek", "prog", 0, "pos", "geliyordum"], ["gelmek", "prog", 5, "pos", "geliyorlardı"],
    ["gelmek", "prog", 1, "q", "geliyor muydun"], ["koşmak", "used", 0, "pos", "koşardım"], ["yapmak", "used", 0, "neg", "yapmazdım"],
    ["çalışmak", "cond", 1, "neg", "çalışmazsan"], ["gelmek", "cond", 5, "pos", "gelirlerse"], ["bakmak", "past", 0, "pos", "baktım"],
    ["kaybetmek", "pres", 0, "pos", "kaybediyorum"], ["kaybetmek", "aor", 2, "pos", "kaybeder"], ["kaybetmek", "past", 0, "pos", "kaybettim"],
    ["vazgeçmek", "aor", 2, "pos", "vazgeçer"], ["hissetmek", "fut", 2, "pos", "hissedecek"], ["öğretmek", "pres", 0, "pos", "öğretiyorum"], ["öğretmek", "aor", 2, "pos", "öğretir"],
    ["gitmek", "past", 0, "pos", "gittim"], ["görmek", "past", 4, "pos", "gördünüz"], ["ağlamak", "aor", 2, "pos", "ağlar"],
  ]) assert.equal(c(v, t, p, m), want);
});
test("every course verb conjugates without crashing", () => {
  const verbs = days.flatMap(d => lines(d.words)).map(w => w[0]).filter(w => /m[ae]k$/.test(w) && w !== "ekmek");
  assert.ok(verbs.length > 80);
  for (const v of verbs) for (const t of ["pres", "past", "mis", "fut", "aor", "prog", "used", "can", "must", "cond"])
    PERSONS.forEach((_, p) => assert.match(c(v, t, p), /^[a-zçğıöşü ]+$/));
});
