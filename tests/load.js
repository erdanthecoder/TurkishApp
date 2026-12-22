// Loads the browser data files in Node.
const path = require("path");
module.exports = function () {
  const days = [];
  global.window = global.window || {};
  global.DAY = d => days.push(d);
  for (const f of ["week1", "week2", "week3", "week4", "week5", "extra", "practice"]) require(path.join(__dirname, "../data", f + ".js"));
  const lines = s => (s || "").trim().split("\n").filter(Boolean).map(l => l.split("|"));
  return {days, lines, PHRASES: window.PHRASES, TENSES: window.TENSES, AZ: window.AZ, TALKS: window.TALKS, STORIES: window.STORIES, SPEAK: window.SPEAK, HEAR: window.HEAR};
};
