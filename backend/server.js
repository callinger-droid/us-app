// The Us app's backend. It does two things:
//
//   1. counts which cards people love, so the app can mark the favourites
//   2. collects suggested questions, which wait for approval on the /admin page
//
// One file, no npm packages. Data is kept in a SQLite file (us.db) inside
// DATA_DIR, which on the host must be a folder that survives a redeploy.
//
// Settings (environment variables, none of them stored in this repository):
//   ADMIN_KEY    the password for /admin. Unset, the admin page answers 503.
//   TRUST_PROXY  'true' when the host puts the visitor's address in X-Real-IP
//   GOAT_MIN     loves a card needs before the app marks it gold (default 5)
//   DATA_DIR     where us.db is kept (default: the host's volume, else ./data)
//   PORT         set by the host
'use strict';

const http = require('node:http');
const fs = require('node:fs');
const net = require('node:net');
const path = require('node:path');
const crypto = require('node:crypto');
const { DatabaseSync } = require('node:sqlite');

const PORT = Number(process.env.PORT) || 3000;
const VOLUME = process.env.RAILWAY_VOLUME_MOUNT_PATH || '';
const DATA_DIR = process.env.DATA_DIR || VOLUME || path.join(__dirname, 'data');
const ADMIN_KEY = (process.env.ADMIN_KEY || '').trim();
const TRUST_PROXY = process.env.TRUST_PROXY === 'true';
const GOAT_MIN = Math.max(1, parseInt(process.env.GOAT_MIN, 10) || 5);
// On the host, data outside a volume is lost at the next deploy
const DURABLE = !process.env.RAILWAY_ENVIRONMENT || !!process.env.DATA_DIR || !!VOLUME;

const GOAT_MAX = 30;            // most cards marked gold at once
const MAX_BODY = 100 * 1024;    // bytes
const MAX_IDS = 1500;           // cards one phone can love
const MAX_LOVES = 2000000;      // rows in all; beyond this, new loves are refused
const MAX_PENDING = 1000;       // suggestions waiting; beyond this, new ones are refused
const MAX_PUBLISHED = 500;      // approved questions sent to the app
const Q_MIN = 8;
const Q_MAX = 300;              // the app's own limit for a written question
const CATS = ['surface', 'deep', 'thought', 'spicy', 'wild', 'wyr', 'faves', 'hypo'];
const CARD_ID = /^[a-z]{1,8}\d{1,7}$/;          // s12, wyr8, fd35, and c7 for an approved suggestion
const DEVICE_ID = /^[A-Za-z0-9_-]{16,64}$/;
const HOUR = 3600000;
const DAY = 24 * HOUR;

// ── Storage ──
fs.mkdirSync(DATA_DIR, { recursive: true });
const db = new DatabaseSync(path.join(DATA_DIR, 'us.db'));
db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA synchronous = NORMAL;
  CREATE TABLE IF NOT EXISTS loves (
    device TEXT NOT NULL,
    card   TEXT NOT NULL,
    at     INTEGER NOT NULL,
    PRIMARY KEY (device, card)
  ) WITHOUT ROWID;
  CREATE INDEX IF NOT EXISTS loves_card ON loves (card);
  CREATE TABLE IF NOT EXISTS suggestions (
    id      INTEGER PRIMARY KEY AUTOINCREMENT,
    q       TEXT NOT NULL,
    key     TEXT NOT NULL UNIQUE,
    cat     TEXT NOT NULL,
    aud     TEXT NOT NULL DEFAULT 'a',
    status  TEXT NOT NULL DEFAULT 'pending',
    at      INTEGER NOT NULL,
    decided INTEGER
  );
`);

const sql = {
  lovesOf: db.prepare('SELECT card FROM loves WHERE device = ?'),
  addLove: db.prepare('INSERT OR IGNORE INTO loves (device, card, at) VALUES (?, ?, ?)'),
  dropLove: db.prepare('DELETE FROM loves WHERE device = ? AND card = ?'),
  dropCard: db.prepare('DELETE FROM loves WHERE card = ?'),
  loveCount: db.prepare('SELECT COUNT(*) AS n FROM loves'),
  deviceCount: db.prepare('SELECT COUNT(DISTINCT device) AS n FROM loves'),
  top: db.prepare('SELECT card, COUNT(*) AS n FROM loves GROUP BY card HAVING n >= ? ORDER BY n DESC, card LIMIT ?'),
  allCounts: db.prepare('SELECT card, COUNT(*) AS n, MAX(at) AS last FROM loves GROUP BY card ORDER BY n DESC, card'),
  published: db.prepare("SELECT id, q, cat, aud FROM suggestions WHERE status = 'approved' ORDER BY id LIMIT ?"),
  pendingCount: db.prepare("SELECT COUNT(*) AS n FROM suggestions WHERE status = 'pending'"),
  addSuggestion: db.prepare('INSERT OR IGNORE INTO suggestions (q, key, cat, aud, at) VALUES (?, ?, ?, ?, ?)'),
  suggestions: db.prepare('SELECT id, q, cat, aud, status, at, decided FROM suggestions ORDER BY id DESC'),
  suggestion: db.prepare('SELECT id, q, key, cat, aud, status FROM suggestions WHERE id = ?'),
  byKey: db.prepare('SELECT id FROM suggestions WHERE key = ?'),
  decide: db.prepare('UPDATE suggestions SET q = ?, key = ?, cat = ?, aud = ?, status = ?, decided = ? WHERE id = ?'),
  dropSuggestion: db.prepare('DELETE FROM suggestions WHERE id = ?')
};

function transaction(work) {
  db.exec('BEGIN IMMEDIATE');
  try {
    const result = work();
    db.exec('COMMIT');
    return result;
  } catch (e) {
    db.exec('ROLLBACK');
    throw e;
  }
}

// The cards' wording, so the admin page can show more than an id. Written by
// tools/review-refresh.js; the server works without it.
let deck = {};
try { deck = JSON.parse(fs.readFileSync(path.join(__dirname, 'deck.json'), 'utf8')); } catch (e) {}
const ADMIN_PAGE = fs.readFileSync(path.join(__dirname, 'admin.html'));

// ── Small helpers ──
const sha = text => crypto.createHash('sha256').update(text).digest();
const tidy = text => String(text).replace(/\s+/g, ' ').trim();
const keyOf = text => tidy(text).toLowerCase();

function clientIp(req) {
  if (TRUST_PROXY) {
    const ip = req.headers['x-real-ip'];
    if (typeof ip === 'string' && net.isIP(ip.trim())) return ip.trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

// Counts per name within a window. allow() is false once the limit is passed.
const windows = new Map();
function allow(name, limit, ms) {
  const now = Date.now();
  let w = windows.get(name);
  if (!w || w.until <= now) { w = { n: 0, until: now + ms }; windows.set(name, w); }
  w.n++;
  return w.n <= limit;
}
function used(name) {
  const w = windows.get(name);
  return w && w.until > Date.now() ? w.n : 0;
}
setInterval(() => {
  const now = Date.now();
  for (const [name, w] of windows) if (w.until <= now) windows.delete(name);
}, 10 * 60000).unref();

function send(res, status, body, headers = {}) {
  const text = typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body);
  res.writeHead(status, {
    'Content-Type': typeof body === 'string' ? 'text/plain; charset=utf-8' : 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'Access-Control-Allow-Origin': '*',
    ...headers
  });
  res.end(text);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const parts = [];
    req.on('data', part => {
      size += part.length;
      if (size > MAX_BODY) { reject(new Error('too large')); req.destroy(); return; }
      parts.push(part);
    });
    req.on('end', () => {
      try {
        const value = JSON.parse(Buffer.concat(parts).toString('utf8'));
        if (value === null || typeof value !== 'object' || Array.isArray(value)) throw new Error('not an object');
        resolve(value);
      } catch (e) { reject(e); }
    });
    req.on('error', reject);
  });
}

// ── What the app reads ──
let communityCache = null;
function community() {
  if (communityCache && communityCache.until > Date.now()) return communityCache.body;
  const body = JSON.stringify({
    v: 1,
    min: GOAT_MIN,
    goat: sql.top.all(GOAT_MIN, GOAT_MAX).map(row => [row.card, row.n]),
    questions: sql.published.all(MAX_PUBLISHED).map(row => ({ id: 'c' + row.id, cat: row.cat, aud: row.aud, q: row.q }))
  });
  communityCache = { body, until: Date.now() + 60000 };
  return body;
}

// ── What the app sends ──
// The whole list of cards a phone loves, each time it changes. Sending the
// list rather than "+1" means a repeat or a retry can never count twice.
function saveLoves(req, res, body) {
  const ip = clientIp(req);
  if (!allow('loves:' + ip, 120, HOUR)) return send(res, 429, { error: 'slow down' });
  if (typeof body.device !== 'string' || !DEVICE_ID.test(body.device)) return send(res, 400, { error: 'bad device' });
  if (!Array.isArray(body.ids) || body.ids.length > MAX_IDS) return send(res, 400, { error: 'bad ids' });
  if (!body.ids.every(id => typeof id === 'string' && CARD_ID.test(id))) return send(res, 400, { error: 'bad ids' });

  const device = sha(body.device).toString('hex');
  const want = new Set(body.ids);
  const have = new Set(sql.lovesOf.all(device).map(row => row.card));
  const add = [...want].filter(id => !have.has(id));
  const drop = [...have].filter(id => !want.has(id));

  if (add.length) {
    // A phone not seen before: limited per address, so one visitor can't pose as a crowd
    if (!have.size && !allow('newdevice:' + ip, 40, DAY)) return send(res, 429, { error: 'slow down' });
    if (sql.loveCount.get().n + add.length > MAX_LOVES) return send(res, 503, { error: 'full' });
  }
  if (add.length || drop.length) {
    const now = Date.now();
    transaction(() => {
      drop.forEach(id => sql.dropLove.run(device, id));
      add.forEach(id => sql.addLove.run(device, id, now));
    });
  }
  send(res, 200, { ok: true, n: want.size });
}

function saveSuggestion(req, res, body) {
  const ip = clientIp(req);
  if (!allow('suggest:' + ip, 10, DAY)) return send(res, 429, { error: 'slow down' });
  if (typeof body.q !== 'string') return send(res, 400, { error: 'bad question' });
  const q = tidy(body.q);
  if (q.length < Q_MIN || q.length > Q_MAX) return send(res, 400, { error: 'bad length' });
  const cat = CATS.includes(body.cat) ? body.cat : 'surface';
  // A question already sent (waiting, approved or rejected) is simply accepted again
  if (!sql.byKey.get(keyOf(q))) {
    if (sql.pendingCount.get().n >= MAX_PENDING) return send(res, 503, { error: 'full' });
    sql.addSuggestion.run(q, keyOf(q), cat, cat === 'spicy' ? 'c' : 'a', Date.now());
  }
  send(res, 200, { ok: true });
}

// ── Admin ──
// The key travels in the Authorization header. Wrong guesses are limited per
// visitor and in total; a restart clears the counts.
function adminAllowed(req, res) {
  if (!ADMIN_KEY) { send(res, 503, { error: 'ADMIN_KEY is not set' }); return false; }
  const ip = clientIp(req);
  if (used('badkey:' + ip) >= 5 || used('badkey') >= 20) { send(res, 429, { error: 'locked' }); return false; }
  const given = /^Bearer (.+)$/.exec(req.headers.authorization || '');
  if (given && crypto.timingSafeEqual(sha(given[1].trim()), sha(ADMIN_KEY))) return true;
  allow('badkey:' + ip, 5, 15 * 60000);
  allow('badkey', 20, 15 * 60000);
  send(res, 401, { error: 'wrong key' });
  return false;
}

function adminData(res) {
  send(res, 200, {
    goatMin: GOAT_MIN,
    durable: DURABLE,
    phones: sql.deviceCount.get().n,
    loves: sql.allCounts.all().map(row => [row.card, row.n, row.last]),
    suggestions: sql.suggestions.all(),
    deck
  });
}

function adminDecide(res, body) {
  const row = Number.isInteger(body.id) ? sql.suggestion.get(body.id) : null;
  if (!row) return send(res, 404, { error: 'not found' });
  const status = { approve: 'approved', reject: 'rejected', pending: 'pending' }[body.action];

  if (body.action === 'delete') {
    transaction(() => { sql.dropSuggestion.run(row.id); sql.dropCard.run('c' + row.id); });
  } else if (status) {
    // The wording, category and audience can be corrected on the way through
    const q = typeof body.q === 'string' ? tidy(body.q) : row.q;
    if (q.length < Q_MIN || q.length > Q_MAX) return send(res, 400, { error: 'bad length' });
    const cat = CATS.includes(body.cat) ? body.cat : row.cat;
    const aud = body.aud === 'a' || body.aud === 'c' ? body.aud : row.aud;
    const clash = sql.byKey.get(keyOf(q));
    if (clash && clash.id !== row.id) return send(res, 409, { error: 'same wording as another suggestion' });
    sql.decide.run(q, keyOf(q), cat, aud, status, Date.now(), row.id);
  } else {
    return send(res, 400, { error: 'bad action' });
  }
  communityCache = null;
  adminData(res);
}

// ── Routes ──
async function handle(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const route = req.method + ' ' + url.pathname;

  if (req.method === 'OPTIONS') {
    return send(res, 204, '', {
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Max-Age': '86400'
    });
  }
  if (route === 'GET /health') return send(res, 200, { ok: true, durable: DURABLE });
  if (route === 'GET /') return send(res, 200, 'Us app backend');
  // The app asks at most every few hours, so the browser need not keep a copy
  if (route === 'GET /api/community') return send(res, 200, Buffer.from(community()));
  if (route === 'GET /admin') {
    return send(res, 200, ADMIN_PAGE, {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Security-Policy': "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
      'Referrer-Policy': 'no-referrer',
      'X-Frame-Options': 'DENY',
      'X-Robots-Tag': 'noindex'
    });
  }
  if (route === 'GET /api/admin/data') return adminAllowed(req, res) && adminData(res);

  if (req.method === 'POST') {
    const known = ['/api/loves', '/api/suggest', '/api/admin/suggestion'].includes(url.pathname);
    if (!known) return send(res, 404, { error: 'not found' });
    // Checked before the body is read, so a locked-out visitor costs nothing
    if (url.pathname.startsWith('/api/admin/') && !adminAllowed(req, res)) return;
    let body;
    try { body = await readBody(req); } catch (e) { return send(res, 400, { error: 'bad request' }); }
    if (url.pathname === '/api/loves') return saveLoves(req, res, body);
    if (url.pathname === '/api/suggest') return saveSuggestion(req, res, body);
    return adminDecide(res, body);
  }
  send(res, 404, { error: 'not found' });
}

const server = http.createServer((req, res) => {
  handle(req, res).catch(e => {
    console.error('Request failed:', e);
    if (!res.headersSent) send(res, 500, { error: 'server error' });
    else res.end();
  });
});
server.requestTimeout = 15000;
server.headersTimeout = 10000;

server.listen(PORT, '0.0.0.0', () => {
  console.log(`listening on ${PORT}; data in ${DATA_DIR}`);
  if (!ADMIN_KEY) console.log('ADMIN_KEY is not set: the admin page is switched off');
  if (!DURABLE) console.log('WARNING: no volume attached, so data will be lost at the next deploy');
});

function stop() {
  server.close(() => { try { db.close(); } catch (e) {} process.exit(0); });
  setTimeout(() => process.exit(0), 5000).unref();
}
process.on('SIGTERM', stop);
process.on('SIGINT', stop);
