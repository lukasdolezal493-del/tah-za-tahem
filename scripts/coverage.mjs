// Změří, jak dlouho se partie hráče z chess.com drží lekcí. Spuštění: npm run coverage -- <přezdívka>
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { LESSONS } from '../src/lessons/index.js';
import { normalizeGame } from '../src/games/chesscom.js';
import { coverageReport } from './coverage-core.mjs';

const NICK = process.argv[2];
if (!NICK) { console.error('Zadej přezdívku: npm run coverage -- <přezdívka>'); process.exit(1); }
const CACHE = '.cache/chesscom-games.json';
const UA = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/130' };

async function getJson(url) {
  const r = await fetch(url, { headers: UA });
  if (!r.ok) throw new Error(`chess.com vrátil ${r.status} pro ${url}`);
  return r.json();
}

const cache = existsSync(CACHE) ? JSON.parse(readFileSync(CACHE, 'utf8')) : {};
const { archives } = await getJson(`https://api.chess.com/pub/player/${NICK}/games/archives`);
const games = [];
for (const [i, url] of archives.entries()) {
  // poslední měsíc vždy znovu (může přibýt), starší z cache
  if (!cache[url] || i === archives.length - 1) cache[url] = (await getJson(url)).games ?? [];
  for (const raw of cache[url]) {
    const g = normalizeGame(raw, NICK);
    if (g) games.push({ pgn: g.pgn, myColor: g.myColor });
  }
}
mkdirSync('.cache', { recursive: true });
writeFileSync(CACHE, JSON.stringify(cache));

const r = coverageReport(games, LESSONS);
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
console.log(`Partií: ${r.total}`);
for (const [c, name] of [['w', 'bílé'], ['b', 'černé']]) {
  const x = r.byColor[c];
  console.log(`${name}: ${x.n} partií, v lekci do 6. tahu ${x.inBook6} (${pct(x.inBook6, x.n)} %), průměrná odbočka na půltahu ${x.avgPly}`);
}
console.log('Nejčastější odbočky:');
for (const e of r.topExits) console.log(`  ${String(e.count).padStart(4)}×  ${e.key}`);
