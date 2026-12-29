# Us App — Project State

## What It Is

A couples conversation card app (PWA). It opens on **Tonight**, a short guided sitting of six cards; the full deck, with Tinder-style swipe mechanics, is one tap away as **Browse**. Dark luxe aesthetic with gold accents, designed for mobile-first use. Originally prototyped in Claude's mobile app and exported.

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
├── index.html                  ← entire app (HTML + CSS + JS, ~2200 lines)
├── manifest.json               ← PWA manifest (standalone, portrait, dark theme)
├── sw.js                       ← service worker (offline + updates)
├── icon.svg                    ← vector app icon (gold "Us" on dark)
├── icon-192.png, icon-512.png  ← PWA icons
├── .github/workflows/pages.yml ← deploys the app files (not the notes) to GitHub Pages
├── CLAUDE.md                   ← rules for AI coding sessions
└── docs/                       ← PROJECT_STATE.md, SESSION_KICKOFF.md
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

**Total base questions: 335 (`BASE_Q`) + AI-generated**

## Key Mechanics

### Tonight (the sitting)
- The app opens on the Home screen: **Begin** deals a sitting; "Browse the whole deck" opens the swipe deck
- A sitting is 6 cards that run light to deep (`TONIGHT_ARC`), then stops. Dealt by `dealTonight()`
- Depth comes from the category for now (`CAT_DEPTH`): Surface, Faves, Would You Rather = 1; Hypotheticals, Wild, Thought = 2; Deep, Spicy = 3. This is a stand-in until each card has its own depth tag
- The first card is one of 14 warm openers (`OPENERS`) while any are unused. A depth 3 card never comes first
- Cards not yet dealt in a sitting come before repeats, and cards not yet met in Browse come before ones that were. The two cards at each depth come from different categories where possible. Hidden ("Not for us") cards are never dealt
- Controls: **Next** (**Finish** on the last card), an optional **Keep**, and a small previous-card arrow. Nobody rates a card
- Each card says who answers first: "Listener answers first" on cards 1, 3, 5 and "Reader answers first" on 2, 4, 6. It assumes one person holds the phone and reads all evening
- "Either of you can pass · no reason needed" stays on screen under the card
- **Keep** puts the card in Loved (score 1). Switching it off takes it out again. It does not trigger AI generation
- End screen: "Keep one from tonight?" (the six cards, tap to keep or let go) and "Same time next week?" (a calendar file, `us-next-week.ics`, for a week after the sitting began, to the nearest quarter hour, 45 minutes long, with a reminder 30 minutes before)
- Closing with ✕ part-way keeps the sitting: Home then offers "Continue · card X of 6" and "Deal a new evening". It survives a reload, and is dropped after 12 hours
- Home's subtitle counts finished sittings ("3 evenings so far")

### Voting (Browse)
- **Love** (swipe right / heart): score +1. A score above 0 puts the question in Loved
- **Skip for now** (swipe left / ✕): neutral, no score change; the question returns next round
- **Not for us** (⊘): hides the question until restored in Settings
- **Undo**: reverses up to 50 actions, including a round reset. Kept in memory only (lost on reload); also cleared by restore hidden, resets and backup import

### Deck and Rounds
- A round is every unseen, non-hidden question in the current category, shuffled (`buildDeck()`)
- When a category runs out, only that category's seen marks are cleared and a fresh round starts (with a toast). Seen marks are shared, so cards seen under "All" count as seen in their category and vice versa
- The header counter reads `X of Y · N loved`: seen this round / non-hidden questions in this category, then total loved

### AI Question Generation
- Triggers 1.5s after a new love brings the loved total to a multiple of 10 (key saved). The heart shows an "AI" badge when the next new love will do it
- Sends 12 random loved questions plus the couple description; asks for 20 new ones
- `generateAIQuestions()`: direct `fetch` to `/v1/messages`, model `claude-sonnet-5-6`, effort `low`, structured output (`output_config.format` JSON schema), server-side `fallbacks: 'default'` (with its `anthropic-beta` header)
- The `anthropic-dangerous-direct-browser-access: true` header is required for browser calls
- API replies are validated (`validateAIQuestions()`): known category, non-empty, max 300 characters, no duplicates
- New questions join the rest of the current round; failures show a toast (details in the console)

### Personal Settings
- Optional "years together" (1–100) and a description of the couple (max 300 characters)
- The description is only used in the AI prompt; years are used in the prompt and on cards
- Three base questions (`s3`, `sp36`, `w20`) contain `{after}` or `{last}`, filled in by `qText()`, with generic wording if years is blank. Always display base questions through `qText()`

### Screens
1. **Home** (`homeScreen`) — Begin or continue a Tonight sitting, Browse, Loved, Settings
2. **Tonight** (`tonightScreen`) — the sitting, then its end screen
3. **Browse** (`mainScreen`) — category filters, card stack, undo / skip / love / not for us. ← returns to Home
4. **Loved** — sorted by score; tap a question to open its card, ✕ to remove it, ⇪ to share the list (share sheet, or copy to clipboard)
5. **Settings** — stats, about you two, API key (save/remove), restore hidden, backup export/import, reset preferences (keeps AI questions, years, description, key; clears Tonight history), remove AI questions

Loved and Settings open from Home or Browse, and their back button returns to whichever it was (`backTo`).

### Backup
- Export: `us-backup-YYYY-MM-DD.json` via the share sheet, or a download. **The API key is never included**
- Format: `{app: "us", schema: 2, exportedAt, votes, seen, hidden, acted, aiQuestions, aiGenCount, years, about, tonight: {used, count}}`
- `tonight` is optional, so backups made before Tonight existed still import (Tonight history then starts empty). A sitting in progress is never exported
- Import checks the file (max 20 MB), asks to confirm, then **replaces** everything except the API key. AI questions are restored as saved (no de-duplication, category filter or truncation); only structurally unusable or absurdly large entries are left out, and scores of 0 or below are dropped

### Keyboard and Accessibility
- Browse: `→` love, `←` skip (arrows are ignored while a category button has focus), `H` not for us, `U` undo
- Tonight: `→` next, `←` previous card, `K` keep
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
| `dv_tonight` | `{used, count, current}`: IDs dealt in past sittings, sittings finished, and the sitting in progress (`{ids, i, start, done, was}`) or `null` |
| `<key>_corrupt` | Copy of a damaged `dv_votes`, `dv_seen`, `dv_acted`, `dv_hidden`, `dv_ai_q` or `dv_tonight` value |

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
- An app resumed from the background keeps the old page until fully closed and reopened

## Hosting

### GitHub Pages (the permanent, shareable link)

Every push to `main` deploys automatically. Changes on your computer are **not** live until committed and pushed.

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

- [ ] Not tested on a real iPhone (sharing a backup file, file picker, clipboard, pinch-zoom, the Tonight calendar entry)
- [ ] Tonight has not been watched in use by a couple yet
- [ ] Tonight takes a card's depth from its category and uses a first-guess list of openers, until the deck is edited and tagged
- [ ] The live AI call has not been run end to end with a real key since the request was rewritten
- [ ] No "generate now" button and no retry if generation fails (it next runs at another multiple of 10 loves)
- [ ] The peek card behind the front card is barely visible
- [ ] Mixed naming: "Favorites" / "Loved" / "favourites"
- [ ] An installed app resumed from the background doesn't pick up updates until restarted
- [ ] API key lives in the browser — fine for personal use; each person needs their own
- [ ] App icons are auto-generated — could be replaced with designed ones
- [ ] Could add: share a single question, couple sync, a choice between couple and group questions (see `docs/NEXT_STEPS.md`, item 12)

## Fixes Applied (from Claude Mobile Export)

- En-dashes (`–`) replaced with double hyphens (`--`) in CSS `var()` references
- Curly quotes in CSS replaced with straight quotes (they had silently disabled fonts, filter colours and the card glow)
- Markdown ` ``` ` fences removed from the settings HTML
- Stray "Us app" text before `<!DOCTYPE>` removed
- Theme colour corrected to match `--bg: #090606`
