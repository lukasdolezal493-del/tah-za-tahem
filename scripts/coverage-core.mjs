// Pokrytí: jak dlouho zůstávají Lukyho partie v lekcích. Čistá logika (bez sítě).
import { parseGamePgn } from '../src/games/pgn.js';
import { findDeviation } from '../src/games/repertoire.js';
import { formatLine, toCzechSan } from '../src/chess/notation.js';

/** Půltah, kterým končí 6. tah hráče dané barvy (bílý: 11, černý: 12). */
const sixthMovePly = (color) => (color === 'w' ? 11 : 12);

/**
 * @param {{pgn: string, myColor: 'w'|'b'}[]} games
 * @param {object[]} lessons všechny lekce (filtr podle barvy uvnitř)
 * @param {object} [opts] třetí parametr pro findDeviation (výběr, statistiky)
 */
export function coverageReport(games, lessons, opts) {
  const byColor = { w: { n: 0, inBook6: 0, sumPly: 0 }, b: { n: 0, inBook6: 0, sumPly: 0 } };
  const exits = new Map();
  let total = 0;
  for (const g of games) {
    let p;
    try {
      p = parseGamePgn(g.pgn);
    } catch {
      continue;
    }
    total++;
    const c = byColor[g.myColor];
    c.n++;
    const d = findDeviation(lessons.filter((l) => l.color === g.myColor), { ...p, myColor: g.myColor }, opts);
    const ply = d.status === 'odbocka' ? d.ply : d.status === 'podle-planu' ? (d.reason === 'konec-partie' ? Infinity : d.ply + 1) : 1;
    if (ply > sixthMovePly(g.myColor)) c.inBook6++;
    c.sumPly += Number.isFinite(ply) ? ply : p.sanEn.length;
    if (d.status === 'odbocka') {
      const name = `${g.myColor}: ${formatLine(p.fens[0], p.sanEn.slice(0, d.ply).map(toCzechSan))}`;
      exits.set(name, (exits.get(name) ?? 0) + 1);
    }
  }
  const out = (c) => ({ n: c.n, inBook6: c.inBook6, avgPly: c.n ? Math.round((c.sumPly / c.n) * 10) / 10 : 0 });
  return {
    total,
    byColor: { w: out(byColor.w), b: out(byColor.b) },
    topExits: [...exits].map(([name, count]) => ({ key: name, count })).sort((a, b) => b.count - a.count).slice(0, 15),
  };
}
