// Denní trénink: sestavení dne, události, body a série. Čisté funkce bez DOM.
import { STAGES } from './stages.js';
import { THEMES } from '../puzzles/themes.js';
import { normalizeCollection, unlockByStreak, REWARDS } from './rewards.js';

export const XP = { puzzle: 10, task: 20, fullDay: 30 };
export const TARGET = { zahajeni: 3, ulohy: 6, nahrada: 3 };
const MAX_FREEZES = 2;
const TASK_IDS = ['zahajeni', 'ulohy', 'partie'];

const isObj = (o) => !!o && typeof o === 'object' && !Array.isArray(o);
const nat = (v, d = 0) => (Number.isFinite(v) && v >= 0 ? Math.floor(v) : d);
const isKey = (k) => typeof k === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(k);

/** Místní datum 'RRRR-MM-DD'. */
export function dayKey(date) {
  const p = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}`;
}

/** Pořadové číslo dne (od 1970-01-01). */
export function dayNumber(key) {
  const [y, m, d] = key.split('-').map(Number);
  return Math.round(Date.UTC(y, m - 1, d) / 86400000);
}

/** Výchozí hodnoty programu; cizí klíče (puzzles, budoucí etapy) zůstanou. */
export function normalizeProgram(raw) {
  const r = isObj(raw) ? raw : {};
  const st = isObj(r.streak) ? r.streak : {};
  const stage = Number.isInteger(r.stage) && r.stage >= 1 && r.stage <= STAGES.length ? r.stage : 1;
  return {
    ...r,
    xp: nat(r.xp),
    stage,
    streak: { length: nat(st.length), lastDay: isKey(st.lastDay) ? st.lastDay : null, freezes: Math.min(MAX_FREEZES, nat(st.freezes)) },
    lastTaskAt: nat(r.lastTaskAt),
    analysedGames: Array.isArray(r.analysedGames) ? r.analysedGames.filter((x) => typeof x === 'string') : [],
    day: normalizeDay(r.day),
    startedOn: isKey(r.startedOn) ? r.startedOn : null,
    stageDays: nat(r.stageDays),
    passed: isObj(r.passed) ? Object.fromEntries(Object.entries(r.passed).filter(([k, v]) => /^[1-7]$/.test(k) && isKey(v))) : {},
    examTries: isKey(r.examTries) ? r.examTries : null,
    examRun: normalizeRun(r.examRun),
    collection: normalizeCollection(r.collection),
  };
}

/** Rozdělaná zkouška z úložiště; neplatná → null. */
function normalizeRun(x) {
  if (!isObj(x) || !isKey(x.date) || !Number.isInteger(x.stage) || !Array.isArray(x.ids) || !Array.isArray(x.themes) || !Array.isArray(x.results)) return null;
  if (x.ids.length !== x.themes.length || x.results.length >= x.ids.length) return null;
  return { date: x.date, stage: x.stage, ids: x.ids.map(String), themes: x.themes.map(String), results: x.results.map(Boolean) };
}

const KINDS = { zahajeni: ['zahajeni', 'nahrada'], ulohy: ['ulohy'], partie: ['nezjisteno', 'partie', 'nahrada'] };

/** Den z úložiště: neplatný tvar → null (založí se nový), čísla a seznamy opravené. */
function normalizeDay(d) {
  if (!isObj(d) || !isKey(d.date) || typeof d.theme !== 'string' || !isObj(d.tasks)) return null;
  if (!Object.entries(KINDS).every(([k, ok]) => ok.includes(d.tasks[k]))) return null;
  return {
    ...d,
    prevTaskAt: nat(d.prevTaskAt),
    drillLines: nat(d.drillLines),
    puzzles: nat(d.puzzles),
    repeatDone: d.repeatDone === true,
    partieGame: typeof d.partieGame === 'string' ? d.partieGame : null,
    done: Array.isArray(d.done) ? d.done.filter((x) => TASK_IDS.includes(x)) : [],
    full: d.full === true,
    xp: nat(d.xp),
  };
}

/** Zajistí plán na den `key`. Stejný den → stejný objekt. */
export function ensureDay(state, key, { hasRepertoire = true } = {}) {
  if (state.day?.date === key && state.startedOn) return state;
  if (state.day?.date === key) return { ...state, startedOn: key };
  const themes = STAGES[state.stage - 1].themes;
  return {
    ...state,
    startedOn: state.startedOn ?? key,
    // rozdělaná zkouška z jiného dne propadne
    examRun: state.examRun && state.examRun.date !== key ? null : state.examRun,
    day: {
      date: key,
      theme: themes[dayNumber(key) % themes.length],
      prevTaskAt: state.lastTaskAt,
      tasks: { zahajeni: hasRepertoire ? 'zahajeni' : 'nahrada', ulohy: 'ulohy', partie: 'nezjisteno' },
      drillLines: 0,
      puzzles: 0,
      repeatDone: false,
      partieGame: null,
      done: [],
      full: false,
      xp: 0,
    },
  };
}

/** Úkol Partie: zjištěno, jestli je nová partie ('partie'), nebo se nahradí úlohami. Jen jednou za den. */
export function setPartieStatus(state, status) {
  if (state.day.tasks.partie !== 'nezjisteno') return state;
  return { ...state, day: { ...state.day, tasks: { ...state.day.tasks, partie: status } } };
}

const themeTitle = (id) => THEMES.find((t) => t.id === id)?.title ?? id;

/** Stav úkolů dne v pořadí Zahájení, Úlohy, Partie. Úlohy dne a náhrady sdílí jeden čítač. */
export function taskProgress(state) {
  const d = state.day;
  let pool = Math.max(0, d.puzzles - TARGET.ulohy);
  return TASK_IDS.map((id) => {
    const kind = d.tasks[id];
    if (kind === 'nahrada') {
      const count = Math.min(TARGET.nahrada, pool);
      pool -= count;
      return { id, kind, label: '3 úlohy navíc', count, target: TARGET.nahrada, done: count >= TARGET.nahrada };
    }
    if (id === 'zahajeni') {
      const count = Math.min(TARGET.zahajeni, d.drillLines);
      return { id, kind, label: 'Zahájení: 3 linie z drilu', count, target: TARGET.zahajeni, done: count >= TARGET.zahajeni };
    }
    if (id === 'ulohy') {
      const count = Math.min(TARGET.ulohy, d.puzzles);
      return { id, kind, label: `Úlohy: ${themeTitle(d.theme)}`, count, target: TARGET.ulohy, done: count >= TARGET.ulohy };
    }
    const done = !!d.partieGame;
    return { id, kind, label: 'Partie: rozbor nové partie', count: done ? 1 : 0, target: 1, done };
  });
}

function bumpStreak(streak, key) {
  if (streak.lastDay === key) return streak;
  let { length, freezes } = streak;
  if (!streak.lastDay) length = 1;
  else {
    const gap = dayNumber(key) - dayNumber(streak.lastDay) - 1;
    if (gap <= 0) length += 1;
    else if (freezes >= gap) { freezes -= gap; length += 1; } else length = 1;
  }
  if (length % 7 === 0) freezes = Math.min(MAX_FREEZES, freezes + 1);
  return { length, lastDay: key, freezes };
}

/** Zpracuje událost (dril, úloha, partie) a připíše body, úkoly a sérii. */
export function applyEvent(state, ev, now) {
  let s = { ...state, day: { ...state.day } };
  const d = s.day;
  if (ev.type === 'drill-line') {
    if (d.tasks.zahajeni === 'zahajeni') d.drillLines += 1;
  } else if (ev.type === 'puzzle') {
    if (ev.theme === d.theme) {
      d.puzzles += 1;
      if (ev.day) d.repeatDone = true;
    }
    if (ev.solved && ev.clean && ev.firstSeen) { s.xp += XP.puzzle; d.xp += XP.puzzle; }
  } else if (ev.type === 'game') {
    const fresh = Number.isFinite(ev.endTime) && ev.endTime * 1000 > d.prevTaskAt && !s.analysedGames.includes(ev.id);
    if (d.tasks.partie !== 'nahrada' && !d.partieGame && fresh) {
      d.partieGame = ev.id;
      s.analysedGames = [...s.analysedGames, ev.id];
    }
  }
  for (const t of taskProgress(s)) {
    if (!t.done || d.done.includes(t.id)) continue;
    d.done = [...d.done, t.id];
    s.xp += XP.task;
    d.xp += XP.task;
    s.lastTaskAt = now;
    s.streak = bumpStreak(s.streak, d.date);
    if (d.done.length === 1) s.stageDays += 1; // první splněný úkol dne = tréninkový den na stupni
  }
  if (!d.full && d.done.length === TASK_IDS.length) {
    d.full = true;
    s.xp += XP.fullDay;
    d.xp += XP.fullDay;
  }
  return unlockByStreak(s, d.date).state;
}

/** Série k zobrazení: přerušená (bez dost zmražení) = 0. */
export function displayStreak(state, key) {
  const { length, lastDay, freezes } = state.streak;
  if (!lastDay) return { length: 0, freezes, broken: false };
  const gap = dayNumber(key) - dayNumber(lastDay) - 1;
  if (gap > 0 && freezes < gap) return { length: 0, freezes, broken: true };
  return { length, freezes, broken: false };
}

const SHORT = { zahajeni: 'Zahájení', ulohy: 'Úlohy dne', partie: 'Partie' };
const ORD = ['', 'První', 'Druhý', 'Třetí', 'Čtvrtý', 'Pátý', 'Šestý'];
const OF = { 3: 'ze tří', 6: 'ze šesti' };
const NOUN = { sword: 'meč', shield: 'štít' };

/** Co oznámit po události: získaný meč/štít úkolu, splněný úkol, splněný celý den. */
export function taskNotes(before, after) {
  if (before.day?.date !== after.day?.date) return [];
  const prev = Object.fromEntries(taskProgress(before).map((t) => [t.id, t]));
  const notes = [];
  for (const t of taskProgress(after)) {
    const p = prev[t.id];
    const head = t.kind === 'nahrada' ? 'Úlohy navíc' : SHORT[t.id];
    const icon = t.target > 1 ? (t.id === 'zahajeni' ? 'sword' : 'shield') : null;
    const base = { task: t.id, head, icon, count: t.count, target: t.target };
    if (t.done && !before.day.done.includes(t.id) && after.day.done.includes(t.id)) {
      notes.push({ ...base, kind: 'done', text: `Splněno · +${XP.task} b. · Dnes ›` });
    } else if (!t.done && p && t.count > p.count) {
      const text = ORD[t.count] && OF[t.target] ? `${ORD[t.count]} ${NOUN[icon]} ${OF[t.target]}` : `${t.count} z ${t.target}`;
      notes.push({ ...base, kind: 'progress', text });
    }
  }
  const had = normalizeCollection(before.collection).unlocked;
  const has = normalizeCollection(after.collection).unlocked;
  for (const r of REWARDS) if (has[r.id] && !had[r.id]) notes.push(rewardNote(r));
  if (after.day.full && !before.day.full) notes.push({ kind: 'full', task: 'den', head: 'Den dobyt', text: `🔥 Všechny úkoly splněny · +${XP.fullDay} b.` });
  return notes;
}

const dni = (n) => (n === 1 ? 'den' : n >= 2 && n <= 4 ? 'dny' : 'dní');
/** Oznámení o nové odměně ze sbírky. */
export function rewardNote(r) {
  return { kind: 'reward', task: 'odmena-' + r.id, head: `${r.days} ${dni(r.days)} v řadě!`, reward: r.id, text: `Odemčeno: ${r.title} · Sbírka ›`, href: '#sbirka' };
}
