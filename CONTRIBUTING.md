# Contributing to Creator OS

Thanks for helping creators. Small, focused PRs merge fastest.

## Ground rules
- No build step, no new dependencies without discussion in an issue first.
- One module per file; keep logic pure and DOM wiring in `js/app.js`.
- Match the existing style: vanilla JS (ES5-compatible where easy), glass design tokens from `css/styles.css`.
- Test by opening `index.html` and using the module you touched. Run `node --check` on changed JS files.

## Good first issues
- Add curiosity words (any language) to `js/modules/hook.js`
- Add more feed sizes to `js/modules/thumbnail.js`
- Improve accessibility (aria labels, focus states)
- Translations

## PR checklist
- [ ] Works by opening `index.html` directly
- [ ] `node --check` passes on changed JS
- [ ] README/docs updated if behaviour changed
