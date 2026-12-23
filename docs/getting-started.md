# Getting Started

## Run it
Open `index.html` in any modern browser. No server, no build step, no dependencies.

For local development with live reload, any static server works:

```bash
npx serve .
# or
python3 -m http.server 8000
```

## Use each module
1. **Hook Analyser** — paste a title, hit Analyse, fix what the notes flag.
2. **Thumbnail** — type thumbnail text, check the smallest preview first.
3. **Prompt Builder** — fill five boxes, copy, paste into your AI chat.
4. **Caption** — paste messy caption, format, copy.
5. **Calendar** — add ideas; status flows Idea → Scripted → Shot → Edited → Published. Data lives in `localStorage` under `creator-os-calendar-v1`; export JSON for backup.
6. **Script Timer** — paste script, adjust pace if you speak faster/slower than 140 wpm.

## Privacy
Everything runs locally. The calendar uses your browser's localStorage; nothing is sent anywhere.
