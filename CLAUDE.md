# Us App — Project Instructions

## What this is
A conversation card PWA, begun for couples and now also for first dates, friends and groups. Single-file vanilla app (`index.html`). No framework, no build step. A small optional backend (`backend/`) counts loved cards and collects suggested questions; it is hosted on Railway and the app reaches it through `COMMUNITY_API` in `index.html`. With that line emptied the app sends nothing anywhere.

## Key files
- `index.html` — the entire app (~4600 lines: HTML + CSS + JS)
- `manifest.json` + `sw.js` — PWA support
- `backend/` — the optional server (one Node file, no npm packages) and its admin page; `backend/README.md` says where it is hosted and how to deploy it
- `docs/PROJECT_STATE.md` — full architecture, hosting instructions, known issues
- `docs/SESSION_KICKOFF.md` — quick context for new sessions
- `docs/NEXT_STEPS.md` — open work for the next session

## Rules
- Keep it as a single `index.html` — do not split into separate files
- No build tools, no npm, no frameworks. The backend follows the same rule: one file, nothing to install
- Never write the backend's admin key or any other secret into the repository
- Terminal instructions must be copy-paste friendly — the people who run them are not developers
- This repository is public: keep names and personal details out of the code, notes and commit messages
- Test changes can be verified via `python3 -m http.server 8888` from project root