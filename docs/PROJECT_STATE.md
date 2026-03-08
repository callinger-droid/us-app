# Us App — Project State

## What It Is

A couples conversation card app (PWA) with Tinder-style swipe mechanics. Dark luxe aesthetic with gold accents, designed for mobile-first use. Originally prototyped in Claude's mobile app and exported.

## Tech Stack

- Single-file vanilla HTML/CSS/JS (`index.html`)
- No build step, no dependencies, no framework
- PWA: `manifest.json`, `sw.js` (service worker with offline caching)
- AI question generation via Anthropic Messages API (client-side, user provides own API key)
- All state in `localStorage`

## File Structure

```
Us_App/
├── index.html        ← entire app (HTML + CSS + JS, ~1100 lines)
├── manifest.json     ← PWA manifest (standalone, portrait, dark theme)
├── sw.js             ← service worker (cache-first, network-first for API)
├── icon.svg          ← vector app icon (gold "Us" on dark)
├── icon-192.png      ← PWA icon 192px
├── icon-512.png      ← PWA icon 512px
├── docs/
│   └── PROJECT_STATE.md
└── Us app.css         ← original export from Claude mobile (archived, not used)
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

**Total base questions: ~335 + AI-generated**

## Key Mechanics

### Swiping & Voting
- Swipe right (or tap heart) = love (+1 score)
- Swipe left (or tap X) = skip (-1 score)
- Questions with score < -4 are filtered out of the deck
- Votes feed AI learning but do NOT cause repeats

### No-Repeat Deck System
- Every question seen gets added to a `seenSet` (persisted in localStorage as `dv_seen`)
- `buildDeck()` prioritises unseen questions, shuffled randomly
- Once all questions in current filter have been seen, the tracker resets and reshuffles with a toast
- Reset Preferences also clears the seen tracker

### AI Question Generation
- Requires user's Anthropic API key (stored locally, never sent elsewhere)
- Triggers automatically every 10 loves
- Sends 12 random loved questions as taste signal
- Generates 20 new questions across all categories
- Uses `claude-sonnet-4-20250514` model
- AI questions stored in localStorage (`dv_ai_q`), can be cleared separately

### Screens
1. **Main** — card stack with category filters, swipe area, love/skip buttons
2. **Loved** — list of all loved questions, sorted by score
3. **Settings** — stats, API key input, reset options

## localStorage Keys

| Key | Content |
|---|---|
| `dv_votes` | `{questionId: score}` object |
| `dv_seen` | Array of seen question IDs |
| `dv_ai_q` | Array of AI-generated question objects |
| `dv_api_key` | Anthropic API key string |
| `dv_ai_count` | Total AI questions generated (number) |

## Hosting

### Local (for testing on your phone)

**Step 1 — Start the server:**
Open Terminal (search "Terminal" in Spotlight) and paste:
```bash
cd ~/Us_App && python3 -m http.server 8888
```
Leave Terminal open. You'll see "Serving HTTP on :: port 8888".

If you get "address already in use", change `8888` to `9000` or `3000`.

**Step 2 — Find your Mac's IP:**
Open a new Terminal tab (Cmd+T) and paste:
```bash
ifconfig | grep "inet " | grep -v 127.0.0.1
```
Look for the number starting with `192.168.` — that's your IP.

(Alternative commands if that's confusing: `ipconfig getifaddr en0` or `ipconfig getifaddr en1`)

**Step 3 — Open on your phone:**
- Make sure your phone is on the **same wifi** as your Mac
- Open Safari and go to: `http://192.168.x.x:8888` (use your actual IP from step 2)
- The app should load

**Step 4 — Install as an app:**
- iOS: tap the **Share button** (square with up arrow) > **Add to Home Screen** > **Add**
- Android: tap the three-dot menu > **Add to Home Screen**
- It now looks and feels like a real app on your phone

**To stop the server:** go back to Terminal and press Ctrl+C.

### GitHub Pages (permanent link, shareable with friends)
Not yet set up. Requires:
1. Install GitHub CLI: `brew install gh`
2. Log in: `gh auth login` (follow the prompts)
3. Create repo and push:
   ```bash
   cd ~/Us_App
   gh repo create us-app --public --source=. --push
   ```
4. Go to github.com > your repo > Settings > Pages > Deploy from branch `main` / root
5. Live at `https://<username>.github.io/us-app/`
6. Share that URL with anyone — they open it, Add to Home Screen, done

## Known Issues / Future Work

- [ ] `Us app.css` (original export) can be deleted — it's archived only
- [ ] App icons are auto-generated from SVG via `qlmanage` — could be replaced with designed icons
- [ ] No git remote yet — need `gh` CLI to push to GitHub
- [ ] AI generation uses `dangerouslyAllowBrowser` pattern (API key in client) — fine for personal use, not for public distribution
- [ ] Service worker caches Google Fonts on first load but font files themselves may need explicit caching for true offline
- [ ] Could add: share individual questions, export loved list, couple sync via shared link

## Fixes Applied (from Claude Mobile Export)

- 37 lines of en-dash (`–`) replaced with double-hyphen (`--`) in CSS `var()` references
- 2 markdown ` ``` ` fences removed from settings HTML block
- Stray "Us app" text before `<!DOCTYPE>` removed
- Theme colour corrected to match `--bg: #090606`
