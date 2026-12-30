// Rebuilds the deck inside tools/review.html from index.html, so the review
// page shows the cards as they are now. Run from the project folder:
//
//   node tools/review-refresh.js
//
// The review page is a working tool, not part of the app: the deploy workflow
// does not copy the tools folder to the live site.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const pagePath = path.join(__dirname, 'review.html');
const src = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

// The source text of `const NAME = …;`, for a value that ends on a line of its own
function block(name, close) {
  const head = `const ${name} = `;
  const start = src.indexOf(head);
  const end = src.indexOf(`\n${close};`, start);
  if (start < 0 || end < 0) throw new Error(`Could not find ${name} in index.html`);
  return src.slice(start + head.length, end + 1 + close.length);
}
// The same, for a value written on one line
function line(name) {
  const m = src.match(new RegExp(`^const ${name} = (.*);\\s*$`, 'm'));
  if (!m) throw new Error(`Could not find ${name} in index.html`);
  return m[1];
}
const value = text => new Function(`return (${text});`)();

const BASE_Q = value(block('BASE_Q', ']'));
const EXTRA_Q = value(block('EXTRA_Q', ']'));
const CARD_TAGS = value(block('CARD_TAGS', '}'));
const OPENERS = value(block('OPENERS', '}'));
const NEEDS_HISTORY = value(line('NEEDS_HISTORY'));
const MODES = value(block('MODES', '}'));
const CAT_DEPTH = value(line('CAT_DEPTH'));
const CAT_LABELS = value(line('CAT_LABELS'));
const goatList = src.match(/\[([^\]]+)\]\s*\.forEach\(id => GOAT\.add\(id\)\)/);
const GOAT = new Set(goatList ? value(`[${goatList[1]}]`) : []);

// The app's own rules (depthOf, audOf, fits), repeated here
const tagOf = q => Object.hasOwn(CARD_TAGS, q.id) ? String(CARD_TAGS[q.id]) : '';
function depthOf(q) {
  const d = Number(q.depth) || Number(tagOf(q)[0]);
  if (d >= 1 && d <= 3) return d;
  return Object.hasOwn(CAT_DEPTH, q.cat) ? CAT_DEPTH[q.cat] : 2;
}
function audOf(q) {
  const a = q.aud || tagOf(q)[1];
  if (a === 'a' || a === 'c') return a;
  return q.cat === 'spicy' ? 'c' : 'a';
}
// A set kept for one kind of night (moodSets) counts as fitting the mode here
function fits(q, m) {
  if (m.strangers && NEEDS_HISTORY.has(q.id)) return false;
  if (q.set) return m.sets.includes(q.set) || Object.values(m.moodSets || {}).some(sets => sets.includes(q.set));
  if (m.fixed) return false;
  if (m.noCats.includes(q.cat)) return false;
  return m.couple || audOf(q) === 'a';
}

const modeIds = Object.keys(MODES);
const cards = [...BASE_Q, ...EXTRA_Q].map(q => {
  const card = {
    id: q.id, cat: q.cat, set: q.set || 'base', depth: depthOf(q), aud: audOf(q), q: q.q,
    open: modeIds.filter(id => fits(q, MODES[id]) && (q.open || (OPENERS[id] || []).includes(q.id))),
    goat: GOAT.has(q.id),
    modes: modeIds.filter(id => fits(q, MODES[id]))
  };
  if (q.n) card.n = q.n;
  if (q.role === 'close') card.close = true;
  return card;
});

const ids = new Set(cards.map(c => c.id));
if (ids.size !== cards.length) throw new Error('Two cards share an id');

const modes = Object.fromEntries(modeIds.map(id => [id, MODES[id].label]));
const json = '{"cards":[\n' + cards.map(c => JSON.stringify(c)).join(',\n') + '\n],\n"modes":' +
  JSON.stringify(modes) + ',\n"cats":' + JSON.stringify(CAT_LABELS) + '}';

const page = fs.readFileSync(pagePath, 'utf8');
const open = '<script id="deck" type="application/json">';
const from = page.indexOf(open);
const to = page.indexOf('</script>', from);
if (from < 0 || to < 0) throw new Error('Could not find the deck block in tools/review.html');
fs.writeFileSync(pagePath, page.slice(0, from + open.length) + json.replace(/</g, '\\u003c') + page.slice(to));

console.log(`Wrote ${cards.length} cards to tools/review.html`);

// The backend's admin page shows each card's wording beside its count of loves.
// The backend only counts ids shaped like the ones below, so a new shape of id
// would never be counted.
const odd = cards.filter(c => !/^[a-z]{1,8}\d{1,7}$/.test(c.id)).map(c => c.id);
if (odd.length) throw new Error(`The backend will not count these ids: ${odd.join(', ')}`);
if (cards.some(c => /^c\d+$/.test(c.id))) throw new Error('Ids like c12 are kept for approved suggestions');
fs.writeFileSync(path.join(root, 'backend', 'deck.json'),
  '{\n' + cards.map(c => `${JSON.stringify(c.id)}:${JSON.stringify([c.cat, c.q])}`).join(',\n') + '\n}\n');
console.log(`Wrote ${cards.length} cards to backend/deck.json`);
