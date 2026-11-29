// Prochází strom lekcí jedné možnosti repertoáru a hledá časté odpovědi soupeře, které ve stromu chybí.
import { parseLine } from '../src/lessons/schema.js';
import { toEpd } from '../src/openings/lookup.js';

/** Sloučený strom: epd → { fen, moves: Map<uci, { san, fen, lessons: Set<id> }> } */
function mergeLessons(lessons) {
  const tree = new Map();
  for (const lesson of lessons) {
    for (const line of lesson.lines) {
      const { san, uci, fens } = parseLine(line.moves);
      uci.forEach((u, i) => {
        const key = toEpd(fens[i]);
        if (!tree.has(key)) tree.set(key, { fen: fens[i], moves: new Map() });
        const node = tree.get(key);
        if (!node.moves.has(u)) node.moves.set(u, { san: san[i], fen: fens[i + 1], lessons: new Set() });
        node.moves.get(u).lessons.add(lesson.id);
      });
    }
  }
  return tree;
}

/**
 * @param {object} o
 * @param {object[]} o.lessons lekce jedné možnosti (stejná barva)
 * @param {'w'|'b'} o.color barva hráče
 * @param {(fen: string) => Promise<{total: number, moves: {uci, san, share}[]}>} o.stats
 * @param {string} o.optionKey např. 'cerne-e4/e5'
 */
export async function analyseTree({ lessons, color, stats, optionKey, maxLearnerMove = 6, minShare = 0.05, maxBranches = 4, minPath = 0.02 }) {
  const tree = mergeLessons(lessons);
  const out = { stats: {}, missing: [], linesPerLesson: Object.fromEntries(lessons.map((l) => [l.id, l.lines.length])) };
  const visited = new Set();
  const startFen = lessons[0] ? parseLine(lessons[0].lines[0].moves).fens[0] : null;
  if (!startFen) return out;

  async function walk(fen, pathShare, learnerMoves, opponentMoved) {
    const key = toEpd(fen);
    if (visited.has(key)) return;
    visited.add(key);
    const node = tree.get(key);
    if (!node) return;
    const turn = fen.split(' ')[1];
    if (turn === color) {
      for (const child of node.moves.values()) await walk(child.fen, pathShare, learnerMoves + 1, opponentMoved);
      return;
    }
    // soupeř na tahu
    if (learnerMoves > maxLearnerMove || pathShare < minPath) return;
    const s = await stats(fen);
    out.stats[key] = { total: s.total, moves: Object.fromEntries(s.moves.map((m) => [m.uci, m.share])) };
    const shareOf = (u) => s.moves.find((m) => m.uci === u)?.share ?? 0;
    if (opponentMoved) {
      const owners = new Set([...node.moves.values()].flatMap((m) => [...m.lessons]));
      const owner = owners.size === 1 ? [...owners][0] : `option:${optionKey}`;
      s.moves
        .filter((m) => m.share >= minShare && !node.moves.has(m.uci))
        .sort((a, b) => b.share - a.share)
        .slice(0, maxBranches)
        .forEach((m) => out.missing.push({ owner, fen, path: key, pathShare, san: m.san, uci: m.uci, share: m.share }));
    }
    for (const [u, child] of node.moves) {
      // první tah soupeře rozděluje sloty → cesta se počítá od něj znovu
      const next = opponentMoved ? pathShare * shareOf(u) : 1;
      await walk(child.fen, next, learnerMoves, true);
    }
  }

  await walk(startFen, 1, 0, false);
  return out;
}
