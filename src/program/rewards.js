// Cesta slávy: odměny za sérii dní v řadě. Čisté funkce bez DOM.
// Odměny zůstávají navždy; při přerušené sérii se jen znovu šplhá (odemčené se neztrácí).

export const REWARDS = [
  { id: 'ocel', kind: 'board', days: 3, title: 'Ocel', rarity: 'běžná' },
  { id: 'kovarna', kind: 'board', days: 7, title: 'Kovárna', rarity: 'běžná' },
  { id: 'bronz', kind: 'pieces', days: 10, title: 'Bronzová armáda', rarity: 'neobvyklá' },
  { id: 'tmave-drevo', kind: 'board', days: 14, title: 'Tmavé dřevo', rarity: 'neobvyklá' },
  { id: 'stribro', kind: 'pieces', days: 20, title: 'Stříbrná garda', rarity: 'vzácná' },
  { id: 'zlato', kind: 'pieces', days: 30, title: 'Zlatá královská', rarity: 'vzácná' },
  { id: 'mramor', kind: 'board', days: 50, title: 'Mramor', rarity: 'epická' },
  { id: 'legenda', kind: 'pieces', days: 100, title: 'Legendární sada', rarity: 'legendární' },
];

/** Výchozí vzhled (má každý od začátku). */
export const STARTERS = [
  { id: 'pergamen', kind: 'board', title: 'Pergamen', rarity: 'základní' },
  { id: 'standard', kind: 'pieces', title: 'Klasické figurky', rarity: 'základní' },
];

export const KIND_LABEL = { board: 'šachovnice', pieces: 'figurky' };

const isKey = (k) => typeof k === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(k);

/** Sbírka z úložiště: { unlocked: { id: 'RRRR-MM-DD' } }, jen známé odměny. */
export function normalizeCollection(c) {
  const u = c && typeof c === 'object' && c.unlocked && typeof c.unlocked === 'object' ? c.unlocked : {};
  return { unlocked: Object.fromEntries(REWARDS.filter((r) => isKey(u[r.id])).map((r) => [r.id, u[r.id]])) };
}

/** Odemkne odměny, na které má aktuální série nárok. Vrací { state, unlocked: [odměny] }. */
export function unlockByStreak(state, key) {
  const col = normalizeCollection(state.collection);
  const len = state.streak?.length ?? 0;
  const fresh = REWARDS.filter((r) => r.days <= len && !col.unlocked[r.id]);
  if (!fresh.length) return { state, unlocked: [] };
  const unlocked = { ...col.unlocked };
  for (const r of fresh) unlocked[r.id] = key;
  return { state: { ...state, collection: { unlocked } }, unlocked: fresh };
}

/** Nejbližší odměna, kterou ještě nemáš, a kolik dní k ní chybí (null = máš všechno). */
export function nextReward(state, length) {
  const col = normalizeCollection(state.collection);
  const r = REWARDS.find((x) => !col.unlocked[x.id]);
  return r ? { reward: r, left: Math.max(1, r.days - length) } : null;
}

export const isUnlocked = (state, id) => STARTERS.some((s) => s.id === id) || !!normalizeCollection(state.collection).unlocked[id];
