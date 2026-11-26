import { translateOpening } from './cz-names.js';

/** FEN → klíč databáze (první 4 pole: rozestavění, tah, rošády, en passant). */
export function toEpd(fen) {
  return fen.split(' ').slice(0, 4).join(' ');
}

/** Najde zahájení pro poslední pozici z historie, která je v databázi. */
export function findOpening(db, fenHistory) {
  for (let i = fenHistory.length - 1; i >= 0; i--) {
    const hit = db[toEpd(fenHistory[i])];
    if (hit) return { eco: hit.eco, name: hit.name, nameCz: translateOpening(hit.name) };
  }
  return null;
}
