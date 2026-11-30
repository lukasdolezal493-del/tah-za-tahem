// Stáhne databázi úloh lichess (CC0), vybere úlohy pro témata programu a zapíše public/puzzles/<téma>.json.
// Spuštění: npm run puzzles
import { readFileSync, createWriteStream, existsSync, mkdirSync, renameSync, writeFileSync, statSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { createZstdDecompress } from 'node:zlib';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { dataFrames, parseRow, accept, better, bandOf, BANDS, toAppPuzzle, isLegal } from './puzzles-core.mjs';
import { THEMES } from '../src/puzzles/themes.js';

const URL = 'https://database.lichess.org/lichess_db_puzzle.csv.zst';
const FILE = '.cache/lichess_db_puzzle.csv.zst';
const OUT = 'public/puzzles';

if (!existsSync(FILE)) {
  mkdirSync('.cache', { recursive: true });
  console.log('Stahuju databázi úloh…');
  const res = await fetch(URL);
  if (!res.ok) throw new Error('Stažení selhalo: ' + res.status);
  await pipeline(Readable.fromWeb(res.body), createWriteStream(FILE + '.part'));
  renameSync(FILE + '.part', FILE);
}

// téma → pásmo → nejlepší kandidáti (průběžně ořezávané, ať nedojde paměť)
const KEEP = BANDS.perBand * 4;
const buckets = new Map(THEMES.map((t) => [t.id, new Map()]));
let rows = 0;
let accepted = 0;
const unzip = createZstdDecompress();
const raw = readFileSync(FILE);
(async () => {
  for (const f of dataFrames(raw)) if (!unzip.write(f)) await new Promise((r) => unzip.once('drain', r));
  unzip.end();
})();
const rl = createInterface({ input: unzip, crlfDelay: Infinity });
for await (const line of rl) {
  rows++;
  const p = parseRow(line);
  if (!p || !accept(p)) continue;
  accepted++;
  for (const t of p.themes) {
    const bt = buckets.get(t);
    if (!bt) continue;
    const b = bandOf(p.rating);
    if (!bt.has(b)) bt.set(b, []);
    const list = bt.get(b);
    list.push(p);
    if (list.length > KEEP * 2) { list.sort(better); list.length = KEEP; }
  }
}
console.log(`Řádků ${rows}, prošlo filtrem ${accepted}`);

mkdirSync(OUT, { recursive: true });
let total = 0;
for (const { id, title } of THEMES) {
  const out = [];
  for (const list of buckets.get(id).values()) {
    const good = list.sort(better).map(toAppPuzzle).filter(isLegal);
    out.push(...good.slice(0, BANDS.perBand));
  }
  out.sort((a, b) => a.rating - b.rating);
  const path = `${OUT}/${id}.json`;
  writeFileSync(path, JSON.stringify(out));
  const kb = statSync(path).size / 1024;
  total += kb;
  console.log(`${title.padEnd(22)} ${String(out.length).padStart(4)} úloh  ${kb.toFixed(1)} kB`);
}
console.log(`Celkem ${total.toFixed(1)} kB`);
