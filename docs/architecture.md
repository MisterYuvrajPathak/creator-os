# Architecture

## Principles
- **Zero build step.** Clone → open → works. Contributors should never fight tooling to fix a typo.
- **One module, one file, one job.** Each tool is an IIFE in `js/modules/` exposing a single namespaced function on `window.CreatorOS`.
- **Pure logic, thin DOM.** Modules compute; `js/app.js` wires events and renders. Scoring/formatting functions take plain values and return plain objects, so they are unit-testable without a browser.

## Module contract
```js
window.CreatorOS.analyseHook(text)        // -> {score, words, signals, notes, verdict}
window.CreatorOS.renderThumbnail(text, el) // -> verdict string, renders previews
window.CreatorOS.buildPrompt(parts)        // -> prompt string
window.CreatorOS.formatCaption(raw)        // -> {caption, hashtags, meta}
window.CreatorOS.calendar                  // {load, add, setStatus, remove, exportJSON, STATUSES}
window.CreatorOS.timeScript(script, pace)  // -> {words, seconds, formatted, sections, verdict}
```

## Design system
Light glassmorphism: blue→violet gradients, translucent white cards, 28px radii, soft blue shadows, system font stack (Apple-like). Tokens live at the top of `css/styles.css`.

## Adding a module
1. Create `js/modules/your-tool.js` following the contract above.
2. Add a `<section class="panel">` + nav button in `index.html`.
3. Wire it in `js/app.js`.
4. Document it in the README features table.
