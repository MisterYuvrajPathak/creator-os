/* Hook & title analyser: length, curiosity signals, clarity. */
(function () {
  var CURIOSITY = ["secret", "hidden", "nobody", "stop", "never", "mistake", "wrong", "free",
    "band", "galti", "chhupa", "raaz", "kyu", "kaise", "ye", "abhi", "mat", "sirf"];
  function analyse(text) {
    text = (text || "").trim();
    var words = text ? text.split(/\s+/) : [];
    var lower = text.toLowerCase();
    var signals = CURIOSITY.filter(function (w) {
      return new RegExp("(^|\\s)" + w + "(\\s|!|\\?|$)").test(lower);
    });
    var hasNumber = /\d/.test(text);
    var hasQuestion = text.indexOf("?") !== -1;
    var capsRatio = text.replace(/[^A-Za-z]/g, "").length
      ? text.replace(/[^A-Z]/g, "").length / text.replace(/[^A-Za-z]/g, "").length : 0;
    var score = 0; var notes = [];
    if (words.length >= 3 && words.length <= 8) { score += 30; notes.push("✅ Length is in the sweet spot (3–8 words)."); }
    else if (words.length > 0) { score += 12; notes.push("⚠️ " + words.length + " words — aim for 3–8 so it reads in one glance."); }
    if (signals.length) { score += Math.min(30, signals.length * 12); notes.push("✅ Curiosity signals: " + signals.join(", ") + "."); }
    else notes.push("⚠️ No curiosity signal. Add a stake: secret, mistake, stop, hidden…");
    if (hasNumber) { score += 15; notes.push("✅ Number present — numbers stop thumbs."); }
    if (hasQuestion) { score += 10; notes.push("✅ Question opens a loop."); }
    if (capsRatio > 0.6 && words.length > 2) { score -= 10; notes.push("⚠️ Too much ALL CAPS reads as spam."); }
    else if (text) { score += 15; notes.push("✅ Clean casing."); }
    score = Math.max(0, Math.min(100, score));
    var verdict = score >= 75 ? "Strong. Ship it." : score >= 50 ? "Decent — sharpen one thing." : "Weak. Rewrite before shooting.";
    return { score: score, words: words.length, signals: signals, notes: notes, verdict: verdict };
  }
  window.CreatorOS = window.CreatorOS || {};
  window.CreatorOS.analyseHook = analyse;
})();
