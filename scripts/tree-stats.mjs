// Statistiky z lichess pro stromy lekcí + výpis děr (častých odpovědí soupeře, které v lekcích chybí).
// Spuštění: npm run tree-stats [slot] — zapíše src/lessons/stats.json a vypíše díry s návrhy Stockfishe.
import { createRequire } from 'node:module';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { Chess } from 'chess.js';
import { LESSONS } from '../src/lessons/index.js';
import { analyseTree } from './tree-core.mjs';
import { createExplorer } from './lichess.mjs';
import { parseInfo, parseBestMove } from '../src/engine/uci.js';
import { toCzechSan } from '../src/chess/notation.js';

const require = createRequire(import.meta.url);
const STATS = 'src/lessons/stats.json';
const only = process.argv[2];
const minPath = Number(process.env.MIN_PATH || 0.02);

// --- Stockfish: top 3 tahy (multipv) ---
let onLine = () => {};
const sf = require('stockfish')('lite-single', (l) => onLine(l));
const send = (c) => sf.processCommand(c);
await new Promise((r) => { onLine = (l) => { if (l.startsWith('readyok')) r(); }; send('uci'); send('setoption name MultiPV value 3'); send('isready'); });

async function top3(fen) {
  const lines = {};
  const done = new Promise((resolve) => {
    onLine = (l) => {
      const i = parseInfo(l);
      if (i?.pv?.length) lines[i.multipv] = i;
      if (parseBestMove(l) !== undefined) resolve();
    };
  });
  send('position fen ' + fen);
  send('go depth 16');
  await done;
  const white = fen.split(' ')[1] === 'w';
  return Object.values(lines).map((i) => {
    const c = new Chess(fen);
    const m = c.move({ from: i.pv[0].slice(0, 2), to: i.pv[0].slice(2, 4), promotion: i.pv[0][4] });
    const sc = i.score.mate !== undefined ? `mat ${i.score.mate}` : ((white ? 1 : -1) * i.score.cp / 100).toFixed(1);
    return `${toCzechSan(m.san)} (${sc})`;
  });
}

const explorer = createExplorer({ cachePath: '.cache/lichess.json' });
const groups = new Map();
for (const l of LESSONS) {
  const k = l.slot ? `${l.slot}/${l.option}` : l.group;
  if (only && !k.startsWith(only)) continue;
  if (!groups.has(k)) groups.set(k, []);
  groups.get(k).push(l);
}

const stats = existsSync(STATS) ? JSON.parse(readFileSync(STATS, 'utf8')) : {};
try {
  for (const [k, lessons] of groups) {
    console.log(`\n=== ${k} ===`);
    const r = await analyseTree({ lessons, color: lessons[0].color, stats: explorer.stats, optionKey: k, minPath });
    Object.assign(stats, r.stats);
    explorer.save();
    console.log('linie na lekci:', JSON.stringify(r.linesPerLesson));
    const holes = r.missing.sort((a, b) => b.pathShare * b.share - a.pathShare * a.share);
    for (const h of holes) {
      const c = new Chess(h.fen);
      const m = c.move(h.san);
      const tip = await top3(c.fen());
      const num = `${h.fen.split(' ')[5]}${h.fen.split(' ')[1] === 'w' ? '.' : '…'}`;
      console.log(`  ${(h.pathShare * h.share * 100).toFixed(1).padStart(5)} %  [${h.owner}] po ${h.path.split(' ')[0].slice(0, 0)}${num} ${toCzechSan(m.san)} (${Math.round(h.share * 100)} % v pozici, cesta ${Math.round(h.pathShare * 100)} %) → ${tip.join(', ')}`);
      console.log(`           FEN před: ${h.fen}`);
    }
    if (!holes.length) console.log('  žádné díry');
  }
} finally {
  explorer.save();
  writeFileSync(STATS, JSON.stringify(stats));
  if (sf.terminate) sf.terminate();
}
process.exit(0);
