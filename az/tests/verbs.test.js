const test = require("node:test"), assert = require("node:assert"), {conjugate: c} = require("../js/verbs.js");
test("known forms", () => {
  for (const [v, t, p, m, want] of [
    ["gəlmək", "pres", 0, "pos", "gəlirəm"], ["oxumaq", "pres", 3, "pos", "oxuyuruq"], ["getmək", "pres", 0, "pos", "gedirəm"], ["demək", "pres", 2, "pos", "deyir"], ["yatmaq", "pres", 0, "pos", "yatıram"], ["eşitmək", "pres", 0, "pos", "eşidirəm"], ["unutmaq", "pres", 0, "pos", "unuduram"],
    ["istəmək", "pres", 0, "neg", "istəmirəm"], ["getmək", "past", 0, "pos", "getdim"], ["almaq", "past", 3, "pos", "aldıq"], ["görmək", "past", 4, "pos", "gördünüz"], ["gəlmək", "past", 0, "neg", "gəlmədim"],
    ["gəlmək", "fut", 0, "pos", "gələcəyəm"], ["almaq", "fut", 0, "pos", "alacağam"], ["almaq", "fut", 1, "pos", "alacaqsan"], ["başlamaq", "fut", 3, "pos", "başlayacağıq"], ["gəlmək", "fut", 0, "neg", "gəlməyəcəyəm"],
    ["gəlmək", "perf", 0, "pos", "gəlmişəm"], ["gəlmək", "perf", 1, "pos", "gəlmisən"], ["getmək", "perf", 2, "pos", "gedib"], ["oxumaq", "perf", 2, "neg", "oxumayıb"], ["olmaq", "perf", 4, "pos", "olmusunuz"],
    ["gəlmək", "aor", 2, "neg", "gəlməz"], ["gəlmək", "aor", 0, "neg", "gəlmərəm"], ["yemək", "aor", 2, "pos", "yeyər"], ["getmək", "can", 0, "neg", "gedə bilmirəm"], ["oxumaq", "can", 1, "pos", "oxuya bilirsən"],
    ["almaq", "must", 0, "pos", "almalıyam"], ["getmək", "must", 2, "pos", "getməlidir"], ["unutmaq", "must", 1, "neg", "unutmamalısan"], ["gəlmək", "cond", 3, "neg", "gəlməsək"], ["olmaq", "cond", 2, "pos", "olsa"],
    ["getmək", "prog", 0, "pos", "gedirdim"], ["yaşamaq", "prog", 5, "pos", "yaşayırdılar"], ["getmək", "let", 3, "pos", "gedək"], ["gözləmək", "let", 4, "pos", "gözləyin"], ["demək", "let", 4, "neg", "deməyin"], ["kömək etmək", "pres", 0, "pos", "kömək edirəm"], ["öyrətmək", "past", 2, "pos", "öyrətdi"],
  ]) assert.equal(c(v, t, p, m), want);
});
