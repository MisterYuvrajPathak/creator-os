/* Content calendar planner: localStorage + JSON export. */
(function () {
  var KEY = "creator-os-calendar-v1";
  var STATUSES = ["Idea", "Scripted", "Shot", "Edited", "Published"];
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function save(items) { localStorage.setItem(KEY, JSON.stringify(items)); }
  function add(item) { var items = load(); item.id = Date.now(); item.status = "Idea"; items.push(item); save(items); return items; }
  function setStatus(id, status) {
    var items = load(); items.forEach(function (i) { if (i.id === id) i.status = status; }); save(items); return items;
  }
  function remove(id) { var items = load().filter(function (i) { return i.id !== id; }); save(items); return items; }
  function exportJSON() {
    var blob = new Blob([JSON.stringify(load(), null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "creator-os-calendar.json"; a.click();
    URL.revokeObjectURL(a.href);
  }
  window.CreatorOS = window.CreatorOS || {};
  window.CreatorOS.calendar = { load: load, add: add, setStatus: setStatus, remove: remove,
    exportJSON: exportJSON, STATUSES: STATUSES };
})();
