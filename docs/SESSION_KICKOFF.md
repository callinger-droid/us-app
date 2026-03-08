# Us App — Session Kickoff

## Quick Context

This is a couples conversation card PWA. Single-file app (`index.html`), no framework, no build step. Everything is in one HTML file with embedded CSS and JS.

## Before You Start

1. Read `docs/PROJECT_STATE.md` for full architecture, file structure, and mechanics
2. The app was originally exported from Claude's mobile app — watch for formatting artifacts if the user pastes new content (en-dashes instead of `--`, markdown fences in HTML)
3. All app state lives in localStorage — there is no backend

## Current Status

- App is working and committed to local git (no remote yet)
- 8 question categories, ~335 base questions + AI-generated
- No-repeat deck system (seen questions tracked in localStorage)
- PWA with manifest, service worker, icons
- `Us app.css` in root is the original export — archived, not used

## User Notes

- The people who use and test the app are not developers. Keep terminal instructions copy-paste simple.
- She runs the app locally via `python3 -m http.server 8888` from `~/Us_App`
- GitHub Pages hosting is planned but not set up yet (needs `gh` CLI)
- This is a personal app, possibly shared with friends
