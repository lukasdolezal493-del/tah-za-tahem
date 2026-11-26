// Zkopíruje jednovláknový „lite" Stockfish do public/engine (stockfish.js + stockfish.wasm).
import { copyFileSync, cpSync, mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const binDir = join('node_modules', 'stockfish', 'bin');
const files = readdirSync(binDir);
const js = files.find((f) => /^stockfish-\d+-lite-single\.js$/.test(f));
const wasm = files.find((f) => /^stockfish-\d+-lite-single\.wasm$/.test(f));
if (!js || !wasm) throw new Error('Nenašel jsem lite-single Stockfish v ' + binDir);
mkdirSync(join('public', 'engine'), { recursive: true });
copyFileSync(join(binDir, js), join('public', 'engine', 'stockfish.js'));
copyFileSync(join(binDir, wasm), join('public', 'engine', 'stockfish.wasm'));
console.log('Stockfish zkopírován:', js, wasm);

// Grafika šachovnice (figury, šipky) z cm-chessboard do public/cm
const cm = join('node_modules', 'cm-chessboard', 'assets');
cpSync(join(cm, 'pieces'), join('public', 'cm', 'pieces'), { recursive: true });
cpSync(join(cm, 'extensions'), join('public', 'cm', 'extensions'), { recursive: true });
console.log('Grafika šachovnice zkopírována.');
