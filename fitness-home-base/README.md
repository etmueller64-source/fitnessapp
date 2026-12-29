# Fitness home base

A workout, food and progress tracker that runs in the browser and installs on a phone.

## Put it online

1. On GitHub, create a new **public** repository, for example `fitness-home-base`. GitHub Pages is free for public repositories.
2. Choose **uploading an existing file**, drag in every file from this folder, and commit.
3. Go to **Settings > Pages**. Under **Branch**, pick `main` and `/ (root)`, then **Save**.
4. After a minute or two the app is at `https://YOUR-USERNAME.github.io/fitness-home-base/`.

## Install it on a phone

- **iPhone:** open the address in Safari, tap Share, then **Add to Home Screen**.
- **Android:** open it in Chrome, tap the menu, then **Add to Home screen** or **Install app**.

Install it before you start logging: on iPhone, the Safari page and the installed app keep separate data.

## Meal photos

In the app, open **Profile > Meal AI** and paste a free Gemini key from https://aistudio.google.com/apikey. The key is stored only on that device. Never put a key in these files, because a public repository can be read by anyone.

## Your data

Entries are saved on the device you use, not on GitHub, and don't sync between devices. **Profile > Settings > Download backup** saves a copy, and **Restore a backup** loads it on another device.

## Files

| File | What it does |
|---|---|
| `index.html` | Page and styles |
| `app.js` | Screens and logic |
| `splash.js` | Loading screen and its quotes |
| `exercises.js` | Exercise list and diagrams |
| `platform.js` | Saving, meal photo reading, settings |
| `sw.js`, `manifest.webmanifest`, `icon-*.png` | Installing and offline use |
