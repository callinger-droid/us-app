# Us App — Project Instructions

## What this is
A conversation card PWA, begun for couples and now also for first dates, friends and groups. Single-file vanilla app (`index.html`). No framework, no build step. A small optional backend (`backend/`) counts loved cards and collects suggested questions; it is hosted on Railway and the app reaches it through `COMMUNITY_API` in `index.html`. With that line emptied the app sends nothing anywhere.

## Key files
- `index.html` — the entire app (~4600 lines: HTML + CSS + JS)
- `manifest.json` + `sw.js` — PWA support
- `ios/` — the iPhone app for TestFlight and the App Store: a small Xcode project that shows `index.html` in a full-screen web view. `ios/README.md` says how to build and upload it
- `backend/` — the optional server (one Node file, no npm packages) and its admin page; `backend/README.md` says where it is hosted and how to deploy it
- `docs/PROJECT_STATE.md` — full architecture, hosting instructions, known issues
- `docs/SESSION_KICKOFF.md` — quick context for new sessions
- `docs/NEXT_STEPS.md` — open work for the next session

## Rules
- Keep it as a single `index.html` — do not split into separate files
- No build tools, no npm, no frameworks. The backend follows the same rule: one file, nothing to install
- `ios/` is the one exception, agreed with the owner on 1 January 2027: Xcode builds it. It stays a shell. App behaviour goes in `index.html`, never in Swift, and the shell takes `index.html` as it is
- The Apple Team ID stays out of the repository, in `ios/Signing.xcconfig` (ignored by Git). Never choose a team on Xcode's Signing screen: that writes it into the project file
- Never change the page's address in the iPhone app (`us-app://local/`): saved data is stored against it
- Never write the backend's admin key or any other secret into the repository
- Terminal instructions must be copy-paste friendly — the people who run them are not developers
- This repository is public: keep names and personal details out of the code, notes and commit messages
- Test changes can be verified via `python3 -m http.server 8888` from project root

## Brainstorm notes
`brainstorm.md` is the owner's rough ideas, not a list of work. Before building anything from it:

- **Confirm.** Build nothing until the owner has said yes to that item. "Build round 3" is a yes to the items, not to your reading of them.
- **Clarify.** Say back what you think each item means and ask about everything the note does not settle: the wording, who it applies to, what it changes, what happens in the cases it does not mention. Wait for the answers. Do not fill a gap with a guess and build on it.
- **Challenge.** Ask the hard questions before writing code: where the idea conflicts with the app as built, with the cards that exist, with `docs/QUESTION_GUIDE.md` or with another note, what it costs, and whether something simpler does the job. Give a recommendation with each question.

The same goes for a suggestion of your own that the owner approves in a few words: settle the open details before building it.
