// Ověří všechny lekce Stockfishem (hloubka 16). Spuštění: node scripts/verify-lessons.mjs [id-lekce]
// Exit code 1 = nějaký tah, který se Luky učí, je podle enginu chyba.
import { createRequire } from 'node:module';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { LESSONS } from '../src/lessons/index.js';
import { checkLine } from './verify-core.mjs';
import { parseInfo, parseBestMove } from '../src/engine/uci.js';

const require = createRequire(import.meta.url);
const DEPTH = Number(process.env.DEPTH || 16);
const CACHE_FILE = '.cache/verify.json';
const cache = existsSync(CACHE_FILE) ? JSON.parse(readFileSync(CACHE_FILE, 'utf8')) : {};

let onLine = () => {};
const engine = require('stockfish')('lite-single', (line) => onLine(line));
const send = (cmd) => engine.processCommand(cmd);

function waitFor(prefix) {
  return new Promise((resolve) => {
    onLine = (l) => { if (l.startsWith(prefix)) resolve(l); };
  });
}

async function evaluate(fen) {
  const key = `${DEPTH}|${fen}`;
  if (cache[key]) return cache[key];
  let info = null;
  const done = new Promise((resolve) => {
    onLine = (l) => {
      const i = parseInfo(l);
      if (i && i.multipv === 1) info = i;
      const b = parseBestMove(l);
      if (b !== undefined) resolve(b);
    };
  });
  send('position fen ' + fen);
  send('go depth ' + DEPTH);
  const bestMove = await done;
  const white = fen.split(' ')[1] === 'w';
  const raw = info?.score ?? { cp: 0 };
  const score = raw.mate !== undefined ? { mate: white ? raw.mate : -raw.mate } : { cp: white ? raw.cp : -raw.cp };
  cache[key] = { bestMove, score };
  return cache[key];
}

const ready = waitFor('readyok');
send('uci');
send('isready');
await ready;

const only = process.argv[2];
let total = 0;
for (const lesson of LESSONS.filter((l) => !only || l.id === only)) {
  for (const line of lesson.lines) {
    const problems = await checkLine({ line, learner: lesson.color, evaluate });
    total += problems.length;
    const mark = problems.length ? '✗' : '✓';
    console.log(`${mark} ${lesson.id} / ${line.id}`);
    for (const p of problems) console.log(`    půltah ${p.ply} ${p.san}: ${p.problem}`);
  }
}
mkdirSync('.cache', { recursive: true });
writeFileSync(CACHE_FILE, JSON.stringify(cache));
console.log(total ? `\nProblémů: ${total}` : '\nVše v pořádku.');
if (engine.terminate) engine.terminate();
process.exit(total ? 1 : 0);
