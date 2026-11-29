import { parseLine } from '../lessons/schema.js';
import { toEpd } from '../openings/lookup.js';
import { toCzechSan } from '../chess/notation.js';

/**
 * Strom repertoáru: pozice (EPD) → tahy, které v ní lekce hrají.
 * Map<epd, Map<uci, { san, lessons: Map<id, title> }>>
 */
export function buildRepertoire(lessons) {
  const rep = new Map();
  rep.positions = new Set();
  for (const lesson of lessons) {
    for (const line of lesson.lines) {
      const { san, uci, fens } = parseLine(line.moves);
      for (const f of fens) rep.positions.add(toEpd(f));
      uci.forEach((u, i) => {
        const key = toEpd(fens[i]);
        if (!rep.has(key)) rep.set(key, new Map());
        const moves = rep.get(key);
        if (!moves.has(u)) moves.set(u, { san: san[i], lessons: new Map() });
        moves.get(u).lessons.set(lesson.id, lesson.title);
      });
    }
  }
  return rep;
}

/** „2. Jf3“ nebo „2… Jc6“ podle pozice před tahem. */
export function moveLabel(fenBefore, sanEn) {
  const [, turn, , , , full] = fenBefore.split(' ');
  return `${full}${turn === 'w' ? '.' : '…'} ${toCzechSan(sanEn)}`;
}

/** Kolik půltahů dopředu hledáme návrat do lekce (přehozené pořadí tahů). */
const REJOIN_PLIES = 6;

const single = (lessons) => (lessons.size === 1 ? [...lessons][0] : null);

/**
 * Kde partie opustila repertoár. `lessons` = lekce barvy, kterou hrál Luky.
 * Výsledky:
 *  - { status: 'bez-lekce' } — pro tuhle barvu nemáme lekce
 *  - { status: 'podle-planu', ply, reason: 'konec-lekce'|'konec-partie', lesson }
 *  - { status: 'odbocka', ply, by: 'ja'|'souper', played, expected: [{label, lesson}], lesson, lessons }
 * ply = číslo půltahu od 1 (u odbočky tah, který odbočil). lesson = {id, title} | null (víc lekcí najednou).
 */
export function findDeviation(lessons, { fens, uci, sanEn, myColor }) {
  const rep = buildRepertoire(lessons);
  let current = new Map();
  for (let i = 0; i < uci.length; i++) {
    const node = rep.get(toEpd(fens[i]));
    const asLesson = (m) => { const s = single(m); return s ? { id: s[0], title: s[1] } : null; };
    if (!node) {
      if (i === 0) return { status: 'bez-lekce' };
      return { status: 'podle-planu', ply: i, reason: 'konec-lekce', lesson: asLesson(current) };
    }
    const hit = node.get(uci[i]);
    if (hit) {
      current = hit.lessons;
      continue;
    }
    // jiné pořadí tahů: partie se během pár půltahů vrátí do pozice z lekce
    const back = [];
    for (let j = i + 1; j <= Math.min(fens.length - 1, i + REJOIN_PLIES); j++) {
      if (rep.positions.has(toEpd(fens[j]))) { back.push(j); break; }
    }
    if (back.length) {
      i = back[0] - 1;
      continue;
    }
    const mover = fens[i].split(' ')[1];
    const expected = [...node.values()].map((m) => ({ label: moveLabel(fens[i], m.san), lesson: asLesson(m.lessons) }));
    return {
      status: 'odbocka',
      ply: i + 1,
      by: mover === myColor ? 'ja' : 'souper',
      played: moveLabel(fens[i], sanEn[i]),
      expected,
      lesson: asLesson(current),
      lessons: [...current].map(([id, title]) => ({ id, title })),
    };
  }
  return { status: 'podle-planu', ply: uci.length, reason: 'konec-partie', lesson: single(current) ? { id: single(current)[0], title: single(current)[1] } : null };
}
