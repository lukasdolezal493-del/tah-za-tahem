import { Chess } from 'chess.js';
import { getOption } from './slots.js';

const TYPES = new Set(['hlavni', 'odbocka', 'past', 'vetev']);
const GROUPS = new Set(['bile', 'cerne-e4', 'cerne-d4']);
const MIN_PLIES = 6;

/** Linie v anglické SAN → tahy, UCI a pozice (fens[0] = výchozí). */
export function parseLine(moves) {
  const chess = new Chess();
  const san = [];
  const uci = [];
  const fens = [chess.fen()];
  moves.trim().split(/\s+/).forEach((m, i) => {
    let mv;
    try {
      mv = chess.move(m);
    } catch {
      mv = null;
    }
    if (!mv) throw new Error(`Neplatný tah ${i + 1}: ${m}`);
    san.push(mv.san);
    uci.push(mv.from + mv.to + (mv.promotion ?? ''));
    fens.push(chess.fen());
  });
  return { san, uci, fens };
}

/** Seznam chyb v lekci (prázdný = v pořádku). */
export function validateLesson(lesson) {
  const errs = [];
  for (const f of ['id', 'title', 'group', 'color', 'intro', 'plan', 'lines']) {
    if (lesson[f] === undefined || lesson[f] === '') errs.push(`chybí pole ${f}`);
  }
  if (errs.length) return errs;
  if (!GROUPS.has(lesson.group)) errs.push(`neznámá skupina ${lesson.group}`);
  if (lesson.color !== 'w' && lesson.color !== 'b') errs.push('barva musí být w nebo b');
  if (!lesson.lines.some((l) => l.type === 'hlavni')) errs.push('chybí hlavní linie');
  if (!getOption(lesson.slot, lesson.option)) errs.push(`neznámý slot/možnost ${lesson.slot}/${lesson.option}`);
  const fb = lesson.fallback;
  if (!Array.isArray(fb) || fb.length < 2 || fb.length > 4 || fb.some((x) => typeof x !== 'string' || !x.trim())) errs.push('fallback musí mít 2–4 neprázdné body');
  const ids = new Set();
  for (const line of lesson.lines) {
    const where = `linie ${line.id}`;
    if (ids.has(line.id)) errs.push(`${where}: duplicitní id`);
    ids.add(line.id);
    if (!TYPES.has(line.type)) errs.push(`${where}: neznámý typ ${line.type}`);
    let parsed;
    try {
      parsed = parseLine(line.moves);
    } catch (e) {
      errs.push(`${where}: ${e.message}`);
      continue;
    }
    if (parsed.san.length < MIN_PLIES) errs.push(`${where}: příliš krátká (${parsed.san.length} půltahů)`);
    for (const k of Object.keys(line.comments ?? {})) {
      if (Number(k) < 1 || Number(k) > parsed.san.length) errs.push(`${where}: komentář k neexistujícímu půltahu ${k}`);
    }
  }
  return errs;
}
