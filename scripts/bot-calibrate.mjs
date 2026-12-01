// Kalibrace úrovní Bitvy: sousední úrovně sehrají partie proti sobě (střídají barvy).
// Ověřuje jen POŘADÍ síly (vyšší úroveň má vyhrávat), ne skutečné ELO.
// Použití: node scripts/bot-calibrate.mjs [partií na dvojici=6] [max půltahů=120]
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { Engine } from '../src/engine/engine.js';
import { newBattle, playMove, replay, turn, toReview } from '../src/battle/game.js';
import { botMove, LEVELS } from '../src/battle/bot.js';

const require = createRequire(import.meta.url);
const enginePath = require('stockfish').findEngine('lite-single');
const GAMES = Number(process.argv[2] ?? 6);
const MAX_PLIES = Number(process.argv[3] ?? 120);

/** Stockfish jako podproces, obalený tak, aby vypadal jako Web Worker (pro třídu Engine). */
function nodeWorker() {
  const child = spawn(process.execPath, [enginePath], { stdio: 'pipe' });
  let buf = '';
  const w = {
    onmessage: null,
    postMessage: (cmd) => child.stdin.write(cmd + '\n'),
    terminate: () => child.kill(),
  };
  child.stdout.on('data', (d) => {
    buf += d.toString();
    const lines = buf.split('\n');
    buf = lines.pop();
    for (const l of lines) if (l.trim()) w.onmessage?.({ data: l.trim() });
  });
  return w;
}

const VALUE = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
function material(chess) {
  let s = 0;
  for (const row of chess.board()) for (const p of row) if (p) s += (p.color === 'w' ? 1 : -1) * VALUE[p.type];
  return s;
}

/** Jedna partie: white/black = úroveň. Vrací 1 (bílý vyhrál), 0.5, 0 a PGN. */
const loss = new Map(); // id úrovně → ztráty v setinách pěšce
const toCp = (sc) => (sc.mate !== undefined ? (sc.mate > 0 ? 1000 : -1000) : Math.max(-1000, Math.min(1000, sc.cp)));

async function playGame(eng, white, black) {
  let b = newBattle({ mode: 'duo' });
  while (!b.result && b.uci.length < MAX_PLIES) {
    const lv = turn(b) === 'w' ? white : black;
    const e = eng.get(lv.id);
    const fen = replay(b).fen();
    const uci = await botMove(e, fen, lv);
    // průměrná ztráta na tah (ACPL) měřená silnějším rozborem
    const before = await judge.candidates(fen, { multipv: 1, depth: 10, movetimeMs: 300 });
    b = playMove(b, uci).battle;
    if (!b.result) {
      const after = await judge.candidates(replay(b).fen(), { multipv: 1, depth: 10, movetimeMs: 300 });
      const l = Math.max(0, toCp(before[0].score) + toCp(after[0].score));
      if (!loss.has(lv.id)) loss.set(lv.id, []);
      loss.get(lv.id).push(Math.min(l, 1000));
    }
  }
  let score;
  if (b.result) score = b.result.winner === 'w' ? 1 : b.result.winner === 'b' ? 0 : 0.5;
  else {
    // nedohráno: rozhodne materiál (±3 a víc = výhra), jinak remíza
    const m = material(replay(b));
    score = m >= 3 ? 1 : m <= -3 ? 0 : 0.5;
  }
  const r = toReview(b);
  const pgn = r.sanEn.map((s, i) => (i % 2 === 0 ? `${i / 2 + 1}. ` : '') + s).join(' ');
  return { score, pgn, plies: b.uci.length, result: b.result?.type ?? 'limit' };
}

const judge = new Engine(nodeWorker);
await judge.ready();
const eng = new Map();
for (const l of LEVELS) {
  const e = new Engine(nodeWorker);
  await e.ready();
  eng.set(l.id, e);
}

console.log(`Kalibrace: ${GAMES} partií na dvojici, max ${MAX_PLIES} půltahů\n`);
const samples = [];
for (let i = 0; i < LEVELS.length - 1; i++) {
  const lo = LEVELS[i];
  const hi = LEVELS[i + 1];
  let hiPts = 0;
  const ends = [];
  for (let g = 0; g < GAMES; g++) {
    const hiWhite = g % 2 === 0;
    const res = await playGame(eng, hiWhite ? hi : lo, hiWhite ? lo : hi);
    hiPts += hiWhite ? res.score : 1 - res.score;
    ends.push(`${res.result}/${res.plies}`);
    if (g === 0) samples.push(`${hi.name} (bílé) – ${lo.name}: ${res.pgn}`);
  }
  const pct = Math.round((hiPts / GAMES) * 100);
  console.log(`${hi.name.padEnd(9)} vs ${lo.name.padEnd(9)} ${String(hiPts).padStart(4)}/${GAMES} (${pct} %) ${pct >= 65 ? 'OK' : '!! slabé'}   [${ends.join(', ')}]`);
}
console.log('\nUkázky partií:\n' + samples.join('\n\n'));
console.log('\nPrůměrná ztráta na tah (ACPL, menší = silnější):');
for (const l of LEVELS) {
  const xs = loss.get(l.id) ?? [];
  const big = xs.filter((x) => x >= 300).length;
  const avg = xs.length ? Math.round(xs.reduce((a, c) => a + c, 0) / xs.length) : '-';
  console.log(`${l.name.padEnd(9)} ACPL ${avg}  hrubé chyby (≥3 pěšce) ${big}/${xs.length} tahů`);
}
for (const e of eng.values()) e.terminate();
judge.terminate();
