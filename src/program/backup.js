// Záloha do souboru a obnova: všechno, co si appka pamatuje (program, dril, repertoár, vzhled, bitva, rozbor).
export const BACKUP_KEYS = ['tzt-program-v1', 'tzt-srs-v1', 'tzt-repertoar-v1', 'tzt-vzhled-v1', 'tzt-bitva-v1', 'tzt-rozbor-v1', 'tzt-chesscom-user'];
export const BEFORE_RESTORE_KEY = 'tzt-pred-obnovou';
const APP = 'tah-za-tahem';

function collect(storage) {
  const data = {};
  for (const k of BACKUP_KEYS) {
    try {
      const v = storage?.getItem(k);
      if (typeof v === 'string') data[k] = v;
    } catch { /* nedostupné úložiště */ }
  }
  return data;
}

/** Obsah záložního souboru (JSON text). */
export function makeBackup(storage, now = new Date()) {
  return JSON.stringify({ app: APP, version: 1, created: now.toISOString(), data: collect(storage) }, null, 1);
}

/** Název souboru: tah-za-tahem-zaloha-RRRR-MM-DD.json */
export function backupName(now = new Date()) {
  const p = (n) => String(n).padStart(2, '0');
  return `${APP}-zaloha-${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())}.json`;
}

/** Načte zálohu. Současný stav si nejdřív odloží (tzt-pred-obnovou). Vrací { ok, count } nebo { ok: false, error }. */
export function restoreBackup(storage, text) {
  let b;
  try { b = JSON.parse(text); } catch { return { ok: false, error: 'Soubor není záloha (nejde přečíst).' }; }
  if (!b || b.app !== APP || !b.data || typeof b.data !== 'object') return { ok: false, error: 'Tohle není záloha z Tahu za tahem.' };
  const entries = Object.entries(b.data).filter(([k, v]) => BACKUP_KEYS.includes(k) && typeof v === 'string');
  if (!entries.length) return { ok: false, error: 'Záloha je prázdná.' };
  try {
    storage.setItem(BEFORE_RESTORE_KEY, JSON.stringify({ app: APP, version: 1, created: new Date().toISOString(), data: collect(storage) }));
    for (const [k, v] of entries) storage.setItem(k, v);
  } catch {
    return { ok: false, error: 'Nepodařilo se uložit (plné úložiště?).' };
  }
  return { ok: true, count: entries.length, created: typeof b.created === 'string' ? b.created : null };
}
