# Us App — Session Kickoff

## Quick Context

This is a conversation card PWA: it began as a couples app and now also deals for first dates, friends and groups. Single-file app (`index.html`), no framework, no build step. Everything is in one HTML file with embedded CSS and JS.

## Before You Start

1. Read `docs/PROJECT_STATE.md` for full architecture, file structure, and mechanics
2. Read `docs/NEXT_STEPS.md` for the open work, including the decisions to ask the owner about (whether the repository stays public) and the backend, which is hosted but has not been used from a phone. `brainstorm.md` holds the owner's ideas; `docs/COMPETITORS.md` their notes on similar apps
3. The app was originally exported from Claude's mobile app — watch for formatting artifacts if the user pastes new content (en-dashes instead of `--`, curly/smart quotes in code, markdown fences in HTML)
4. A phone's state lives in localStorage. Changing its shape means handling existing data (`SCHEMA_VERSION`, `migrate()`, backup import). The optional backend in `backend/` only counts loved cards and collects suggested questions; read `backend/README.md` before touching it
5. If you change the fonts `<link>` in `index.html`, change `FONT_CSS` in `sw.js` to match
6. Features live in marked blocks (`▼ name:` … `▲ name:`) and talk to the app through `on()` / `emit()` and `getPref()` / `setPref()`. Keep a feature's code in its own blocks

## Current Status

- GitHub repo (`origin`) set up; pushing to `main` deploys to GitHub Pages. Uncommitted changes are not live (`git status`)
- Home asks three one-tap questions: who's here, what two people are to each other (or how well a few know each other), and what kind of night. The first two give the mode (which cards fit), the third the mood (how deep a sitting goes; Spicy, for a long-term relationship, dating or two who have not decided, deals only Spicy cards). "Quick start", at the top of Home, deals six random questions with nothing asked
- A **sitting** is 6 cards, light to deep, plus a closing card, with Next / Keep and an end screen that offers **Keep going** (three more, plus a closer if one is left; not from the start). "15 questions to really get to know someone" is a fixed sequence with its own button
- The swipe deck is **Browse**, reached from the Home screen, and shows the cards that fit the mode
- 395 base questions, all tagged for depth and audience, + 131 cards written for first dates, friends and groups (and the 15 questions) + AI-generated + the user's own
- Built in late December 2026 as first versions, tested in headless Chrome only: **Drive** (hands-free, reads aloud, car buttons), **sound and sparkle**, **time together** and a quiet phones-away line on the first card, **goated** cards, **write your own question**
- A **backend** for counting loves and collecting suggested questions (`backend/`) runs on Railway, and `COMMUNITY_API` in `index.html` holds its address. Pushing to GitHub does not deploy it; `backend/README.md` says how
- Love / skip for now / not for us, with undo; rounds reset per category
- Loved screen (open, remove, share), personal settings, backup export/import
- AI generation has a "Generate questions now" button and one retry; still not tried with a live key
- PWA with manifest, service worker (network-first app page), icons; reloads itself when reopened after an hour
- An **iPhone app** (`ios/`, 1 January 2027) wraps `index.html` in a web view for TestFlight. It runs in the simulator; nothing has been signed or uploaded. `ios/README.md` has the owner's steps
- Not yet tested on a real iPhone, in a car, or with a live API key (see Known Issues)

## User Notes

- The people who use and test the app are not developers. Keep terminal instructions copy-paste simple.
- Local testing is `python3 -m http.server 8888`, run from the project folder (its location varies by computer)
- The shareable link is GitHub Pages: repo > Settings > Pages
- The repository is public. Do not write names or personal details into these notes
- Commit with the GitHub no-reply email (`git config user.email` in this repo), never a real address
