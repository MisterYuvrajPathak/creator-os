/* Script timer: words -> speaking seconds, per-paragraph split. */
(function () {
  function fmt(sec) {
    var m = Math.floor(sec / 60), s = Math.round(sec % 60);
    return m ? m + " min " + s + " sec" : s + " seconds";
  }
  function time(script, pace) {
    pace = pace || 140;
    var paras = (script || "").split(/\n+/).map(function (p) { return p.trim(); }).filter(Boolean);
    var totalWords = 0;
    var sections = paras.map(function (p, i) {
      var w = p.split(/\s+/).length; totalWords += w;
      return { index: i + 1, words: w, seconds: w / pace * 60 };
    });
    var totalSec = totalWords / pace * 60;
    return { words: totalWords, seconds: totalSec, formatted: fmt(totalSec),
      sections: sections.map(function (s) {
        return "Section " + s.index + ": " + s.words + " words · " + fmt(s.seconds);
      }),
      verdict: totalSec <= 60 ? "✅ Fits a Short/Reel (under 60s)."
        : totalSec <= 90 ? "⚠️ 60–90s: tight for Shorts, fine for a Reel."
        : "📺 Over 90s — long-form territory, or cut the script." };
  }
  window.CreatorOS = window.CreatorOS || {};
  window.CreatorOS.timeScript = time;
})();
