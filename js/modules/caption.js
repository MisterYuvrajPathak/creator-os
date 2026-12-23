/* Caption + hashtag formatter: clean, dedupe, limits. */
(function () {
  function format(raw) {
    raw = raw || "";
    var tags = [];
    var seen = {};
    raw.replace(/#[\p{L}\p{N}_]+/gu, function (t) {
      var key = t.toLowerCase();
      if (!seen[key]) { seen[key] = true; tags.push(t); }
      return t;
    });
    var body = raw.replace(/#[\p{L}\p{N}_]+/gu, "")
      .replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
    var caption = body + (tags.length ? "\n\n" + tags.join(" ") : "");
    return {
      caption: caption, hashtags: tags,
      meta: caption.length + " characters · " + tags.length + " hashtags" +
        (tags.length > 30 ? " · ⚠️ Instagram allows max 30" : "") +
        (caption.length > 2200 ? " · ⚠️ over Instagram's 2,200 limit" : "")
    };
  }
  window.CreatorOS = window.CreatorOS || {};
  window.CreatorOS.formatCaption = format;
})();
