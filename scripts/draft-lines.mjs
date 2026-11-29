// Návrhy linií pro díry ve stromu a prodloužení hlavních linií.
// Vstup: JSON soubor [{ lesson, from: 'SAN prefix od začátku včetně odbočky', until: 8 }]
// Výstup: vypíše { lesson, moves } pro každou položku (SAN oddělené mezerou).
// Spuštění: node scripts/draft-lines.mjs vstup.json
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { getLesson } from '../src/lessons/index.js';
import { createExplorer } from './lichess.mjs';
import { draftLine } from './draft-core.mjs';
import { parseInfo, parseBestMove } from '../src/engine/uci.js';

const require = createRequire(import.meta.url);
const MIN_GAMES = 200;

let onLine = () => {};
const sf = require('stockfish')('lite-single', (l) => onLine(l));
const send = (c) => sf.processCommand(c);
await new Promise((r) => { onLine = (l) => { if (l.startsWith('readyok')) r(); }; send('uci'); send('isready'); });

async function best(fen) {
  const done = new Promise((resolve) => { onLine = (l) => { const b = parseBestMove(l); if (b !== undefined) resolve(b); }; });
  send('position fen ' + fen);
  send('go depth 16');
  return done;
}

const explorer = createExplorer({ cachePath: '.cache/lichess.json' });
async function popular(fen) {
  const s = await explorer.stats(fen);
  if (s.total < MIN_GAMES || !s.moves.length) return best(fen);
  return s.moves[0].uci;
}

const items = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const out = [];
try {
  for (const it of items) {
    const lesson = getLesson(it.lesson);
    const moves = await draftLine({
      prefix: it.from.trim().split(/\s+/), color: lesson.color, untilLearnerMove: it.until ?? 8,
      learnerMove: best, opponentMove: popular,
    });
    out.push({ lesson: it.lesson, from: it.from, moves: moves.join(' ') });
    console.log(JSON.stringify(out.at(-1)));
  }
} finally {
  explorer.save();
  if (sf.terminate) sf.terminate();
}
process.exit(0);
