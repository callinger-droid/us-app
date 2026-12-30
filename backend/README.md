# Us app backend

A small server that the app can talk to. It does two things:

1. **Counts loves.** Each phone sends the list of cards it loves. A card loved on enough phones is marked gold ("Goated") in everyone's app.
2. **Collects suggested questions.** A suggestion waits on a private page until the owner approves it. Approved questions join everyone's deck.

The app works without it. Until `COMMUNITY_API` in `index.html` holds this server's address, the app sends nothing anywhere.

**Status (30 December 2026): hosted on Railway, deployed from GitHub, and receiving loves from two phones.** Nobody has yet suggested a question from a phone.

## Files

- `server.js`: the whole server. Node 22.13 or newer, no npm packages. Data is kept in a SQLite file, `us.db`.
- `admin.html`: the owner's page, served at `/admin`.
- `deck.json`: the cards' wording, so the admin page can show a card rather than its id. Rebuilt by `node tools/review-refresh.js` (run from the project folder) after the deck changes.
- `package.json`: only tells the host how to start the server.

## What it stores

- **Loves:** one row per phone and card: a scrambled copy of the phone's random code, the card's id, and the time. No names, no accounts, no addresses, no wording. Spicy cards are counted like any other. The app never sends questions written on the phone or made by AI.
- **Suggestions:** the wording, a category, who it suits, whether it is waiting, approved or turned down, and the time. Nothing about who sent it.

A phone that switches off "Count our loves" in the app's Settings has its rows removed.

## The admin page

Open `/admin` on the server's address and enter the admin key. It shows:

- suggestions waiting, with the wording, category and audience open to correction before Approve or Turn down
- questions already in everyone's app, with a button to take one out
- loves for every card, with a filter, a search, and "Copy as CSV" for a spreadsheet

Five wrong keys from one visitor, or 20 in all, lock the page for 15 minutes. Restarting the service clears a lock.

## Settings

Set on the host, never written into this repository:

| Name | What it does |
|---|---|
| `ADMIN_KEY` | Password for `/admin`. Until it is set, the admin page is switched off. Use a long one. |
| `TRUST_PROXY` | Set to `true` on Railway, so limits apply per visitor and not to everyone at once. |
| `GOAT_MIN` | Loves a card needs before the app marks it gold. Default `5`. At most 30 cards are marked. |
| `DATA_DIR` | Folder for `us.db`. On Railway the attached volume is used without setting this. |

## Run it on this computer

From the project folder:

```sh
cd backend
ADMIN_KEY=test-key node server.js
```

It listens on http://localhost:3000 and keeps its data in `backend/data/`, which Git ignores. The admin page is http://localhost:3000/admin.

To try the app against it, set `COMMUNITY_API` in `index.html` to `http://localhost:3000`, serve the app as usual, and put the line back to the live address before committing.

## Hosting

Runs on Railway as the `web` service in the `us-app` project, at https://web-production-51084338.up.railway.app, with a volume named `web-volume` mounted at `/data`. Deployed on 30 December 2026. `/health` answers `{"ok":true,"durable":true}`; if it ever shows `"durable":false`, the volume has come off and the next deploy would wipe the data.

**Pushing to GitHub deploys it.** Since 30 December 2026 the `web` service is connected to this repository in Railway (service > Settings > Source), with these settings:

| Setting | Value | Why |
|---|---|---|
| Branch | `main` | the same branch that deploys the app |
| Root Directory | `/backend` | Railway builds only this folder. Without it the build fails: the top of the repository has no server |
| Watch Paths | `/backend/**` | only a push that changes something in `backend/` redeploys. A push that touches only the app or the notes leaves the server alone |
| Wait for CI | leave off (not checked from the command line) | switched on, a failed website deploy would hold the backend back |

So after the deck changes, run `node tools/review-refresh.js`, commit `backend/deck.json` with the rest and push: the admin page then shows the new wording by itself. Skipped pushes are listed in Railway under the service's Deployments, behind "Show Skipped". To stop automatic deploys, use Disable in the same Source settings; Disconnect removes the repository altogether.

The service restarts for about half a minute on each deploy. The data stays: it was checked by deploying twice with a test love in place, and again when the repository was connected, when the loves of two phones came through.

To deploy by hand, from the project folder (this worked before the repository was connected and has not been tried since):

```sh
cd backend
railway up --service web --ci
```

**The admin key** was made at random during set-up and is stored only on Railway. To read it: railway.com > project `us-app` > service `web` > Variables > `ADMIN_KEY`. To change it, choosing your own long password in place of the words in capitals:

```sh
cd backend
railway variable set ADMIN_KEY=A-LONG-PASSWORD-OF-YOUR-OWN --service web
```

How it was set up, in case it is ever rebuilt: `railway init --name us-app`, `railway add --service web --variables "TRUST_PROXY=true"`, `railway volume --service <service id> add --mount-path /data` (with the service's name in place of its id, that command crashed), the admin key, `railway up --service web --ci`, then `railway domain --service web`. The repository was connected afterwards in the dashboard: Connect Repo, then the root directory and watch path, and only then Deploy.

The service costs a small amount for as long as it runs.

## Switch it on or off in the app

`const COMMUNITY_API` in `index.html` holds the server's address, starting with `https://` and with no `/` on the end. The app talks to the backend once that line is on the live site, which means committed and pushed. Each phone then starts counting its loves the next time the app is opened, and shows a one-time note saying so.

To switch it off, empty the quotes (`''`) and push. The app then sends nothing anywhere.

## What the app and server say to each other

| Request | Who | What |
|---|---|---|
| `GET /api/community` | app | `{v, min, goat: [[id, count], …], questions: [{id, cat, aud, q}, …]}`. Approved questions have ids `c1`, `c2`, … |
| `POST /api/loves` | app | `{device, ids}`: the whole list of loved cards for one phone. Sending the list, not "+1", means a retry never counts twice. |
| `POST /api/suggest` | app | `{q, cat}`. 8 to 300 characters. A repeat of a known question is accepted and ignored. |
| `GET /api/admin/data` | admin page | Everything the page shows. Needs the key. |
| `POST /api/admin/suggestion` | admin page | `{id, action, q, cat, aud}` with `action` one of `approve`, `reject`, `pending`, `delete`. Needs the key. |
| `GET /health` | host | `{ok, durable}` |

Limits per visitor: 120 love messages an hour, 40 new phones a day, 10 suggestions a day. Card ids must look like `s12` or `wyr8`; `tools/review-refresh.js` stops if a card's id does not.
