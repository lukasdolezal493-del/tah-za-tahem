// Tenká vrstva nad localStorage: načti program, zajisti dnešní den, zpracuj událost, ulož.
import { loadProgram, saveProgram } from '../puzzles/progress.js';
import { normalizeProgram, ensureDay, applyEvent, dayKey } from './day.js';
import { loadChoice, selectedLessons } from '../repertoire/choice.js';
import { LESSONS } from '../lessons/index.js';
import { loadProgress, lessonMastery } from '../drill/srs.js';

const hasRep = (storage) => selectedLessons(LESSONS, loadChoice(storage).choice).length > 0;

/** Stav programu s plánem na dnešek (nový den se hned uloží). */
export function loadToday({ storage, date = new Date(), hasRepertoire } = {}) {
  const s = normalizeProgram(loadProgram(storage));
  const t = ensureDay(s, dayKey(date), { hasRepertoire: hasRepertoire ?? hasRep(storage) });
  if (t !== s) saveProgram(t, storage);
  return t;
}

/** Zapíše událost dne (dril, úloha, partie) a vrátí nový stav. */
export function recordEvent(event, { storage, now = Date.now(), date = new Date(), hasRepertoire } = {}) {
  const s = applyEvent(loadToday({ storage, date, hasRepertoire }), event, now);
  saveProgram(s, storage);
  return s;
}

/** Zvládnutí (dril, %) vybraných lekcí — pro podmínku „Navíc“ u zkoušky. */
export function selectedMasteries(storage) {
  const progress = loadProgress(storage);
  return selectedLessons(LESSONS, loadChoice(storage).choice).map((l) => lessonMastery(progress, l.lines.map((x) => `${l.id}:${x.id}`)));
}
