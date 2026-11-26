import { expect, test } from 'vitest';
import { buildServiceWorker } from '../scripts/sw-build.mjs';

const TEMPLATE = "const CACHE = 'tzt-dev';\nconst PRECACHE_FILES = [];\n// zbytek";

test('do service workeru se zapíšou všechny soubory buildu a verze cache', () => {
  const out = buildServiceWorker(TEMPLATE, ['index.html', 'assets/index-abc.js', 'assets/index-def.css', 'sw.js'], 'h123');
  expect(out).toContain("const CACHE = 'tzt-h123';");
  expect(out).toContain('"assets/index-abc.js"');
  expect(out).toContain('"assets/index-def.css"');
  expect(out).not.toContain('"sw.js"');
  expect(out).toContain('// zbytek');
});
