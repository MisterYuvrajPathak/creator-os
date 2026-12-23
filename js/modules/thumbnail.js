/* Thumbnail text checker: real feed-size previews. */
(function () {
  var SIZES = [[320, 180, "Desktop feed"], [168, 94, "Mobile feed"],
               [120, 68, "Sidebar / suggested"], [64, 36, "Tiny — worst case"]];
  function render(text, container) {
    text = (text || "YOUR TEXT").trim() || "YOUR TEXT";
    container.innerHTML = SIZES.map(function (s) {
      var w = s[0], h = s[1], label = s[2];
      var fs = Math.max(6, Math.min(h * 0.34, (w * 1.7) / Math.max(text.length, 1)));
      return '<div class="size-card"><div class="thumb" style="width:' + w + 'px;height:' + h +
        'px;font-size:' + fs + 'px">' + text.replace(/</g, "&lt;") + '</div><p>' + label +
        " · " + w + "×" + h + "</p></div>";
    }).join("");
    var words = text.split(/\s+/).length;
    return words <= 4
      ? "✅ Good: " + words + " words. Short text survives small sizes."
      : "⚠️ " + words + " words is a lot. Aim for 2–4 big words — the title carries the rest.";
  }
  window.CreatorOS = window.CreatorOS || {};
  window.CreatorOS.renderThumbnail = render;
})();
