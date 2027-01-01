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

### 2. The backend is hosted: push, then try it with a phone
The owner decided on 30 December 2026: a backend on Railway; a love counts as a vote, with a switch in Settings to turn it off, and Spicy cards counted too; a suggested question waits for the owner's approval and then joins everyone's deck.

All of that is built and hosted: `backend/` runs on Railway at https://web-production-51084338.up.railway.app, and `COMMUNITY_API` in `index.html` holds that address. It was checked on Railway and from headless Chrome, never from a phone. `backend/README.md` has the hosting details and where the admin key is kept.

What is left:

1. **Commit and push**, if `git status` shows `index.html` still changed. Until then the live app sends nothing.
2. **Try it with a phone:** love a card and look for the one-time note; open `/admin` on the server's address and find the love there; write a question, suggest it, approve it on the admin page, and see it arrive marked "From the community" (close and reopen the app; a phone asks at most every six hours).

To check with the owner once it is running:

- **How many loves make a card gold?** `GOAT_MIN` is 5, a guess. With few phones nothing will reach it, so the 16 hand-picked cards stay the only gold ones for a while. A voted card says "loved N times"; a hand-picked one still says "an all-time favourite", which is the picker's opinion.
- **The one-time note** ("Your loves now count towards everyone's favourites, with no names. Settings can switch it off.") appears a few seconds after the first counted love, which may be mid-conversation.
- **A count is per phone, not per person.** Two people sharing one phone are one love.
- **Who a community question suits** is set when approving it (Anyone or Couples only). There is no depth setting; depth comes from the category.
- **Anyone who finds the server's address can send loves and suggestions.** Limits per visitor slow this down but do not stop a determined person. Suggestions cannot reach anyone without approval.

### 2a. Round 2 notes (`brainstorm.md`)
Built from suggestions the owner approved, and not yet used by anyone:

- **Home's three questions** replaced the row of five chips: Who's here? / What are you two? / What kind of night?, plus "Surprise us · six at random". To check with people: is "What kind of night?" right in daytime; should a few of us get a second question (the deck has no cards that tell old friends from people who just met); is half middle, half deep right for "Deep", given how few deep cards suit anyone (item 7).
- **Who answers first** is now a gold pill that speaks to the reader: "They answer first" / "You answer first". Check on a table that "you" is understood as whoever holds the phone.

### 2b. Round 3 notes (`brainstorm.md`)
Built on 30 December 2026 and checked in headless Chrome at 320, 375 and 390 pixels wide. Nobody has used it on a phone.

- **The second question** now sits under "Who's here?" and nothing moves when the first answer changes. A few of us get their own second question, "How well do you know each other?" Old friends / Just met, where the empty space would have been.
- **Its wording** is "What are you two?", a guess: the owner asked for new phrasing and did not give one. The answers are the owner's: Long-term relationship / Dating / Friends / Haven't decided :).
- **What kind of night?** is now Keep it light / Deep / Bit of both / Spicy, in the owner's order.
- **Just met** is a new mode (`met`). The owner approved the question; what the answer changes was not specified and is a guess: it leaves out ten cards that need shared history (`NEEDS_HISTORY`), and deals one deep card where old friends get two. To check: the wording of the question and both answers; whether a mixed table (some know each other, some do not) needs a third answer; whether "Old friends" is the right thing for a phone to land on the first time. The ten cards were found by reading those that mention the people present, so some may have been missed.
- **Spicy** is every card but the closing one, with no warm-up, as the owner asked. For a long-term relationship that means the sitting opens on a middle-depth Spicy card, because none of the 40 is light; `docs/QUESTION_GUIDE.md` says never to open on a heavy card, so watch how that first card lands. The closing card is still an ordinary one, hence the title "Seven cards, mostly spicy".
- **Spicy for people who are dating** has its own 24 cards (`fl1`–`fl24`, the `flirt` set), written in one pass on 30 December 2026 and read by nobody: flirting and attraction, nothing about sex or the past. They are dealt only on a dating Spicy night and are not in Browse or Drive. To check: the cards themselves, in the review page; whether 24 is enough (three sittings before repeats); whether "Haven't decided :)" should get a Spicy night (it does not).
- **"15 questions to really get to know someone"** is the new wording of the button and the sitting's title. The button now takes two lines on a phone.
- **Drive in CarPlay** was asked about and cannot be answered from a coding session: see item 6. A web app cannot draw its own CarPlay screen; it can show the question as the "now playing" title and answer next and previous, which is what Drive does.

Still open:

- **"Or prompt for paid"** at the end of a sitting. The backend has no accounts and takes no payment, so this needs a decision before any code.

### 2c. Fix notes (`fix_notes.md`)
Built on 30 December 2026 from the owner's short list, after the owner answered the open questions. Checked in headless Chrome at 390 pixels wide. Nobody has used it on a phone. Where this differs from 2a and 2b above, this is the current state.

- **Home's wording:** "Who are you with?" Two of us / 3+, then "How do you know each other?" Friends / Dating / Long-term relationship / Haven't decided :), then "What kind of night?" Keep it light / Bit of both / Deep / Spicy. The Continue button says "3+" too.
- **A new phone starts on Friends.** One that has used the app before and never answered stays a long-term couple. That second part was not asked for; it is there so an existing couple does not lose their Spicy cards without being told.
- **Six cards and a closing card for every answer**, so nobody picks one to get more. Dating lost a light and a middle card; 3+ lost the same; Just met is three light, two middle, one deep. To check: is six enough round a table of four or more, where every card takes longer.
- **Spicy for Haven't decided :)** deals the 24 `flirt` cards that Dating uses. They assume some interest, so on that night Home's line reads "These cards are flirty, so they do assume some interest." That wording is a guess. Dating and Haven't decided :) share the 24 cards, so they run out sooner for someone who uses both.
- **Quick start · 6 random questions** is a button at the top of Home and replaces "Surprise us · six at random". Same cards as before: any that suit anyone, no Spicy, no closing card. So it is six cards where every other sitting is seven with its closer. It still replaces a sitting in progress without asking, and is now easier to tap by mistake.

### 3. Product choices the first build guessed at
Each was a default picked to get something working. None is hard to change.

- **Modes:** the old "First date" chip is now the answer "Dating", but its 42 cards were written for a first date. "Haven't decided :)" (the mode `unsure`, once "Not sure yet") was read as two people who have not defined what they are; it deals first-date cards with a shorter arc. Is that what was meant? Should a group sitting reach deep cards at all? Should Loved and sitting history be kept separately per mode (they are shared)?
- **Sound and sparkle:** every Keep and every love chimes and sparks; a goated card sizzles each time it comes up, including when stepping back to it. Too much mid-conversation? Both switches default to on.
- **Drive:** starting it takes over the car's audio, so music or a podcast will probably stop. The question is shown, and read only when Read aloud (or the car's play / pause button) is pressed; reading every card is a setting, off by default. In "Two of us" it can show and read Spicy cards. There is no way to love or hide a card while driving, and the voice is chosen automatically.
- **Time together:** milestones are only checked when a card comes up, so "an hour" appears on the first card after the hour. Quick skipping in Browse counts towards the card milestones. A card left up for more than 20 minutes ends the session.
- **Phones away:** now one quiet line over the first card of a new sitting (it was a full-screen dialog; the owner found that too assertive). Is the line itself wanted, and is the wording right?
- **Keep going:** three more cards at depths 2 3 3 (couple, friends) or 2 2 3 (the others), as often as wanted. Right number, right depths? Home's Begin still deals a new sitting from the light end after Done.
- **Resume reload:** an app reopened after more than an hour reloads if Home or Browse is showing; from Browse that lands on Home and loses the undo history.
- **Wording:** the Loved subtitle is now "to come back to"; the shared list is still headed "Questions we love".

### 3a. The dealing and deck changes of 30 December 2026
Saved named groups ("circles", each with its own history) were considered that day and **deferred by the owner as over-complicated. Do not build them without asking.**

What that build guessed at, each easy to change:

- **A sitting is one card longer** (7 or 9) because of the closing card. The closer ignores "What kind of night?", though none is deeper than 2.
- **Quick pass:** Next within 8 seconds (`QUICK_PASS_MS`), Finish included. Two of them put a card behind others.
- **Leaning toward loved categories** starts at 8 loved cards.
- **Come-back line** after 90 days ("You kept this one in March…"). Earlier loves have no date, so it cannot appear before late March 2027.
- **The reset confirmation** does not mention that card and sitting history are cleared too.
- **The follow-up nudge** on the turn line, suggested by the question guide, was not built.
- **Openers and set cards run out.** Both give way to anything not yet dealt: after many sittings in a row, a sitting often opens on an ordinary card, and group-only cards come round again only when their depth has been used up.

## Needs a person with a phone, a car or an API key

These cannot be done from a coding session. Give the owner short, copy-paste-free steps and ask what they saw.

The updated deploy workflow (`checkout@v7`, `configure-pages@v6`, `upload-pages-artifact@v5`, `deploy-pages@v5`, a manual "Run workflow" button, the artifact named per attempt) ran cleanly on its first push. The one-off failure seen before it ("No artifacts named github-pages were found") has no known cause; re-running a failed deploy should now be safe.

### 3b. The iPhone app: first TestFlight build
`ios/` was added on 1 January 2027 and has run only in the simulator. The owner's steps are in `ios/README.md`: make `ios/Signing.xcconfig`, archive in Xcode, upload as TestFlight Internal Only, add themselves as an internal tester.

- **First upload.** Watch for Xcode refusing the identifier `com.uscards.app` (someone else may hold it). It must be settled before the first upload, because it cannot change after. The agreed fallback is `com.uscards.ios`.
- **On the phone, check first** what the simulator could not show: the share sheet (Export backup, Share on Loved, Add to calendar), Import backup's file picker, sounds with the silent switch both ways, Read aloud in Drive, and Drive's lock-screen controls with the phone locked. Then everything in item 5, which applies to this app as much as to the Home Screen one.
- **Known fault.** The calendar entry made at the end of a sitting carries the page's address as its link, and in the iPhone app that is `us-app://local/index.html`. Fix in `calendarFile`: use the website's address when the page is not on http(s). Ask the owner whether the entry should link to the website at all.
- **Decide with the owner before the App Store:** the public name ("Us" alone will be taken); that an individual membership shows the owner's legal name as the seller; a privacy policy page and the privacy answers (loved card ids and a random device code go to the backend); the age rating, given the Spicy cards; how suggestions are moderated and reported, which Apple asks of apps with content from users; whether to bundle the two fonts so the app never opens in plain ones; and the reason given for background audio. A CarPlay screen needs Apple's permission, requested by form, and may be refused.
- **Friends as testers** need an upload of the "App Store Connect" kind, not "TestFlight Internal Only", and Apple's beta review, with a description and a contact email that testers see.

### 4. Try AI generation with a real key
The request in `generateAIQuestions` has never been run against the real API. It matches Anthropic's reference, and the browser preflight accepts its headers, but nothing more is proven. On 30 December 2026 its prompt (`aiPrompt`), schema (`depth` and `aud` on each question) and checks changed so that it writes for whoever is here; the rest of the request was left alone. That was tested with a stubbed reply only.

- **How to test:** save a key in Settings, love 5 questions, and tap "Generate questions now". Watch for the "new questions added" toast.
- **If it fails with a 400:** check, in this order, the `anthropic-version` header (`2026-10-21`), the `fallbacks: "default"` field with its `anthropic-beta` header, and the `output_config.format` JSON schema.
- **Then read what it wrote**, once with "Together" chosen and once with "Friends" or "3+": are the cards suited to who is here, is the light / middle / deep mix about 8 / 8 / 4, is anything marked for anyone that mentions the couple?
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
- A sitting: the phones-away line over the first card (readable, not in the way), that the screen stays on, "Keep going" on the end screen (the next card should feel like carrying on), and at the end of a "Two of us" sitting tap "Add to calendar". It now opens the share sheet with a calendar file where the phone allows. **Check the share sheet actually offers Calendar**; if it only offers Mail or Files, the old download link was no worse and `addToCalendar` should go back to it.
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

## Refining: the deck

Someone should edit the deck with the app in hand. Everything here was done in one pass by reading the cards, and no person has reviewed it.

**The review page.** `tools/review.html` lists every card with Keep, Kick and Note, lets the depth and audience be corrected, and filters and sorts the list. It opens sorted by who sees each card, under a heading for each group, starting with the sets written for one kind of table; the counts in the menus, on the decision buttons and in the balance table follow whichever filters are on. The judgement calls in item 7 are shown on the cards they are about. It is a working tool, not part of the app, and is not copied to the live site. The owner uses a private hosted copy that saves decisions as they go; opened as a plain file it saves in that browser only, and "Copy decisions" hands them over. After the deck changes, run `node tools/review-refresh.js` to rebuild the page's copy of the cards, and update the hosted copy. The same command rebuilds `backend/deck.json`, the wording the backend's admin page shows. Its "shares wording" hint only catches repeated phrases, not repeated ideas.

### 7. Review the tags, openers and goated picks
- **Tags (`CARD_TAGS`):** a wrongly loose audience tag puts a couple's card in front of a first date. Judgement calls worth a second look: `s30` and `d35` assume an age; `s51` assumes a shared city; `s39`, `d6` assume closeness; `d18`, `d23`, `t20` are marked couple-only as too personal or loaded for people who are dating; `s25` says "I" but is marked for anyone; `wyr8` (date or cause of your death) and `d8` (a private fear) are deep and marked for anyone, so they can come up on a first date.
- **Cards that may not belong in a mixed setting:** `t16`, `t21`, `t34` (politics and climate, likely to start a row at a table). `w18` (turn-ons) and `w20` (a partner forgetting everything) sit in Wild but read as Spicy and Personal. `w17` is clunky.
- **Near-duplicates:** `s17` / `hy8`, `w9` / `t24`, `s20` / `fv1`.
- **Deep cards for anyone are thin:** 29 in the base deck (8 added on 30 December 2026). The `date` and `social` sets add 12 each; the `group` set has none. Write more if sittings start repeating.
- **Openers (`OPENERS`):** 30 for a couple, 21 or 22 for the other modes, all first guesses.
- **Goated (`GOAT`):** 16 picks; three are couple-only (`d26`, `d43`, `sp32`).

### 8. Read the new cards aloud
The first 99 cards in `EXTRA_Q` have never been read to a person. The deepest are deliberately close for "any two people": `k11`, `k12`, `k14` (struggle, loneliness, what you need to hear) in the 15 questions, and `fd35`, `fd38` among the first-date cards. A first-date sitting uses 3, 3 and 2 cards by depth, so the set lasts about four sittings before base cards fill in.

**92 more were added on 30 December 2026** (closing cards, guess-then-reveal, listener jobs, group-only `gr` cards and others, plus 5 older cards made closers and 8 made openers for "Deep"). None has been reviewed by a person or read aloud. The review page's cards were rebuilt (closers and the group set are labelled), and `backend/deck.json` changed with it.

## Code changes, most useful first

### 9. Couples never see the new card sets
A card with a `set` only appears in the modes that list it, and `couple` lists none. Many of the `social` and `date` cards would suit a couple. Decide whether to add them to `MODES.couple.sets`, or tag the ones that fit.

### 10. AI generation beyond couples
Done on 30 December 2026 but never run against the real API: see item 4.

### 11. Small things left from the build
- **Own questions** can be added and removed, not edited.
- **Time together:** the end-of-sitting summary and the lifetime total can disagree when one card was up for more than 20 minutes. Backup import with a session in progress was not tested.
- **Undo after a batch has landed:** undoing the 10th love and loving it again still generates another batch.
- **A reload on a sitting's end screen** drops the sitting without its `sitting:close`, so the Keep-driven AI catch-up waits for the next sitting. Untested.
- **Who answers first:** speaks to whoever holds the phone; a group rotates through four rules. Watch people use it before changing this.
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
- Next, Finish, Done and Keep going ignore taps for a moment after the screen changes (`tonightLock`, up to 0.6 seconds), so a test must wait before tapping.
- Backend: `node --check backend/server.js`, then run it as `backend/README.md` describes and point a copy of the app at it by setting `COMMUNITY_API` to `http://localhost:3000`. After the deck changes, run `node tools/review-refresh.js`: it also rebuilds `backend/deck.json`.
- Adding a feature: give it its own `▼ name:` blocks and talk to the app through `on()` / `emit()` and `getPref()` / `setPref()` (see "How features plug in" in `PROJECT_STATE.md`).
