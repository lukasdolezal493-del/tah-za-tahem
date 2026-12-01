// Uložené bitvy: vlastní slot pro hru proti PC a pro dva hráče + nastavení Bitvy.
import { replay } from './game.js';

export const BATTLE_KEY = 'tzt-bitva-v1';
const DEFAULT_SETTINGS = { flip: true, sound: true };

const defaultStorage = () => {
  try { return typeof localStorage !== 'undefined' ? localStorage : null; } catch { return null; }
};

/** Platná bitva daného režimu, jinak null. */
function valid(b, mode) {
  if (!b || typeof b !== 'object' || b.v !== 1 || b.mode !== mode || !Array.isArray(b.uci)) return null;
  if (b.myColor !== 'w' && b.myColor !== 'b') return null;
  try { replay(b); } catch { return null; }
  return b;
}

function readRaw(storage) {
  try {
    const d = JSON.parse(storage?.getItem(BATTLE_KEY) ?? 'null');
    return d && typeof d === 'object' ? d : {};
  } catch {
    return {};
  }
}

/** { pc, duo, settings } — poškozený slot je null, ostatní zůstane. */
export function loadBattles(storage = defaultStorage()) {
  const d = readRaw(storage);
  const s = d.settings && typeof d.settings === 'object' ? d.settings : {};
  return {
    pc: valid(d.pc, 'pc'),
    duo: valid(d.duo, 'duo'),
    settings: { flip: typeof s.flip === 'boolean' ? s.flip : DEFAULT_SETTINGS.flip, sound: typeof s.sound === 'boolean' ? s.sound : DEFAULT_SETTINGS.sound },
  };
}

function write(storage, patch) {
  try {
    storage?.setItem(BATTLE_KEY, JSON.stringify({ ...loadBattles(storage), ...patch }));
  } catch { /* plné nebo zakázané úložiště — bitva se jen neuloží */ }
}

/** Uloží (nebo smaže při null) slot 'pc' / 'duo'. */
export function saveBattle(slot, battle, storage = defaultStorage()) {
  write(storage, { [slot]: battle ?? null });
}

export function saveSettings(patch, storage = defaultStorage()) {
  write(storage, { settings: { ...loadBattles(storage).settings, ...patch } });
}
