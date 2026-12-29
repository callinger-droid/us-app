# Us App — Session Kickoff

## Quick Context

This is a conversation card PWA: it began as a couples app and now also deals for first dates, friends and groups. Single-file app (`index.html`), no framework, no build step. Everything is in one HTML file with embedded CSS and JS.

## Before You Start

1. Read `docs/PROJECT_STATE.md` for full architecture, file structure, and mechanics
2. Read `docs/NEXT_STEPS.md` for the open work, including the decisions to ask the owner about (whether the repository stays public, and where suggested questions and votes should go). `brainstorm.md` holds the owner's ideas; `docs/COMPETITORS.md` their notes on similar apps
3. The app was originally exported from Claude's mobile app — watch for formatting artifacts if the user pastes new content (en-dashes instead of `--`, curly/smart quotes in code, markdown fences in HTML)
4. All app state lives in localStorage — there is no backend. Changing its shape means handling existing data (`SCHEMA_VERSION`, `migrate()`, backup import)
5. If you change the fonts `<link>` in `index.html`, change `FONT_CSS` in `sw.js` to match
6. Features live in marked blocks (`▼ name:` … `▲ name:`) and talk to the app through `on()` / `emit()` and `getPref()` / `setPref()`. Keep a feature's code in its own blocks

## Current Status

- GitHub repo (`origin`) set up; pushing to `main` deploys to GitHub Pages. Uncommitted changes are not live (`git status`)
- Home asks who is here (Two of us, First date, Friends, Group · 3+, Not sure yet). The mode decides which cards fit and how a sitting runs
- A **sitting** is 6 or 8 cards, light to deep, with Next / Keep and an end screen. "15 questions to really know someone" is a fixed sequence with its own button
- The swipe deck is **Browse**, reached from the Home screen, and shows the cards that fit the mode
- 335 base questions, all tagged for depth and audience, + 99 cards written for first dates, friends and groups + AI-generated + the user's own
- Built in late December 2026 as first versions, tested in headless Chrome only: **Drive** (hands-free, reads aloud, car buttons), **sound and sparkle**, **time together** and the "Phones down" start, **goated** cards, **write your own question**
- Love / skip for now / not for us, with undo; rounds reset per category
- Loved screen (open, remove, share), personal settings, backup export/import
- AI generation has a "Generate questions now" button and one retry; still not tried with a live key
- PWA with manifest, service worker (network-first app page), icons; reloads itself when reopened after an hour
- Not yet tested on a real iPhone, in a car, or with a live API key (see Known Issues)

## User Notes

- The people who use and test the app are not developers. Keep terminal instructions copy-paste simple.
- Local testing is `python3 -m http.server 8888`, run from the project folder (its location varies by computer)
- The shareable link is GitHub Pages: repo > Settings > Pages
- The repository is public. Do not write names or personal details into these notes
- Commit with the GitHub no-reply email (`git config user.email` in this repo), never a real address
