// Sady figurek do sbírky: přebarvení sprite z cm-chessboard (licence v hlavičce souboru zůstává).
// Spuštění: node scripts/build-pieces.mjs → public/cm/pieces/<sada>.svg
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'cm', 'pieces');

// w/b = přechod těla (nahoře → dole), line = obrys, detail = kresba na tmavých figurkách
export const SETS = {
  bronz: { src: 'standard', w: ['#f0b87a', '#9a5c26'], b: ['#7a4a22', '#2a1507'], line: '#2a1505', detail: '#d4935a' },
  stribro: { src: 'standard', w: ['#ffffff', '#9aa4ae'], b: ['#626b75', '#1a1e23'], line: '#15181c', detail: '#d3dae1' },
  zlato: { src: 'standard', w: ['#fff3b0', '#c8921c'], b: ['#5c4314', '#1a1105'], line: '#2a1a02', detail: '#e8c66a' },
  legenda: { src: 'staunty', w: ['#fff0b8', '#b9862a'], b: ['#6e1414', '#1a0404'], line: '#2a1505', detail: '#f3d98a' },
};

const grad = (id, [a, b]) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;

/** Přebarví sprite: barvu každého fill/stroke určí, podle toho, jestli leží v bílé, nebo černé figurce. */
export function recolor(svg, name, set) {
  const starts = [...svg.matchAll(/<g id="([wb])[kqrbnp]"/g)].map((m) => ({ at: m.index, side: m[1] }));
  const sideAt = (i) => { let s = null; for (const x of starts) if (x.at <= i) s = x.side; return s; };
  const W = `url(#${name}-w)`, B = `url(#${name}-b)`;
  const light = (c) => /^#(fff|ffffff|f0f0f0)$/i.test(c);
  const dark = (c) => /^#(000|000000|1e1e1e|010101|5f5955)$/i.test(c);
  let out = svg.replace(/(fill|stroke)="(#[0-9a-fA-F]{3,6})"/g, (all, attr, c, i) => {
    const side = sideAt(i);
    if (!side) return all;
    if (side === 'w') {
      if (attr === 'fill' && light(c)) return `fill="${/^#ffffff$/i.test(c) && set.src === 'staunty' ? set.detail : W}"`;
      if (dark(c)) return `${attr}="${set.line}"`;
      return all;
    }
    if (attr === 'fill' && dark(c)) return `fill="${/^#5f5955$/i.test(c) || set.src === 'standard' ? B : set.line}"`;
    if (attr === 'stroke' && dark(c)) return `stroke="${set.line}"`;
    if (light(c)) return `${attr}="${set.detail}"`;
    return all;
  });
  // standard: bílé figurky mají obrys na <g> (stroke="#000000") — pokryto výše
  out = out.replace(/(<svg[^>]*>)/, `$1\n<defs>${grad(`${name}-w`, set.w)}${grad(`${name}-b`, set.b)}</defs>`);
  return out;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  for (const [name, set] of Object.entries(SETS)) {
    const src = fs.readFileSync(path.join(dir, `${set.src}.svg`), 'utf8');
    fs.writeFileSync(path.join(dir, `${name}.svg`), recolor(src, name, set));
    console.log(`${name}.svg`);
  }
}
