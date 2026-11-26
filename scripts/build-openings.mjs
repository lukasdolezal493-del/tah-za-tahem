// Z lichess TSV (data/openings) vyrobí public/openings.json: { epd: { eco, name } }.
import { readFileSync, writeFileSync } from 'node:fs';
import { Chess } from 'chess.js';

const db = {};
for (const f of ['a', 'b', 'c', 'd', 'e']) {
  const lines = readFileSync(`data/openings/${f}.tsv`, 'utf8').trim().split('\n').slice(1);
  for (const line of lines) {
    const [eco, name, pgn] = line.replace(/\r$/, '').split('\t');
    const chess = new Chess();
    chess.loadPgn(pgn);
    const epd = chess.fen().split(' ').slice(0, 4).join(' ');
    // delší (konkrétnější) název pro stejnou pozici nepřepisuje kratší, první výskyt vyhrává
    if (!db[epd]) db[epd] = { eco, name };
  }
}
writeFileSync('public/openings.json', JSON.stringify(db));
console.log('Pozic:', Object.keys(db).length);
