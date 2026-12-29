# Us App — Project State

## What It Is

A conversation card app (PWA). It began as a couples app and now deals for whoever is here: a couple, a first date, friends, a group, or two people who have not put a name to it. It opens on a short guided **sitting** of six to eight cards that run light to deep; the full deck, with Tinder-style swipe mechanics, is one tap away as **Browse**. Dark luxe aesthetic with gold accents, designed for mobile-first use. Originally prototyped in Claude's mobile app and exported.

## Tech Stack

- Single-file vanilla HTML/CSS/JS (`index.html`)
- No build step, no dependencies, no framework (Google Fonts is the only external asset)
- PWA: `manifest.json`, `sw.js` (service worker)
- AI question generation via Anthropic Messages API (called from the browser with the user's own API key)
- All state in `localStorage`; no backend
- Hosted on GitHub Pages, deployed by GitHub Actions on push to `main`

## File Structure

```
(project folder)
├── index.html                  ← entire app (HTML + CSS + JS, ~4250 lines)
├── manifest.json               ← PWA manifest (standalone, portrait, dark theme)
├── sw.js                       ← service worker (offline + updates)
├── icon.svg                    ← vector app icon (gold "Us" on dark)
├── icon-192.png, icon-512.png  ← PWA icons
├── .github/workflows/pages.yml ← deploys the app files (not the notes) to GitHub Pages
├── CLAUDE.md                   ← rules for AI coding sessions
└── docs/                       ← PROJECT_STATE.md, SESSION_KICKOFF.md, NEXT_STEPS.md, COMPETITORS.md
```

## Question Categories

| Category | ID | Count | Colour | Description |
|---|---|---|---|---|
| Surface | `surface` | 60 | `#7aaa7a` | Light, fun, easy openers |
| Deep | `deep` | 60 | `#c87a6a` | Emotional, vulnerable, introspective |
| Thought | `thought` | 60 | `#7a8ec8` | Philosophy, politics, big ideas |
| Spicy | `spicy` | 40 | `#d06080` | Intimacy, attraction, relationship edges |
| Wild | `wild` | 25 | `#a870c8` | Chaotic, absurd, no-rules |
| Would You Rather | `wyr` | 30 | `#e0a040` | Classic either/or dilemmas |
| Faves | `faves` | 30 | `#50b8b0` | Favourite things, memories, preferences |
| Hypotheticals | `hypo` | 30 | `#b088d0` | "If you had to..." scenarios |

**Total base questions: 335 (`BASE_Q`) + 99 extra cards (`EXTRA_Q`) + AI-generated + the user's own**

### Card tags (`CARD_TAGS`)
Every base card has a two-character tag: depth (1 light, 2 middle, 3 deep) and audience (`a` anyone, `c` couple only). `depthOf(q)` and `audOf(q)` read it; an untagged card falls back to its category (`CAT_DEPTH`; Spicy and AI questions count as couple only). 223 base cards are tagged for anyone, of which 21 are deep. The tags were made in one pass by reading each card and have not been reviewed by a person.

### Extra cards (`EXTRA_Q`)
Written for a setting, with `set`, `depth`, `aud` and sometimes `open` (a good first card) on the card itself:

| Set | Ids | Count | Used by |
|---|---|---|---|
| `date` | `fd1`–`fd42` | 42 (16 light, 14 middle, 12 deep) | First date, Not sure yet |
| `social` | `so1`–`so42` | 42 (16 / 14 / 12) | Friends, Group |
| `know15` | `k1`–`k15` | 15, in a fixed order (`n`) | 15 questions |

A card with a `set` only appears in the modes that list that set. Couples therefore never see these cards, and the `know15` cards never appear in Browse.

## Key Mechanics

### Who is here (modes)
Home has a row of chips that sets the `mode`, remembered between visits (pref `mode`). The mode decides which cards fit (`fits(q, modeId)`), what Browse shows, and how a sitting runs. All of it is in the `MODES` table:

| Mode | Chip | Sitting | Cards |
|---|---|---|---|
| `couple` | Two of us | 6 cards, depths 1 1 2 2 3 3 | every base card, AI questions, own questions |
| `date` | First date | 8 cards, 1 1 1 2 2 2 3 3 | the `date` set first, then base cards tagged for anyone; no Spicy |
| `friends` | Friends | 6 cards, 1 1 2 2 3 3 | the `social` set first, then base cards for anyone; no Spicy |
| `group` | Group · 3+ | 8 cards, 1 1 1 2 2 2 3 3 | as Friends. Who starts rotates through four rules ("Reader starts, then go left"…) |
| `unsure` | Not sure yet | 6 cards, 1 1 2 2 2 3 | the `date` set first, then base cards for anyone; no Spicy |
| `know15` | its own button on Home | the 15 `know15` cards in order | only that set |

- `setMode(id)` changes mode: it clears undo, hides the category buttons the mode leaves out, and rebuilds the Browse deck
- Loved, hidden and sitting history are shared across modes
- AI questions are generated for the couple and only appear in `couple`

### The sitting ("Tonight")
- The app opens on the Home screen: **Begin** deals a sitting for the chosen mode; "Browse the whole deck" opens the swipe deck
- A sitting runs light to deep along the mode's `arc`, then stops. Dealt by `dealTonight(modeId)`; started by `startSitting(modeId)`
- The first card is one of the mode's openers (`OPENERS[mode]`, or a card with `open: true`) while any are unused. A depth 3 card never comes first
- Order of preference when dealing: not yet dealt in a sitting, then written for this setting, then not yet met in Browse. Neighbouring cards at a depth come from different categories where possible. Hidden ("Not for us") cards are never dealt
- Controls: **Next** (**Finish** on the last card), an optional **Keep**, and a small previous-card arrow. Nobody rates a card
- Each card says who answers first (the mode's `turn` rule). For two people it swaps every card and assumes one person holds the phone and reads
- The pass line under the card is the mode's (`pass`)
- **Keep** puts the card in Loved (score 1). Switching it off takes it out again. It does not start AI generation during the sitting
- End screen: "Keep one from tonight?" (the cards, tap to keep or let go) and, for modes with `again` (couple, friends), "Same time next week?" (a calendar file, `us-next-week.ics`, for a week after the sitting began, to the nearest quarter hour, 45 minutes long, with a reminder 30 minutes before)
- Closing with ✕ part-way keeps the sitting: Home then offers "Continue · card X of N" (with the mode's name if it differs from the chip selected) and a button to deal a new one. It survives a reload, and is dropped after 12 hours
- Home's subtitle counts finished sittings ("3 sittings so far")

### Features (each in its own marked blocks)
Each feature keeps its styles, markup and script between `▼ name:` and `▲ name:` lines, listens to the app through the event bus, and saves its settings with `getPref` / `setPref`. See "How features plug in" below.

**Celebrate** (`celebrate`): a short sound and a gold flourish at good moments. `celebrate(kind)` with `keep` (two-note chime, sparks), `sizzle` (filtered noise with a shimmer, for a goated card), `finish` (rising flourish, falling flecks) and `milestone` (one bell, a ring). Sounds are synthesised with Web Audio; nothing plays before the first tap. Within 450 ms only one plays, the bigger moment winning. Settings: "Sound and sparkle" (Sound, Effects, Try it). Honours reduced motion. Nobody has listened to the sounds yet.

**Drive** (`drive`): hands-free. A web app cannot appear on CarPlay itself, so Drive behaves like an audio app: it shows each question in large type, plays a silent looping clip so the phone treats the page as playing audio, and registers with the Media Session so a car's or headset's next / previous buttons change the card and the question shows as the "now playing" title. A question is read aloud (`speechSynthesis`) only when asked: the **Read aloud** button, which becomes Stop while it is reading, or the car's play / pause button. Reading every card as it comes up is a setting, off by default (pref `drive.auto`). Big Previous / Read aloud / Next buttons; tapping the card is Next. Cards come from `poolFor('all')` for the current mode, at most 180 characters, in light-to-deep waves; nothing is marked seen or loved. Holds a wake lock. Settings: "Drive" (read every question aloud, speed). Never tried on a real phone or in a car.

**Presence** (`presence`): time together, and going offline. A *session* starts when a card first comes up (sitting or Browse) and ends after 20 minutes with no new card or 5 minutes in the background; time between cards counts, capped at 20 minutes a card. Milestones at 15, 30, 45, 60, 90, 120 minutes and 10, 20, 30, 50 cards show one toast worded for the mode and emit `presence:milestone`. A new sitting opens with a "Phones down" invitation (one phone on the table, the others away); it can be switched off. The sitting holds a wake lock, shows "N min together" after ten minutes, and its end screen sums up minutes, cards and whether the phone stayed in the app. Home shows lifetime time once there is some. Settings: "Time together".

**Goated and own questions** (`goat`): `GOAT` is a hand-picked starter list of 16 base cards standing in for real votes. A goated card gets a gold border, glow and a "★ Goated · an all-time favourite" badge in Browse and sittings, and a star in Loved. "Write your own question" (Home and Settings) opens a screen to add, list and remove the user's own questions (`customQuestions`); they join every mode's deck with a "Yours" mark. "Suggest for everyone" shares the question as text, or opens `COMMUNITY_URL` with it filled in once that constant is set. There is no backend, so nothing is sent anywhere automatically and no votes are collected.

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
- Sends 12 random loved questions plus the couple description; asks for 20 new ones
- `generateAIQuestions()`: direct `fetch` to `/v1/messages`, model `claude-sonnet-5-6`, effort `low`, structured output (`output_config.format` JSON schema), server-side `fallbacks: 'default'` (with its `anthropic-beta` header)
- The `anthropic-dangerous-direct-browser-access: true` header is required for browser calls
- API replies are validated (`validateAIQuestions()`): known category, non-empty, max 300 characters, no duplicates
- New questions join the rest of the current round; failures show a toast (details in the console)
- The request itself has still never been run against the live API

### Personal Settings
- Optional "years together" (1–100) and a description of the couple (max 300 characters)
- The description is only used in the AI prompt; years are used in the prompt and on cards
- Three base questions (`s3`, `sp36`, `w20`) contain `{after}` or `{last}`, filled in by `qText()`, with generic wording if years is blank. Always display base questions through `qText()`

### Screens
1. **Home** (`homeScreen`) — who is here, Begin or continue a sitting, 15 questions, Drive, write your own, Browse, Loved, Settings
2. **Sitting** (`tonightScreen`) — the sitting, then its end screen
3. **Browse** (`mainScreen`) — category filters, card stack, undo / skip / love / not for us. ← returns to Home
4. **Loved** — sorted by score; tap a question to open its card, ✕ to remove it, ⇪ to share the list (share sheet, or copy to clipboard)
5. **Settings** — stats, about you two, API key (save/remove), restore hidden, backup export/import, reset preferences (keeps AI questions, years, description, key; clears Tonight history), remove AI questions

6. **Drive** (`driveScreen`) and **Write your own** (`writeScreen`) — see Features

Loved and Settings open from Home or Browse, and their back button returns to whichever it was (`backTo`). Any element with class `screen` is a screen: `showScreen(id)` shows it and hides the rest.

### How features plug in
- **Events:** `on(name, fn)` and `emit(name, detail)`. The app emits `screen`, `home`, `settings`, `mode`, `card`, `vote`, `keep`, `sitting:start`, `sitting:open`, `sitting:leave`, `sitting:end`, `sitting:close`, `reset` and `import` (details in the comment above `const listeners`). Features emit `presence:milestone` and `goat:added`. A listener that throws is logged and cannot break the app
- **Settings and counters:** `getPref(key, fallback)` and `setPref(key, value)`, all in one `dv_prefs` object. Keys start with the feature's name
- **Blocks:** styles, Home slot, Settings group, top-level markup and script each have a `▼ name:` … `▲ name:` block per feature. Keep a feature's code inside its own blocks; this is what let several be built at once and merged
- **Cards:** `decorateCard(card, q)` puts the classes `goat` and `mine` on the Browse and sitting cards for styles to use

### Backup
- Export: `us-backup-YYYY-MM-DD.json` via the share sheet, or a download. **The API key is never included**
- Format: `{app: "us", schema: 2, exportedAt, votes, seen, hidden, acted, aiQuestions, aiGenCount, years, about, tonight: {used, count}, custom, prefs}`
- `tonight`, `custom` (own questions) and `prefs` (mode and feature settings, including time-together totals) are optional, so older backups still import. A sitting in progress is never exported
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
| `dv_ai_q` | AI question objects `{id, cat, q, ai}` |
| `dv_ai_count` | Total AI questions generated |
| `dv_api_key` | Anthropic API key |
| `dv_years` | Years together |
| `dv_about` | Couple description |
| `dv_tonight` | `{used, count, current}`: IDs dealt in past sittings, sittings finished, and the sitting in progress (`{ids, i, start, done, was, mode}`) or `null` |
| `dv_custom_q` | The user's own questions `{id, cat, q, mine}` |
| `dv_prefs` | One object of small settings: `mode`, `celebrate.sound`, `celebrate.effects`, `drive.auto`, `drive.rate`, `presence.ritual`, `presence.milestones`, `presence.session`, `presence.sitting`, `presence.totalMs`, `presence.longestMs`, `presence.sessions`, `goat.suggested`, `ai.sittingLoved` |
| `<key>_corrupt` | Copy of a damaged `dv_votes`, `dv_seen`, `dv_acted`, `dv_hidden`, `dv_ai_q`, `dv_tonight`, `dv_custom_q` or `dv_prefs` value |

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

## Known Issues / Future Work

Details, context and suggested fixes for each open item are in `docs/NEXT_STEPS.md`.

- [ ] Not tested on a real iPhone (swipe on the new card stack, sharing files, file picker, clipboard, pinch-zoom, the calendar entry, sounds, wake lock, resume reload)
- [ ] Nothing built in the late-December 2026 round has been used by people: modes, new cards, Drive, sound, time together, own questions
- [ ] Drive has never been tried in a car, or with a real headset or lock screen
- [ ] The sounds have never been listened to
- [ ] Card tags, openers, the goated list and the 99 new cards were made in one pass and need a person's review
- [ ] "Goated" is a hand-picked list and suggestions are shared by hand: there is no backend for votes or contributions
- [ ] The live AI call has not been run end to end with a real key since the request was rewritten
- [ ] AI questions are written for a couple and only appear in "Two of us"
- [ ] Couples do not see the new first-date and friends cards
- [ ] The updated deploy workflow has not run yet
- [ ] API key lives in the browser — fine for personal use; each person needs their own
- [ ] App icons are auto-generated — could be replaced with designed ones
- [ ] Could add: share a single question, couple sync, editing an own question

## Fixes Applied (from Claude Mobile Export)

- En-dashes (`–`) replaced with double hyphens (`--`) in CSS `var()` references
- Curly quotes in CSS replaced with straight quotes (they had silently disabled fonts, filter colours and the card glow)
- Markdown ` ``` ` fences removed from the settings HTML
- Stray "Us app" text before `<!DOCTYPE>` removed
- Theme colour corrected to match `--bg: #090606`
