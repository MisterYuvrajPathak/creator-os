<p align="center"><img src="banner.svg" alt="Creator OS — free YouTube creator tools dashboard" width="100%"/></p>

<p align="center">
  <img src="https://img.shields.io/badge/modules-6-2563eb?style=for-the-badge" alt="6 modules"/>
  <img src="https://img.shields.io/badge/no_build_step-vanilla_JS-7c3aed?style=for-the-badge" alt="Vanilla JS"/>
  <img src="https://img.shields.io/badge/license-MIT-059669?style=for-the-badge" alt="MIT"/>
  <img src="https://img.shields.io/badge/privacy-runs_locally-0ea5e9?style=for-the-badge" alt="Runs locally"/>
</p>

# Creator OS

**Free, open-source YouTube creator tools in one dashboard** — hook & title analyser, thumbnail text checker, AI prompt builder, caption & hashtag formatter, content calendar planner and script timer. No signup, no build step, no data leaves your browser.

> Built by a creator who needed every one of these tools daily, and got tired of opening six different websites.

## ✨ Features

| Module | What it does |
|---|---|
| 🪝 **Hook & Title Analyser** | Scores your title/hook on length, curiosity signals, numbers and clarity — with specific fixes |
| 🔍 **Thumbnail Text Checker** | Previews thumbnail text at real feed sizes (320×180 → 64×36) before you publish |
| 🤖 **AI Prompt Builder** | Role → Task → Context → Format → Constraints, one copy-paste prompt for ChatGPT / Claude / Gemini |
| ✍️ **Caption + Hashtag Formatter** | Cleans messy captions, dedupes hashtags, checks Instagram limits |
| 🗓️ **Content Calendar** | Plan ideas by niche, date and status (Idea → Published), saved locally, JSON export |
| ⏱️ **Script Timer** | Words → speaking seconds at Hinglish pace, per-section timing, Shorts/Reels verdict |

## 🚀 Quick start

```bash
git clone https://github.com/MisterYuvrajPathak/creator-os.git
cd creator-os
open index.html   # that's it — no install, no build
```

Or just open `index.html` in any modern browser.

## 📸 Screenshots

<!-- Add screenshots here: assets/screenshot-hook.png, assets/screenshot-calendar.png -->
*Screenshots coming with the first release — the UI is light glassmorphism, blue/violet, rounded cards.*

## 🏗️ Architecture

Vanilla HTML/CSS/JS, deliberately. No framework, no bundler — the whole app is readable in one sitting and deploys anywhere static files live.

```
creator-os/
├── index.html            # semantic markup, SEO meta, module panels
├── css/styles.css        # glassmorphism design system
├── js/
│   ├── app.js            # tab routing + module wiring
│   └── modules/
│       ├── hook.js       # hook & title scoring
│       ├── thumbnail.js  # feed-size previews
│       ├── prompt.js     # 5-part prompt builder
│       ├── caption.js    # caption/hashtag formatting
│       ├── calendar.js   # localStorage calendar + export
│       └── timer.js      # script speaking-time
└── docs/                 # getting started + architecture notes
```

Each module is a small IIFE exposing one function on `window.CreatorOS` — independently testable, zero coupling. See [docs/architecture.md](docs/architecture.md).

## 🗺️ Roadmap

- [ ] Dark mode
- [ ] Title A/B comparison mode
- [ ] Thumbnail image upload preview (not just text)
- [ ] Calendar: drag-to-reschedule, weekly view
- [ ] Export calendar to CSV / Google Sheets
- [ ] Hindi UI toggle

## 🤝 Contributing

Issues and PRs welcome — see [CONTRIBUTING.md](CONTRIBUTING.md). Good first contributions: new curiosity words for the hook analyser, extra feed sizes, translations.

## 👤 Author

**Yuvraj Pathak** — independent developer, Lucknow, India.
[GitHub](https://github.com/MisterYuvrajPathak)

## 📄 License

[MIT](LICENSE) — use it, fork it, ship your videos.
