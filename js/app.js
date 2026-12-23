/* Creator OS — app wiring: tabs + module bindings. */
(function () {
  var OS = window.CreatorOS;
  var $ = function (id) { return document.getElementById(id); };

  document.querySelectorAll(".nav-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".nav-btn").forEach(function (b) { b.classList.remove("active"); });
      document.querySelectorAll(".panel").forEach(function (p) { p.classList.remove("active"); });
      btn.classList.add("active");
      $("tab-" + btn.dataset.tab).classList.add("active");
    });
  });

  $("hook-btn").addEventListener("click", function () {
    var r = OS.analyseHook($("hook-input").value);
    $("hook-result").innerHTML = '<div class="score">' + r.score + '/100</div>' +
      "<p><strong>" + r.verdict + "</strong></p><p>" + r.notes.join("<br>") + "</p>";
  });

  function thumb() {
    $("thumb-verdict").textContent = OS.renderThumbnail($("thumb-input").value, $("thumb-result"));
  }
  $("thumb-btn").addEventListener("click", thumb); thumb();

  function prompt() {
    $("prompt-result").textContent = OS.buildPrompt({
      role: $("p-role").value, task: $("p-task").value, context: $("p-ctx").value,
      format: $("p-fmt").value, constraints: $("p-con").value });
  }
  $("prompt-btn").addEventListener("click", prompt); prompt();
  $("prompt-copy").addEventListener("click", function () {
    navigator.clipboard.writeText($("prompt-result").textContent);
  });

  $("cap-btn").addEventListener("click", function () {
    var r = OS.formatCaption($("cap-input").value);
    $("cap-result").textContent = r.caption; $("cap-meta").textContent = r.meta;
  });
  $("cap-copy").addEventListener("click", function () {
    navigator.clipboard.writeText($("cap-result").textContent);
  });

  function renderCalendar() {
    var items = OS.calendar.load().slice().sort(function (a, b) {
      return (a.date || "9999") < (b.date || "9999") ? -1 : 1;
    });
    $("cal-list").innerHTML = items.map(function (i) {
      var opts = OS.calendar.STATUSES.map(function (s) {
        return '<option' + (s === i.status ? " selected" : "") + ">" + s + "</option>";
      }).join("");
      return "<li><span><strong>" + i.title.replace(/</g, "&lt;") + '</strong> <span class="badge">' +
        i.niche + "</span> " + (i.date || "") + '</span><span><select data-id="' + i.id + '">' + opts +
        '</select> <button data-del="' + i.id + '">✕</button></span></li>';
    }).join("") || "<li>No ideas yet — add your first one above.</li>";
    $("cal-list").querySelectorAll("select").forEach(function (sel) {
      sel.addEventListener("change", function () {
        OS.calendar.setStatus(Number(sel.dataset.id), sel.value); renderCalendar();
      });
    });
    $("cal-list").querySelectorAll("[data-del]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        OS.calendar.remove(Number(btn.dataset.del)); renderCalendar();
      });
    });
  }
  $("cal-add").addEventListener("click", function () {
    var title = $("cal-title").value.trim(); if (!title) return;
    OS.calendar.add({ title: title, niche: $("cal-niche").value, date: $("cal-date").value });
    $("cal-title").value = ""; renderCalendar();
  });
  $("cal-export").addEventListener("click", OS.calendar.exportJSON);
  renderCalendar();

  $("timer-btn").addEventListener("click", function () {
    var r = OS.timeScript($("timer-input").value, Number($("timer-pace").value) || 140);
    $("timer-result").innerHTML = '<div class="score">' + r.formatted + "</div>" +
      "<p>" + r.words + " words · <strong>" + r.verdict + "</strong></p><p>" +
      r.sections.join("<br>") + "</p>";
  });
})();
