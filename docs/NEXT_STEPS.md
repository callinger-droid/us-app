# Us App — Next Steps

Open work left after the December 2026 round of changes. Read `docs/PROJECT_STATE.md` first for how the app works. Function names below are in `index.html` unless stated; search for the name rather than trusting a line number.

Tick an item off (or delete it) when it is done, and keep the "Known Issues" list in `PROJECT_STATE.md` in step.

## Ask the owner before changing

### 1. Should the repository stay public?
Personal details were taken out of the project in December 2026, at the owner's request:

- The live site serves only the app. `.github/workflows/pages.yml` copies `index.html`, `sw.js`, `manifest.json` and the three icons into `_site/` and publishes that folder, so `CLAUDE.md` and `docs/` are not on the site.
- The notes no longer name anyone or say who the app is for.
- The Git history was rewritten and force-pushed. No commit now contains those lines, the couple description that was once hardcoded in `index.html`, or a real email address. Commits use a GitHub no-reply address, and this repo's local `user.email` is set to it.

What is left:

- **Old commits on GitHub:** the commits from before the rewrite can still be opened on github.com by anyone who has their direct address, until GitHub clears them. To have them removed sooner, ask GitHub Support to remove cached views and unreachable commits for the repository.
- **Other computers:** a copy of the repo cloned before the rewrite must be cloned again, not pulled. A new clone needs `git config user.email` set to the no-reply address before committing, or the real address comes back.
- **Decision needed:** keep the repository public, or make it private. GitHub Pages on a private repository needs a paid GitHub plan, so the live site would stop unless the plan is upgraded or the app moves to another host.
- **If the app gains a new file** (an image, a second script), add it to the `cp` line in the workflow or it will be missing from the live site.

## Needs a person with a phone or an API key

These cannot be done from a coding session. Give the owner short, copy-paste-free steps and ask what they saw.

### 2. Try AI generation with a real key
The request in `generateAIQuestions` was rewritten and has never been run against the real API. It matches Anthropic's reference, and the browser preflight accepts its headers, but nothing more is proven.

- **How to test:** save a key in Settings, love 10 questions, and watch for the "new questions added" toast.
- **If it fails with a 400:** check, in this order, the `anthropic-version` header (`2026-10-21`), the `fallbacks: "default"` field with its `anthropic-beta` header, and the `output_config.format` JSON schema.
- **Also watch:** how long it takes. The call is not streamed, and there is a 150-second timeout.

### 3. Test on a real iPhone
Everything was tested in headless Chrome with touch emulation only. On an iPhone, with the app added to the Home Screen, check:

- Swipe feel, and that a mostly up-or-down drag does not vote.
- Pinch-zoom, and whether a zoomed page can be dragged around with one finger. `touch-action: pinch-zoom` on `html, body` may block that.
- Export backup (share sheet with a file) and Import backup (file picker).
- Share on the Loved screen, and the copy-to-clipboard fallback.
- A 300-character question on a small screen (text shrinks, then scrolls inside the card; see `fitCardText`).
- After a new deploy: the first launch shows the old version and the second shows the new one.
- Tonight: finish a sitting and tap "Add to calendar" on the end screen, both in Safari and from the Home Screen app. It should offer to add an entry a week ahead. If nothing happens in the Home Screen app, see item 4.
- Tonight: lock the phone for a few minutes part-way through a sitting, then reopen. The same card should still be showing, or Home should offer "Continue".

## Code changes, most useful first

### 4. Tonight: follow-ups to the first sitting
The first Tonight sitting is built (see "Tonight" in `PROJECT_STATE.md`). It has only been tested in headless Chrome. Still open:

- **Depth tags:** `CAT_DEPTH` takes a card's depth from its category. That lets through light-category cards that are not light (`wyr8`, the date or cause of your death) and cards that assume something (`hy16`, "our kids"). Once the deck is edited, give each card a `depth` and change `depthOf` to read it.
- **Openers:** `OPENERS` is a first guess at 14 warm cards. The person editing the deck should choose the list.
- **Calendar entry on iPhone:** "Add to calendar" is a download link to a calendar file made in the page (`calendarFile`, `renderTonightEnd`). If the Home Screen app does not handle it, try sharing the file with `navigator.share`, as `exportData` does for backups.
- **Who answers first:** the card says "Listener" or "Reader", which assumes one person reads all evening. Watch a couple use it before changing this; names in Settings are the alternative.
- **Keep and AI:** Keep adds to Loved but never starts AI generation, so a sitting is not interrupted. The 10th love can therefore pass without a batch (see item 5).

### 5. No way to retry AI generation
Generation runs only when the loved count reaches a multiple of 10 (`scheduleAI`, called from `vote`). If it fails (offline, bad key, busy), nothing happens until the next multiple of 10.

- Add a "Generate questions now" button in Settings, enabled when a key is saved and at least 5 questions are loved.
- Consider one automatic retry after a network failure.

### 6. The deploy workflow is fragile
The first deploy of this round failed at `actions/deploy-pages@v4` with "No artifacts named github-pages were found", although the upload step had succeeded a second earlier. Re-running the job then failed with "Multiple artifacts named github-pages", because each attempt uploads another copy. It succeeded only after the run's `github-pages` artifacts were deleted and the job re-run.

- **If a deploy fails this way:** delete that run's `github-pages` artifacts (`gh api -X DELETE repos/{owner}/{repo}/actions/artifacts/<id>`), then `gh run rerun <run-id> --failed`. Or push another commit to get a clean run.
- **To make it sturdier:** update the action versions in `.github/workflows/pages.yml` (the run warns that `checkout@v4`, `configure-pages@v4`, `upload-pages-artifact@v3` and `deploy-pages@v4` target the deprecated Node.js 20; check each action's current major version first), and add a `workflow_dispatch:` trigger so a deploy can be started by hand without a commit.

### 7. Some actions do not cancel an AI request that has already started
`cancelAI` is called by reset, remove AI questions, remove key and import. It is not called by:

- `restoreHidden`
- `saveApiKey` when a different key replaces the old one
- `undo` of the 10th love once the request has left (undo before the 1.5-second delay does cancel it)

Decide for each whether the late reply should still be applied, then call `cancelAI` where it should not.

### 8. First load can sit on "Loading…" on a slow connection
The Google Fonts stylesheet `<link>` in the `<head>` blocks the script until it arrives. Once the service worker has cached it this is not a problem.

- Options: load the stylesheet without blocking (`media="print"` swapped to `all` on load), or add `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`.
- If the fonts URL changes, update `FONT_CSS` in `sw.js` to match.

### 9. An app resumed from the background keeps the old page
The service worker fetches a fresh page on every load, but a Home Screen app that is resumed rather than relaunched does not reload.

- Option: on `visibilitychange`, reload if the app was hidden for more than about an hour.
- Only reload when nothing would be lost: Home or Browse showing, no text being typed in Settings, no AI request in flight. (A Tonight sitting is saved as it goes, so a reload returns to Home with "Continue".)

### 10. The peek card is barely visible
`.card.back` sits 16px below the front card and is almost entirely covered by it. Either make it visible enough to be worth having or remove it (`peekQuestion` feeds it).

### 11. Small polish
- **Naming:** the heart button and the screen both say "Loved", but the screen's subtitle is "your favorites", Tonight says "Keep", and questions use British "favourite". Pick one.
- **Plural:** the import confirm dialog in `importData` says "1 AI questions".
- **Meta tag:** Chrome reports `apple-mobile-web-app-capable` as deprecated. Add `<meta name="mobile-web-app-capable" content="yes">` alongside it; keep the Apple one for iOS.
- **Icons:** still auto-generated from the SVG.

## Ideas for later

### 12. A choice between couple questions and group questions
Requested by the owner in December 2026, not started. The idea: let people pick "the two of us" or "a group" (friends, a dinner table) and get questions that suit.

- **What stands in the way:** the deck is written for a couple. A rough word search finds about 110 of the 335 questions speaking as "us", "our", "we" or "me" (35 of the 40 Spicy cards, about 25 each in Surface and Deep). Would You Rather, Hypotheticals, Faves, Wild and most of Thought already work for a group.
- **Tagging:** give each card an audience (`couple` or `anyone`). This fits the depth and sensitive-topic tagging in item 4, so do it in the same edit pass. A group never gets a `couple` card.
- **Tonight for a group:** "Listener answers first" and "Reader answers first" only work for two people. A group needs another rule, such as "the person on the reader's left starts". Check that enough `anyone` cards exist at each depth to deal a sitting, and consider whether a group sitting should reach depth 3 at all.
- **Where the choice lives:** simplest is a switch on the Home screen, remembered between visits. Browse should respect it too.
- **Open questions for the owner:** should Loved and Tonight history be kept separately for couple and group? Do groups need new questions written, or is filtering the existing deck enough to start?

## Not yet verified, low priority

- The service worker's 3-second slow-network fallback and its server-error fallback were tested locally but not on a real mobile connection.
- A reviewer's random-operation test reported some "card text mismatch" counts. The same counts appear against the previous version of the app, so it is probably the test, not the app, and no wrong card was ever observed. Not investigated.

## How to test changes

- Syntax: extract the `<script>` body and run `node --check` on it; run `node --check sw.js`.
- Browser: serve the project folder with `python3 -m http.server 8888` and open `http://localhost:8888`. The service worker caches the page, so use a private window or a fresh browser profile when testing page changes.
- Existing data: any change to what is stored in localStorage must keep `migrate()` and backup import working. Test by loading the app with old-format data already in storage.
