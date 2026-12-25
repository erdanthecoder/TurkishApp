// Loads the browser data files in Node.
const path = require("path");
module.exports = function () {
  const days = [];
  global.window = global.window || {};
  global.DAY = d => days.push(d);
  global.COURSE = window.COURSE = days;
  for (const f of ["week1", "week2", "week3", "week4", "week5", "week6", "extra"]) { const p = path.join(__dirname, "../data", f + ".js"); delete require.cache[p]; require(p); }
  const lines = s => (s || "").trim().split("\n").filter(Boolean).map(l => l.split("|"));
  return {days, lines, TENSES: window.TENSES, TRAPS: window.TRAPS, TOPICS: window.TOPICS, SAMPLES: window.SAMPLES};
};
