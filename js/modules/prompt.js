/* AI prompt builder: Role → Task → Context → Format → Constraints. */
(function () {
  function build(parts) {
    return "Act as " + parts.role + ".\n\nTask: " + parts.task +
      "\n\nContext: " + parts.context + "\n\nFormat: " + parts.format +
      "\n\nConstraints: " + parts.constraints +
      "\n\nBefore answering, ask me anything important that is missing. Then give the final answer only.";
  }
  window.CreatorOS = window.CreatorOS || {};
  window.CreatorOS.buildPrompt = build;
})();
