# Us App — Project State

## What It Is

A conversation card app (PWA). It began as a couples app and now deals for whoever is here: a couple, a first date, friends, a group, or two people who have not put a name to it. It opens on a short guided **sitting** of six cards that run light to deep and then a closing card; the full deck, with Tinder-style swipe mechanics, is one tap away as **Browse**. Dark luxe aesthetic with gold accents, designed for mobile-first use. Originally prototyped in Claude's mobile app and exported.

## Tech Stack

- Single-file vanilla HTML/CSS/JS (`index.html`)
- No build step, no dependencies, no framework (Google Fonts is the only external asset)
- PWA: `manifest.json`, `sw.js` (service worker)
- AI question generation via Anthropic Messages API (called from the browser with the user's own API key)
- All of a phone's state in `localStorage`
- An optional backend (`backend/`: one Node file with SQLite, no packages) counts loved cards and collects suggested questions. It is hosted on Railway (30 December 2026), and `COMMUNITY_API` in `index.html` holds its address; emptied, the app sends nothing anywhere. See `backend/README.md`
- Hosted on GitHub Pages, deployed by GitHub Actions on push to `main`
- An iPhone app (`ios/`, 1 January 2027): a Swift shell of about 150 lines that shows `index.html` in a web view. Xcode builds it; it is the only part of the project with a build step. See "iPhone app" under Hosting

## File Structure

```
(project folder)
├── index.html                  ← entire app (HTML + CSS + JS, ~4750 lines)
├── manifest.json               ← PWA manifest (standalone, portrait, dark theme)
├── sw.js                       ← service worker (offline + updates)
├── icon.svg                    ← vector app icon (gold "Us" on dark)
├── icon-192.png, icon-512.png  ← PWA icons
├── .github/workflows/pages.yml ← deploys the app files (not the notes) to GitHub Pages
├── ios/                        ← the iPhone app: Us.xcodeproj, two Swift files, the app icon, README.md (not on the live site)
├── backend/                    ← the optional server: server.js, admin.html, deck.json, README.md (not on the live site)
├── tools/                      ← the deck review page and review-refresh.js, which also rebuilds backend/deck.json
├── CLAUDE.md                   ← rules for AI coding sessions
└── docs/                       ← PROJECT_STATE.md, SESSION_KICKOFF.md, NEXT_STEPS.md, COMPETITORS.md
```

## Question Categories

| Category | ID | Count | Colour | Description |
|---|---|---|---|---|
| Surface | `surface` | 87 | `#7aaa7a` | Light, fun, easy openers |
| Personal | `deep` | 80 | `#c87a6a` | Emotional, vulnerable, introspective |
| Thought | `thought` | 60 | `#7a8ec8` | Philosophy, politics, big ideas |
| Spicy | `spicy` | 40 | `#d06080` | Intimacy, attraction, relationship edges |
| Wild | `wild` | 25 | `#a870c8` | Chaotic, absurd, no-rules |
| Would You Rather | `wyr` | 31 | `#e0a040` | Classic either/or dilemmas |
| Faves | `faves` | 38 | `#50b8b0` | Favourite things, memories, preferences |
| Hypotheticals | `hypo` | 34 | `#b088d0` | "If you had to..." scenarios |

**Total built-in cards: 526** (395 in `BASE_Q`, 131 in `EXTRA_Q`), plus community questions, AI-generated and the user's own

### Card tags (`CARD_TAGS`)
Every base card has a two-character tag: depth (1 light, 2 middle, 3 deep) and audience (`a` anyone, `c` couple only). `depthOf(q)` and `audOf(q)` read it; an untagged card falls back to its category (`CAT_DEPTH`; Spicy and AI questions count as couple only). 254 base cards are tagged for anyone, of which 29 are deep. The tags were made in one pass by reading each card and have not been reviewed by a person.

### Extra cards (`EXTRA_Q`)
Written for a setting, with `set`, `depth`, `aud` and sometimes `open` (a good first card) on the card itself:

| Set | Ids | Count | Used by |
|---|---|---|---|
| `date` | `fd1`–`fd49` | 49 (21 light, 16 middle, 12 deep) | Dating, Haven't decided |
| `social` | `so1`–`so49` | 49 (19 / 18 / 12) | Friends, 3+, Quick start |
| `group` | `gr1`–`gr18` | 18 (12 light, 6 middle, no deep), most starting "Go round", "On three" or similar | 3+ only |
| `flirt` | `fl1`–`fl24` | 24 (9 light, 9 middle, 6 deep), category Spicy: flirting and attraction, nothing about sex or the past | Dating and Haven't decided :), and only on a Spicy night (`moodSets`). Never in Browse or Drive |
| `know15` | `k1`–`k15` | 15, in a fixed order (`n`) | 15 questions |

A card with a `set` only appears in the modes that list that set. Couples therefore never see these cards, and the `know15` cards never appear in Browse.

### Card fields
`id`, `cat`, `q` on every card. Extra cards add `set`, `depth`, `aud`, and optionally `open` and `n`. Any card, base or extra, may carry `role: 'close'` (`isCloser(q)`): a card written to end a sitting. 31 do (20 base, of which 5 are older cards promoted; 5 `date`, 1 `social`, 5 `group`), all depth 1 or 2; keep it that way, and never make a card both an opener and a closer. Openers per mode in `OPENERS`: 30 for a couple, 21 or 22 for the others.

- Ids are letters then digits (`s61`, `so43`), unique across `BASE_Q` and `EXTRA_Q`. The backend counts only that shape, and `c` plus digits is kept for approved suggestions (`tools/review-refresh.js` checks both)
- A base card also needs a `CARD_TAGS` entry (depth and audience, such as `'2a'`); without one it falls back to its category
- An opener is `open: true` on the card, or its id in `OPENERS[mode]`. Its depth has to be the depth the sitting starts at: 1, or 2 for "Deep"

## Key Mechanics

### Who is here (Home's three questions)
Home asks up to three things, one tap each, and remembers the answers (`renderAsk()`):

1. **Who are you with?** Two of us / 3+
2. For two of us, **How do you know each other?** Friends / Dating / Long-term relationship / Haven't decided :). For 3+, **How well do you know each other?** Old friends / Just met
3. **What kind of night?** Keep it light / Bit of both / Deep / Spicy (Spicy for a long-term relationship, dating or Haven't decided :); not for friends or 3+)

The second question sits under the first (`.ask-sub`) and both versions take the same room, so nothing below moves when the first answer changes. The chips are 44px high, enough for a label on two lines, so a row keeps its height whatever it holds. A mode's answer on Home is its `chip`, where that differs from its `label`: the `label` ("Together", "Not sure yet", "3+") is still what the Continue button shows.

With no answer saved, a new phone starts on Friends, the first answer. A phone that has used the app before and never answered stays a long-term couple (`defaultMode()`), since the app began for couples.

The first two give the `mode` (pref `mode`; the last two-person answer is kept in `mode.pair` and the last group answer in `mode.group`, so going from one to the other and back restores it). The mode decides which cards fit (`fits(q, modeId)`), what Browse shows, and how a sitting runs. All of it is in the `MODES` table:

| Mode | Answers | Sitting ("Bit of both", before the closing card) | Cards |
|---|---|---|---|
| `couple` | Two of us, Long-term relationship | 6 cards, depths 1 1 2 2 3 3 (Keep going adds 2 3 3) | every base card, AI questions, own and community questions |
| `date` | Two of us, Dating | 6 cards, 1 1 2 2 3 3 (Keep going adds 2 2 3) | the `date` set first, then base cards tagged for anyone; no Spicy |
| `friends` | Two of us, Friends | 6 cards, 1 1 2 2 3 3 | the `social` set first, then base cards for anyone; no Spicy |
| `unsure` | Two of us, Haven't decided :) | 6 cards, 1 1 2 2 2 3 | the `date` set first, then base cards for anyone; no Spicy except on a Spicy night |
| `group` | 3+, Old friends | 6 cards, 1 1 2 2 3 3 (Keep going adds 2 2 3) | the `group` set first, then `social`, then base cards for anyone; no Spicy. Who starts rotates through four rules ("You start, then go left"…) |
| `met` | 3+, Just met | 6 cards, 1 1 1 2 2 3 (Keep going adds 2 2 2) | as `group`, minus the ten cards in `NEEDS_HISTORY`, which only work if the people already know each other (`strangers: true`). That list came from reading the cards that mention the people present, so a card that assumes history without saying "we" or "this lot" could have been missed |
| `know15` | its own button on Home | the 15 `know15` cards in order | only that set |
| `surprise` | "Quick start · 6 random questions", the button at the top of Home | 6 cards, depths and order at random, never opening on a deep card | the `social` set and base cards for anyone; no Spicy |

The third answer is the **mood** (pref `mood`: `light`, `deep`, `mix`, `spicy`; `MOODS`, in the order Home shows them). It changes the depths of a sitting, not which cards fit: `arcFor(modeId, moodId)` gives 1 1 1 1 2 2 (or 1 1 1 1 1 2 2 2) for light and 2 2 2 3 3 3 (or 2 2 2 2 3 3 3 3) for deep, and `moreFor()` makes Keep going add 1 2 2 or 3 3 3.

**Spicy** is the one mood that also changes the cards. A mood with a `cat` deals every card from that category, bar the closing card, which is an ordinary one. It is offered where the mode has cards for it (`moodSuits()`): `couple`, which deals Spicy cards anyway, and `date` and `unsure`, which keep the `flirt` set for that kind of night (`moodSets`; `fitsNight()` is `fits()` plus those sets). The depths are the mode's own, lifted to the lightest the category has: a couple's 40 Spicy cards have none at depth 1, so their sitting is six Spicy cards at 2 2 2 2 3 3 with no warm-up, and Keep going adds 2 3 3. A dating sitting is six `flirt` cards at 1 1 2 2 3 3, and one for Haven't decided :) is six at 1 1 2 2 2 3; Keep going adds 2 2 3. The `flirt` cards assume some interest, so on a Spicy night Home's line for `unsure` changes from "No card here assumes what you are to each other" to its `moodText`. A card that comes back on a Spicy night is a Spicy one. The choice stays in the pref: with a mode that has no Spicy night `moodNow()` answers "Bit of both", and Spicy comes back with a mode that has one.

- `setMode(id)` changes mode: it clears undo, hides the category buttons the mode leaves out, and rebuilds the Browse deck
- Every mode Home's questions lead to deals the same number, six cards and a closing card, so nobody picks an answer to get more cards
- Quick start (mode id `surprise`, kept from when the button read "Surprise us") does not change the mode: it deals for nobody in particular, so its cards suit anyone and its turn line does not assume how many people there are
- Loved, hidden and sitting history are shared across modes
- AI questions are written for whoever is here and carry their own depth and audience, so they appear in the modes they fit. Older ones, which carry neither, appear only in `couple`

### The sitting ("Tonight")
- The app opens on the Home screen: **Begin** deals a sitting for the chosen mode and mood; "Browse the whole deck" opens the swipe deck
- A sitting runs light to deep along the mode's `arc`, then stops. Dealt by `dealTonight(modeId, moodId)`; started by `startSitting(modeId)`
- **The first card** is one of the mode's openers (`OPENERS[mode]`, or a card with `open: true`) at the arc's first depth, while any are unused. Quick start does not use openers (it only avoids opening on a depth 3 card)
- **Order of preference** within a depth: not yet dealt in a sitting; then the mode's preferred set or sets, in order (`prefer`); then cards that are not stale. A card is stale if it has been met before (+1), or was passed quickly twice or more (+1 again). A loved card is never stale. Neighbouring cards come from different categories where possible. Hidden ("Not for us") cards are never dealt
- **Leaning:** from 8 loved cards, the draw among equally placed cards is weighted by category, 1 + 2 × (loved in that category ÷ all loved). It does not change depths
- **Closing card:** in the five modes Home leads to, one `role: 'close'` card follows the arc (so 7 cards), chosen by the same preference and not repeated until the others that fit have been used. Closers never fill an ordinary slot; in Browse and Drive they are ordinary cards. With none that fits, the sitting is as before. Not in 15 questions or Quick start
- **Come-back card:** at most one in a newly dealt sitting. A card still loved, kept at least 90 days ago and not shown in a sitting for 90 days, takes the place of a card of the same depth (never the first or the closer), with the line "You kept this one in March. Has your answer changed?" (`addComeBack()`, `comeBackLine()`). Not in Keep going, 15 questions or Quick start
- **What is remembered** (`dv_log`): for each card, times and last time shown in a sitting, quick passes (Next within 8 seconds of it first appearing in that sitting, without Keep; `QUICK_PASS_MS`), and when and in which mode it was last loved or kept. Finished sittings go to `dv_sittings`; no screen shows them yet. Both stay on the phone
- Controls: **Next** (**Finish** on the last card), an optional **Keep**, and a small previous-card arrow. Nobody rates a card
- Each card says who answers first (the mode's `turn` rule) in a gold pill under the question. The line speaks to whoever holds the phone and reads: "They answer first" / "You answer first", swapping every card for two people
- The pass line under the card is the mode's (`pass`)
- **Keep** puts the card in Loved (score 1). Switching it off takes it out again. It does not start AI generation during the sitting
- **Keep going** on the end screen adds three cards to the same sitting (and a new closing card, if one is left), at the mode's `more` depths (2 3 3 for a couple and friends, 2 2 3 for the others; the mood changes them, see above; never a card already in the sitting). The counter, dots, time together and the end screen's list carry on ("card 7 of 9"), it can be used again and again, and the sitting is still counted once. Not offered for 15 questions. `keepGoing()`; dealt by `dealTonight(modeId, after)`
- End screen: "Keep one from tonight?" (the cards, tap to keep or let go) and, for modes with `again` (couple, friends), "Same time next week?" (a calendar file, `us-next-week.ics`, for a week after the sitting began, to the nearest quarter hour, 45 minutes long, with a reminder 30 minutes before)
- Closing with ✕ part-way keeps the sitting: Home then offers "Continue · card X of N" (with the mode's name if it differs from the answers chosen) and a button to deal a new one. It survives a reload, and is dropped after 12 hours
- Home's subtitle counts finished sittings ("3 sittings so far")

### Features (each in its own marked blocks)
Each feature keeps its styles, markup and script between `▼ name:` and `▲ name:` lines, listens to the app through the event bus, and saves its settings with `getPref` / `setPref`. See "How features plug in" below.

**Celebrate** (`celebrate`): a short sound and a gold flourish at good moments. `celebrate(kind)` with `keep` (two-note chime, sparks), `sizzle` (filtered noise with a shimmer, for a goated card), `finish` (rising flourish, falling flecks) and `milestone` (one bell, a ring). Sounds are synthesised with Web Audio; nothing plays before the first tap. Within 450 ms only one plays, the bigger moment winning. Settings: "Sound and sparkle" (Sound, Effects, Try it). Honours reduced motion. Nobody has listened to the sounds yet.

**Drive** (`drive`): hands-free. A web app cannot appear on CarPlay itself, so Drive behaves like an audio app: it shows each question in large type, plays a silent looping clip so the phone treats the page as playing audio, and registers with the Media Session so a car's or headset's next / previous buttons change the card and the question shows as the "now playing" title. A question is read aloud (`speechSynthesis`) only when asked: the **Read aloud** button, which becomes Stop while it is reading, or the car's play / pause button. Reading every card as it comes up is a setting, off by default (pref `drive.auto`). Big Previous / Read aloud / Next buttons; tapping the card is Next. Cards come from `poolFor('all')` for the current mode, at most 180 characters, in light-to-deep waves; nothing is marked seen or loved. Holds a wake lock. Settings: "Drive" (read every question aloud, speed). Never tried on a real phone or in a car.

**Presence** (`presence`): time together, and going offline. A *session* starts when a card first comes up (sitting or Browse) and ends after 20 minutes with no new card or 5 minutes in the background; time between cards counts, capped at 20 minutes a card. Milestones at 15, 30, 45, 60, 90, 120 minutes and 10, 20, 30, 50 cards show one toast worded for the mode and emit `presence:milestone`. A new sitting shows one quiet line over its first card ("Other phones can rest, if you like. This one is the deck."); nothing has to be tapped, it goes when the card changes, and it can be switched off. It replaced a full-screen "Phones down" dialog that the owner found too assertive. The sitting holds a wake lock, shows "N min together" after ten minutes, and its end screen sums up minutes, cards and whether the phone stayed in the app. Home shows lifetime time once there is some. Settings: "Time together".

**Goated and own questions** (`goat`): `GOAT` is a hand-picked starter list of 16 base cards standing in for real votes. A goated card gets a gold border, glow and a "★ Goated · an all-time favourite" badge in Browse and sittings, and a star in Loved. "Write your own question" (Home and Settings) opens a screen to add, list and remove the user's own questions (`customQuestions`); they join the deck of every mode Home leads to, and Quick start, with a "Yours" mark (not 15 questions; own Spicy ones are couple-only, so they appear only for "Together"). "Suggest for everyone" shares the question as text; once `COMMUNITY_API` is set it sends the question to the backend instead.

**Community** (`community`): the app's side of the backend, and switched off entirely while `COMMUNITY_API` (in the goat block) is empty. With an address set it does three things. (1) It sends the list of cards this phone loves, a few seconds after the list changes, on leaving the app and at launch: card ids and a random code made on the phone (`community.device`), never wording, and never the user's own or AI questions. Spicy cards are included, at the owner's request. Loves change in many places, so it compares the whole list with the one last sent (`community.sent`) and never relies on catching each change. (2) It fetches `/api/community` at most every six hours and keeps the answer in `dv_community`: cards loved on enough phones go into `GOAT_VOTES` and get the gold treatment with "loved N times" under the badge (a hand-picked card keeps "an all-time favourite"), and approved suggestions become `communityQuestions`, marked "From the community" and dealt in every mode their category and audience fit. A person's own question that was approved stays "Yours" on their phone, and loving it counts for the shared card. (3) It sends a suggestion. Settings: "Everyone's favourites" has the switch "Count our loves", on by default; switching it off removes the phone's loves from the count. The first time a love is counted a one-time toast says so.

### Voting (Browse)
- **Love** (swipe right / heart): score +1. A score above 0 puts the question in Loved
- **Skip for now** (swipe left / ✕): neutral, no score change; the question returns next round
- **Not for us** (⊘): hides the question until restored in Settings
- **Undo**: reverses up to 50 actions, including a round reset. Kept in memory only (lost on reload); also cleared by restore hidden, resets and backup import

### Deck and Rounds
- A round is every unseen, non-hidden question in the current category that fits the mode, shuffled (`buildDeck()`, `poolFor()`)
- When a category runs out, only that category's seen marks are cleared and a fresh round starts (with a toast). Seen marks are shared, so cards seen under "All" count as seen in their category and vice versa
- The header counter reads `X of Y · N loved`: seen this round / non-hidden questions in this category, then total loved
- The front card sits on a visible stack: a blank card edge shows beneath it (`.card.back`, `--peek`), hidden when there is no next card. It shows no text. `peekQuestion()` still prepares the next round's order

### AI Question Generation
- Triggers 1.5s after a new love brings the loved total to a multiple of 10 (key saved). The heart shows an "AI" badge when the next new love will do it
- **Generate questions now** in Settings starts it by hand: enabled with a key saved, 5 or more loved, and nothing in flight (`renderAIState()`)
- Keep in a sitting never interrupts it; if Keep took the loved total past a multiple of 10, generation starts when the end screen is dismissed (pref `ai.sittingLoved`)
- One automatic retry, 5 seconds after a network failure or timeout (`AI_RETRY_MS`). HTTP errors, refusals and unusable replies are not retried
- A request in flight is cancelled by reset, remove AI questions, remove key, import, and saving a *different* key. Restore hidden and undo let it land (comments at each place say why)
- **What is sent** (`aiPrompt(who)`), for the mode chosen when generation starts: who is here (`coupleDescription()` for a couple, one line from `AI_PEOPLE` otherwise; years and the free-text description go only in couple mode); up to 12 loved questions, those last loved in this mode first (`dv_log` `km`, a love with none counting as a couple's); up to 6 that did not land (hidden, or passed quickly twice and not loved), when there are any; and the writing rules from `docs/QUESTION_GUIDE.md` (stories over facts, one question each, nothing presupposed, about 8 light, 8 middle and 4 deep, some appreciation, guessing, listener jobs and a next step, no rankings). Outside couple mode, couple-only cards are not quoted and nothing sexual or romantic is asked for. It asks for 20
- **What comes back:** each question has `cat`, `q`, `depth` (1–3) and `aud` (`a` or `c`). A missing or out-of-range depth or audience is left off, so the old defaults apply (category depth, couple only). Spicy is always couple only. Outside couple mode every card is marked `a` and Spicy ones are dropped. AI cards are never openers or closers
- A couple-mode card marked `a` can come up for other people. The prompt asks for `c` whenever a card draws on the couple's description, which relies on the model doing so
- `generateAIQuestions()`: direct `fetch` to `/v1/messages`, model `claude-sonnet-5-6`, effort `low`, structured output (`output_config.format` JSON schema), server-side `fallbacks: 'default'` (with its `anthropic-beta` header)
- The `anthropic-dangerous-direct-browser-access: true` header is required for browser calls
- API replies are validated (`validateAIQuestions()`): known category, non-empty, max 300 characters, no duplicates, and the depth and audience rules above
- New questions join the rest of the current round; failures show a toast (details in the console)
- The request itself has still never been run against the live API, including the new prompt and the `depth` / `aud` fields

### Personal Settings
- Optional "years together" (1–100) and a description of the couple (max 300 characters)
- The description is only used in the AI prompt; years are used in the prompt and on cards
- Three base questions (`s3`, `sp36`, `w20`) contain `{after}` or `{last}`, filled in by `qText()`, with generic wording if years is blank. Always display base questions through `qText()`

### Screens
1. **Home** (`homeScreen`) — Quick start, the three questions, Begin or continue a sitting, 15 questions, Drive, write your own, Browse, Loved, Settings
2. **Sitting** (`tonightScreen`) — the sitting, then its end screen
3. **Browse** (`mainScreen`) — category filters, card stack, undo / skip / love / not for us. ← returns to Home
4. **Loved** — sorted by score; tap a question to open its card, ✕ to remove it, ⇪ to share the list (share sheet, or copy to clipboard)
5. **Settings** — stats, about you two, API key (save/remove), restore hidden, backup export/import, reset preferences (keeps AI questions, years, description, key; clears Tonight history, `dv_log` and `dv_sittings`), remove AI questions

6. **Drive** (`driveScreen`) and **Write your own** (`writeScreen`) — see Features

Loved and Settings open from Home or Browse, and their back button returns to whichever it was (`backTo`). Any element with class `screen` is a screen: `showScreen(id)` shows it and hides the rest.

### How features plug in
- **Events:** `on(name, fn)` and `emit(name, detail)`. The app emits `screen`, `home`, `settings`, `mode`, `card`, `vote`, `keep`, `sitting:start`, `sitting:open`, `sitting:leave`, `sitting:end`, `sitting:close`, `reset` and `import` (details in the comment above `const listeners`). Features emit `presence:milestone` and `goat:added`. A listener that throws is logged and cannot break the app
- **Settings and counters:** `getPref(key, fallback)` and `setPref(key, value)`, all in one `dv_prefs` object. Keys start with the feature's name
- **Blocks:** styles, Home slot, Settings group, top-level markup and script each have a `▼ name:` … `▲ name:` block per feature. Keep a feature's code inside its own blocks; this is what let several be built at once and merged
- **Cards:** `decorateCard(card, q)` puts the classes `goat`, `mine` and `community` on the Browse and sitting cards for styles to use, and sets the line under the Goated badge

### Backup
- Export: `us-backup-YYYY-MM-DD.json` via the share sheet, or a download. **The API key is never included**
- Format: `{app: "us", schema: 2, exportedAt, votes, seen, hidden, acted, aiQuestions, aiGenCount, years, about, tonight: {used, count}, custom, prefs, log, sittings}`
- `tonight`, `log`, `sittings`, `custom` (own questions) and `prefs` (mode and feature settings, including time-together totals) are optional, so older backups still import. A sitting in progress is never exported
- `prefs` carries the phone's random code for counting loves (`community.device`), so a phone restored from a backup is counted as the same phone. After a restore the app sends its list of loves again
- Import checks the file (max 20 MB), asks to confirm, then **replaces** everything except the API key. AI questions are restored as saved (no de-duplication, category filter or truncation); only structurally unusable or absurdly large entries are left out, and scores of 0 or below are dropped

### Keyboard and Accessibility
- Browse: `→` love, `←` skip (arrows are ignored while a category button has focus), `H` not for us, `U` undo
- Sitting: `→` next, `←` previous card, `K` keep
- Drive: `→` or space next, `←` previous, `R` read aloud or stop
- Labelled buttons and inputs, `aria-pressed` filters, visible focus outline, toasts announced to screen readers, pinch-zoom allowed, layouts for small phones

## localStorage Keys

| Key | Content |
|---|---|
| `dv_schema` | Data version (currently `2`) |
| `dv_votes` | `{questionId: score}` |
| `dv_seen` | IDs seen **in the current round** |
| `dv_acted` | IDs ever loved, skipped or hidden ("Questions seen" stat) |
| `dv_hidden` | IDs marked "Not for us" |
| `dv_ai_q` | AI question objects `{id, cat, q, ai, depth?, aud?}` |
| `dv_ai_count` | Total AI questions generated |
| `dv_api_key` | Anthropic API key |
| `dv_years` | Years together |
| `dv_about` | Couple description |
| `dv_tonight` | `{used, count, current}`: IDs dealt in past sittings, sittings finished, and the sitting in progress (`{ids, i, start, done, was, mode, mood, more, shown, back}`) or `null` |
| `dv_log` | `{cardId: {n, t, p, k, km}}`: times shown in a sitting, last time shown, quick passes, last loved or kept, the mode then. Unset fields are left out. The log itself is never sent anywhere; AI generation reads it to choose which card texts to quote |
| `dv_sittings` | Finished sittings, newest last, at most 200: `{at, mode, mood, ids, kept, secs}`. Never sent anywhere |
| `dv_custom_q` | The user's own questions `{id, cat, q, mine}` |
| `dv_community` | `{at, data}`: the backend's last answer (favourites and approved questions) and when it was fetched. Not in backups |
| `dv_prefs` | One object of small settings: `mode`, `mode.pair`, `mode.group`, `mood`, `celebrate.sound`, `celebrate.effects`, `drive.auto`, `drive.rate`, `presence.ritual`, `presence.milestones`, `presence.session`, `presence.sitting`, `presence.totalMs`, `presence.longestMs`, `presence.sessions`, `goat.suggested`, `ai.sittingLoved`, `community.on`, `community.device`, `community.sent`, `community.told` |
| `<key>_corrupt` | Copy of a damaged `dv_votes`, `dv_seen`, `dv_acted`, `dv_hidden`, `dv_ai_q`, `dv_tonight`, `dv_log`, `dv_sittings`, `dv_custom_q`, `dv_community` or `dv_prefs` value |

**One-time migration** (`migrate()`, when `dv_schema` is below 2): fills `dv_acted` from old votes and seen IDs, hides questions scored -4 or lower, and drops scores of 0 or below.

## Service Worker (`sw.js`)

| Request | Strategy |
|---|---|
| App page (`./`, `index.html`) | Network first; saved copy if offline, erroring, or slower than 3s |
| Other same-site files | Saved copy first, refreshed in the background |
| Google Fonts CSS / font files | Saved copy first (CSS also refreshed); fetched at install so fonts work offline |
| Everything else (Anthropic API, POSTs) | Not intercepted |

- Cache name `us-v2`; only old `us-` caches are deleted. Bump it if caching rules change; keep paths relative
- `FONT_CSS` in `sw.js` **must match** the fonts `<link>` in `index.html`
- Updates: opening the app online loads the latest deploy. A phone still running the previous (cache-first) worker shows the old page on its first launch and the new one on the next
- An app reopened after more than an hour in the background reloads itself, but only when nothing would be lost: Home or Browse showing with nothing over it, online, no text field focused, no AI request, no swipe in progress, no failed save (`canReloadOnResume()`, `RESUME_RELOAD_AFTER_MS`). Otherwise it waits for the next such return
- The fonts stylesheet loads without blocking the page (`media="print"` switched to `all` on load), so a slow connection shows the app at once in fallback fonts

## Hosting

### GitHub Pages (the permanent, shareable link)

Every push to `main` deploys automatically, and a deploy can also be started by hand from the Actions tab ("Run workflow"). Changes on your computer are **not** live until committed and pushed.

**To publish changes:** open Terminal, type `cd ` (with a space after it), drag the project folder onto the Terminal window and press Return. Then paste:
```bash
git add -u && git commit -m "Update app" && git push
```
(This sends changes to existing files. A brand-new file has to be added by name with `git add`.)

**To find the link:** on github.com, open the repo > **Settings > Pages**. It looks like `https://<github-username>.github.io/us-app/`. The **Actions** tab shows whether the latest deploy succeeded (green tick). If Pages shows no link, set **Source** to **GitHub Actions** there, then re-run the deploy from the Actions tab.

Anyone with the link can open it and Add to Home Screen. The site serves only the app files listed in `.github/workflows/pages.yml` (`index.html`, `sw.js`, `manifest.json` and the icons); a new file the app needs must be added to that list. The GitHub repository is public, so don't commit anything private (such as backup files or API keys).

### Local (for testing changes before publishing)

**Step 1 — Start the server:** open Terminal (search "Terminal" in Spotlight), type `cd ` (with a space), drag the project folder onto the window and press Return. Then paste:
```bash
python3 -m http.server 8888
```
Leave Terminal open. If you get "address already in use", change `8888` to `9000`.

**Step 2 — Find your Mac's IP:** open a new Terminal tab (Cmd+T) and paste:
```bash
ipconfig getifaddr en0
```
If nothing appears, try `ipconfig getifaddr en1`.

**Step 3 — Open on your phone:** on the **same wifi**, go to `http://YOUR-IP:8888` (the number from step 2). On the Mac itself, use `http://localhost:8888`.

**To stop the server:** press Ctrl+C in Terminal.

The local address is for testing only: on a phone it doesn't work offline, and it keeps its own saved data, separate from the GitHub Pages link (move data with Export / Import).

### Install as an app (from the GitHub Pages link)
- iOS (Safari): **Share button** (square with up arrow) > **Add to Home Screen** > **Add**
- Android (Chrome): three-dot menu > **Add to Home Screen**

### iPhone app (`ios/`, for TestFlight and the App Store)

Added on 1 January 2027, after the owner joined the Apple Developer Program. The owner chose: TestFlight before the App Store; the app's files built into the app, not loaded from the website; the identifier `com.uscards.app`; the owner as the only tester at first; iPhone only.

- **What it is.** `UsApp.swift` fills the screen with `WebViewController`, a `WKWebView`. Xcode copies `index.html`, `icon.svg` and `icon-192.png` from the repository root into the app at build time (they are references in the project, not copies in `ios/`), and `BundledFiles` serves them to the web view at `us-app://local/`. `index.html` is not changed for the shell and does not know it is in one.
- **What the shell adds.** It appends `viewport-fit=cover` to the page's viewport tag, so the page's own safe-area padding applies; draws `confirm()` and `alert()`, which a web view otherwise ignores (the app has five `confirm()` calls); opens links to anywhere else in Safari; reloads the page if iOS stopped it in the background; and declares background audio for Drive.
- **Updates.** A push updates the website only. The iPhone app changes when a new build is uploaded (`ios/README.md`).
- **Saved data** lives in the web view's `localStorage` under `us-app://local`, separate from Safari and from a Home Screen copy. Backup export and import carries it across. A phone that has both sends its loves to the backend under two device codes, so one person can count twice.
- **Signing.** The Team ID is read from `ios/Signing.xcconfig`, which Git ignores. Automatic signing does the rest.
- **Checked** in the iPhone 17 simulator (iOS 27.3): it opens on Home, a sitting starts, Drive starts, a `confirm()` shows, data survives a relaunch, and the community fetch reaches the backend. The page reports a secure context with `navigator.share`, `canShare` for files, `wakeLock`, `speechSynthesis`, `mediaSession` and the clipboard all present. A release build for a real iPhone compiles unsigned. **Not checked:** anything on a real phone, signing, the upload, the share sheet (it needs a real tap), sound, speech, the lock screen and a car.

## Known Issues / Future Work

Details, context and suggested fixes for each open item are in `docs/NEXT_STEPS.md`.

- [ ] The iPhone app (`ios/`) has run only in the simulator; no build has been signed or uploaded. In it, the calendar entry's link is `us-app://local/index.html`, which opens nothing (`calendarFile` uses `location.href`)
- [ ] Not tested on a real iPhone (swipe on the new card stack, sharing files, file picker, clipboard, pinch-zoom, the calendar entry, sounds, wake lock, resume reload)
- [ ] Nothing built in the late-December 2026 round has been used by people: modes, new cards, Drive, sound, time together, own questions
- [ ] Drive has never been tried in a car, or with a real headset or lock screen
- [ ] The sounds have never been listened to
- [ ] Card tags, openers, the goated list and the 191 cards added since the original deck were made in one pass and need a person's review
- [ ] The backend for loves and suggestions is hosted, and has received loves from two phones. Suggesting a question and approving it has not been tried from a phone. Until a card has 5 loves, "Goated" is still only the hand-picked list
- [ ] The live AI call has not been run end to end with a real key since the request was rewritten
- [ ] AI generation for dates, friends and groups has only been run against a stubbed reply, like the rest of the AI call
- [ ] Couples do not see the new first-date and friends cards
- [ ] API key lives in the browser — fine for personal use; each person needs their own
- [ ] App icons are auto-generated — could be replaced with designed ones
- [ ] Could add: share a single question, couple sync, editing an own question

## Fixes Applied (from Claude Mobile Export)

- En-dashes (`–`) replaced with double hyphens (`--`) in CSS `var()` references
- Curly quotes in CSS replaced with straight quotes (they had silently disabled fonts, filter colours and the card glow)
- Markdown ` ``` ` fences removed from the settings HTML
- Stray "Us app" text before `<!DOCTYPE>` removed
- Theme colour corrected to match `--bg: #090606`
