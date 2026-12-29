# Us App — Session Kickoff

## Quick Context

This is a couples conversation card PWA. Single-file app (`index.html`), no framework, no build step. Everything is in one HTML file with embedded CSS and JS.

## Before You Start

1. Read `docs/PROJECT_STATE.md` for full architecture, file structure, and mechanics
2. Read `docs/NEXT_STEPS.md` for the open work, including one decision to ask the owner about (whether the repository stays public)
3. The app was originally exported from Claude's mobile app — watch for formatting artifacts if the user pastes new content (en-dashes instead of `--`, curly/smart quotes in code, markdown fences in HTML)
4. All app state lives in localStorage — there is no backend. Changing its shape means handling existing data (`SCHEMA_VERSION`, `migrate()`, backup import)
5. If you change the fonts `<link>` in `index.html`, change `FONT_CSS` in `sw.js` to match

## Current Status

- GitHub repo (`origin`) set up; pushing to `main` deploys to GitHub Pages. Uncommitted changes are not live (`git status`)
- Opens on **Tonight**: a sitting of 6 cards, light to deep, with Next / Keep, an end screen and a "same time next week" calendar entry. Built December 2026, tested in headless Chrome only
- The swipe deck is now **Browse**, reached from the Home screen
- 8 question categories, 335 base questions + AI-generated
- Love / skip for now / not for us, with undo; rounds reset per category
- Loved screen (open, remove, share), personal settings, backup export/import
- PWA with manifest, service worker (network-first app page), icons
- Not yet tested on a real iPhone or with a live API key (see Known Issues)

## User Notes

- The people who use and test the app are not developers. Keep terminal instructions copy-paste simple.
- Local testing is `python3 -m http.server 8888`, run from the project folder (its location varies by computer)
- The shareable link is GitHub Pages: repo > Settings > Pages
- The repository is public. Do not write names or personal details into these notes
- Commit with the GitHub no-reply email (`git config user.email` in this repo), never a real address
