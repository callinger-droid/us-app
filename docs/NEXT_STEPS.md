# Us App — Next Steps

Open work after the late-December 2026 build. Read `docs/PROJECT_STATE.md` first for how the app works. Function names below are in `index.html` unless stated; search for the name rather than trusting a line number.

Tick an item off (or delete it) when it is done, and keep the "Known Issues" list in `PROJECT_STATE.md` in step.

That build added a first version of everything in `brainstorm.md` and cleared most of the code items that were listed here. All of it is a first pass: it works in headless Chrome and nobody has used it on a phone. Nothing below has been refined.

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

### 2. Where do suggested questions and votes go?
The app has no backend, so "community sourced" and "goated because many people upvoted it" cannot be real yet.

- **What exists:** people can write their own questions, and "Suggest for everyone" shares one as text from their phone. `GOAT` is a hand-picked list of 16 cards, not votes. The badge says "an all-time favourite", which is the picker's opinion.
- **To decide:** where a suggestion should arrive (a form, an inbox, a hosted service), and whether votes are collected at all. Setting `COMMUNITY_URL` to a form's address makes "Suggest for everyone" open it with the question filled in (`?q=`). Counting votes needs a service of some kind, which is a change to the "no backend" rule.
- **Until then:** consider whether the gold treatment should claim popularity at all, or be relabelled as an editor's pick.

### 3. Product choices the first build guessed at
Each was a default picked to get something working. None is hard to change.

- **Modes:** "Not sure yet" was read as two people who have not defined what they are; it deals first-date cards with a shorter arc. Is that what was meant? Should a group sitting reach deep cards at all? Should Loved and sitting history be kept separately per mode (they are shared)?
- **Sound and sparkle:** every Keep and every love chimes and sparks; a goated card sizzles each time it comes up, including when stepping back to it. Too much mid-conversation? Both switches default to on.
- **Drive:** starting it takes over the car's audio, so music or a podcast will probably stop. The question is shown, and read only when Read aloud (or the car's play / pause button) is pressed; reading every card is a setting, off by default. In "Two of us" it can show and read Spicy cards. There is no way to love or hide a card while driving, and the voice is chosen automatically.
- **Time together:** milestones are only checked when a card comes up, so "an hour" appears on the first card after the hour. Quick skipping in Browse counts towards the card milestones. A card left up for more than 20 minutes ends the session.
- **Phones down:** shown before every new sitting unless switched off in Settings.
- **Resume reload:** an app reopened after more than an hour reloads if Home or Browse is showing; from Browse that lands on Home and loses the undo history.
- **Wording:** the Loved subtitle is now "to come back to"; the shared list is still headed "Questions we love".

## Needs a person with a phone, a car or an API key

These cannot be done from a coding session. Give the owner short, copy-paste-free steps and ask what they saw.

### 4. Try AI generation with a real key
The request in `generateAIQuestions` was rewritten earlier and has never been run against the real API. It matches Anthropic's reference, and the browser preflight accepts its headers, but nothing more is proven. It was deliberately left untouched in this build.

- **How to test:** save a key in Settings, love 5 questions, and tap "Generate questions now". Watch for the "new questions added" toast.
- **If it fails with a 400:** check, in this order, the `anthropic-version` header (`2026-10-21`), the `fallbacks: "default"` field with its `anthropic-beta` header, and the `output_config.format` JSON schema.
- **Also watch:** how long it takes. The call is not streamed, and there is a 150-second timeout. After a network failure or timeout it now tries once more after 5 seconds; a request that timed out may still be billed.

### 5. Test on a real iPhone
Everything was tested in headless Chrome with touch emulation only. On an iPhone, with the app added to the Home Screen, check:

- Swipe feel, and that a mostly up-or-down drag does not vote. The card now sits on a visible stack: check the card beneath is revealed smoothly and the next card does not jump.
- Pinch-zoom, and whether a zoomed page can be dragged around with one finger. `touch-action: pinch-zoom` on `html, body` may block that.
- Export backup (share sheet with a file) and Import backup (file picker).
- Share on the Loved screen, and the copy-to-clipboard fallback.
- A 300-character question on a small screen (text shrinks, then scrolls inside the card; see `fitCardText`), and the same on a goated card, which has a badge at the top.
- After a new deploy: the first launch shows the old version and the second shows the new one. Also leave the app in the background for over an hour, reopen it on Home, and check it reloads by itself.
- First load on a slow connection: the page should appear at once in plain fonts and switch to the real ones.
- A sitting: the "Phones down" invitation, that the screen stays on, and at the end of a "Two of us" sitting tap "Add to calendar". It now opens the share sheet with a calendar file where the phone allows. **Check the share sheet actually offers Calendar**; if it only offers Mail or Files, the old download link was no worse and `addToCalendar` should go back to it.
- Lock the phone for a few minutes part-way through a sitting, then reopen. The same card should still be showing, or Home should offer "Continue".
- Sound: tap Keep and listen. Nobody has heard these sounds. Try with the ring/silent switch both ways. Volume is one number, `celebrateMaster.gain.value`.
- Write your own question: the keyboard must not cover the Save button.

### 6. Try Drive in a parked car
Needs the hosted (https) version. A passenger does any tapping. In order:

1. Indoors: Home, Drive, Start. The question shows and nothing is spoken. Tap Read aloud: is it spoken? Tap it again while it reads: does it stop? Again with the silent switch on.
2. Next, Previous and a tap on the card change the question without reading it. Then switch on "Read every question aloud" in Settings and check each new card is read once.
3. Lock-screen controls: the question shows as the title; next and previous (not 10-second skips) change the card.
4. Lock the phone and press next. Is the new question still spoken?
5. Headset or earbud buttons.
6. Connect to the parked car (CarPlay, Android Auto or Bluetooth): sound through the car speakers, question on the car display.
7. Steering-wheel next and previous change the card; play / pause reads it aloud, or stops the reading.
8. Take a call or a navigation prompt, then come back and press Read aloud.
9. Leave it five minutes: screen stays on, buttons still work.
10. Tap ✕: sound stops and the car no longer shows the question.

Try steps 3 to 7 both in the browser tab and in the Home Screen app. iOS may well stop speech when the phone is locked; if so, Drive needs the phone in a mount with the screen on, and the start panel should say so.

### 7. Watch the first deploy
`.github/workflows/pages.yml` was updated (`checkout@v7`, `configure-pages@v6`, `upload-pages-artifact@v5`, `deploy-pages@v5`, a manual "Run workflow" button, and the artifact named per attempt so a re-run cannot find two with one name). None of that has run. After the next push, check the Actions tab shows a green tick and the site updated.

- **If it fails:** the previous versions were `@v4`, `@v4`, `@v3`, `@v4`.
- The one-off failure seen before ("No artifacts named github-pages were found") has no known cause; re-running should now be safe.

## Refining: the deck

Someone should edit the deck with the app in hand. Everything here was done in one pass by reading the cards, and no person has reviewed it.

### 8. Review the tags, openers and goated picks
- **Tags (`CARD_TAGS`):** a wrongly loose audience tag puts a couple's card in front of a first date. Judgement calls worth a second look: `s30` and `d35` assume an age; `s51` assumes a shared city; `s39`, `d6` assume closeness; `d18`, `d23`, `t20` are marked couple-only as too personal or loaded for people who are dating; `s25` says "I" but is marked for anyone; `wyr8` (date or cause of your death) and `d8` (a private fear) are deep and marked for anyone, so they can come up on a first date.
- **Cards that may not belong in a mixed setting:** `t16`, `t21`, `t34` (politics and climate, likely to start a row at a table). `w18` (turn-ons) and `w20` (a partner forgetting everything) sit in Wild but read as Spicy and Deep. `w17` is clunky.
- **Near-duplicates:** `s17` / `hy8`, `w9` / `t24`, `s20` / `fv1`.
- **Deep cards for anyone are thin:** 21 in the base deck. The `date` and `social` sets add 12 each. Write more if sittings start repeating.
- **Openers (`OPENERS`):** 14 for a couple, 12 each for the other modes, all first guesses.
- **Goated (`GOAT`):** 16 picks; three are couple-only (`d26`, `d43`, `sp32`).

### 9. Read the new cards aloud
The 99 cards in `EXTRA_Q` have never been read to a person. The deepest are deliberately close for "any two people": `k11`, `k12`, `k14` (struggle, loneliness, what you need to hear) in the 15 questions, and `fd35`, `fd38` among the first-date cards. A first-date sitting uses 3, 3 and 2 cards by depth, so the set lasts about four sittings before base cards fill in.

## Code changes, most useful first

### 10. Couples never see the new card sets
A card with a `set` only appears in the modes that list it, and `couple` lists none. Many of the `social` and `date` cards would suit a couple. Decide whether to add them to `MODES.couple.sets`, or tag the ones that fit.

### 11. AI generation only knows about couples
The prompt says "a couple has loved these", and AI questions are treated as couple-only, so they never appear in the other modes. If generation should work for friends or groups, the prompt needs the mode, and each generated question needs an audience.

### 12. Small things left from the build
- **Own questions** can be added and removed, not edited.
- **Time together:** the end-of-sitting summary and the lifetime total can disagree when one card was up for more than 20 minutes. Backup import with a session in progress was not tested.
- **Undo after a batch has landed:** undoing the 10th love and loving it again still generates another batch.
- **A reload on a sitting's end screen** drops the sitting without its `sitting:close`, so the Keep-driven AI catch-up waits for the next sitting. Untested.
- **Who answers first:** still assumes one person reads all evening; a group rotates through four rules. Watch people use it before changing this.
- **Icons:** still auto-generated from the SVG.
- **Fonts flash:** the page now draws before the fonts arrive, so plain fonts may show for a moment, possibly even when the fonts are cached.

## Not yet verified, low priority

- The service worker's 3-second slow-network fallback and its server-error fallback were tested locally but not on a real mobile connection.
- Wake Lock (sittings and Drive), vibration, and the reduced-motion paths were checked against stand-ins, not real devices.
- A reviewer's random-operation test once reported some "card text mismatch" counts. The same counts appeared against the previous version of the app, so it is probably the test, not the app, and no wrong card was ever observed. Not investigated.

## How to test changes

- Syntax: extract the `<script>` body and run `node --check` on it; run `node --check sw.js`.
- Browser: serve the project folder with `python3 -m http.server 8888` and open `http://localhost:8888`. The service worker caches the page, so use a private window or a fresh browser profile when testing page changes.
- Existing data: any change to what is stored in localStorage must keep `migrate()` and backup import working. Test by loading the app with old-format data already in storage.
- A new sitting opens with the "Phones down" invitation; a test that taps the sitting screen must dismiss it first (`#presenceReadyBtn`) or start with `dv_prefs` set to `{"presence.ritual":false}`.
- Adding a feature: give it its own `▼ name:` blocks and talk to the app through `on()` / `emit()` and `getPref()` / `setPref()` (see "How features plug in" in `PROJECT_STATE.md`).
