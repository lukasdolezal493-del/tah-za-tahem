// Po buildu zapíše do dist/sw.js seznam všech souborů a verzi cache podle obsahu.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export function buildServiceWorker(template, files, hash) {
  const list = files.filter((f) => f !== 'sw.js');
  return template
    .replace(/const CACHE = '[^']*';/, `const CACHE = 'tzt-${hash}';`)
    .replace(/const PRECACHE_FILES = \[\];/, `const PRECACHE_FILES = ${JSON.stringify(list)};`);
}

function walk(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const dist = 'dist';
  const files = walk(dist).map((p) => relative(dist, p).split(sep).join('/')).sort();
  const h = createHash('sha256');
  for (const f of files) h.update(f).update(readFileSync(join(dist, f)));
  const hash = h.digest('hex').slice(0, 10);
  const swPath = join(dist, 'sw.js');
  writeFileSync(swPath, buildServiceWorker(readFileSync(swPath, 'utf8'), files, hash));
  console.log(`sw.js: ${files.length - 1} souborů, cache tzt-${hash}`);
}
