import { loadToday } from '../program/events.js';
import { taskProgress, displayStreak, setPartieStatus, dayKey, normalizeProgram, XP } from '../program/day.js';
import { STAGES } from '../program/stages.js';
import { loadProgram, saveProgram } from '../puzzles/progress.js';
import { fetchGames, NICK_KEY } from '../games/chesscom.js';
import { examStatus } from '../program/exam.js';
import { selectedMasteries } from '../program/events.js';
import { roman } from './roman.js';
import { shortStatus } from './path-view.js';
import { renderGlory } from './glory.js';
import { unlockByStreak } from '../program/rewards.js';
import { rewardNote } from '../program/day.js';
import { showToast } from './toast.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const HREF = { zahajeni: '#dril', ulohy: '#dnes/ulohy', nahrada: '#dnes/ulohy', partie: '#partie' };
const days = (n) => (n === 1 ? 'den' : n >= 2 && n <= 4 ? 'dny' : 'dní');

/** Obrazovka Dnes (čistá funkce). */
export function renderToday({ streak, xp, dayXp, stage, stageInfo = '', tasks, partieChecking, glory = '' }) {
  const streakLine = streak.broken
    ? '<p class="streak streak-broken">Série se přerušila — začni dnes novou.</p>'
    : `<p class="streak"><span class="streak-fire">🔥 ${streak.length}</span> ${days(streak.length)} v řadě${streak.freezes ? ` · ❄ ${streak.freezes}× zmražení` : ''}</p>`;
  const doneCount = tasks.filter((t) => t.done).length;
  const items = tasks.map((t) => {
    const checking = t.kind === 'nezjisteno' || (t.id === 'partie' && partieChecking);
    let action = '';
    if (t.done) action = `<span class="task-done">Hotovo +${XP.task}</span>`;
    else if (checking) action = '<span class="hint">Zjišťuji, jestli máš novou partii…</span>';
    else action = `<a class="btn" href="${HREF[t.kind]}">${t.count ? 'Pokračovat' : 'Začít'}</a>`;
    const label = checking ? 'Partie: rozbor nové partie' : t.label;
    return `<li class="task${t.done ? ' task-ok' : ''}"><span class="task-mark">${t.done ? '✓' : '○'}</span>
<div class="task-body"><strong>${esc(label)}</strong>${checking ? '' : `<span class="task-count">${t.count}/${t.target}</span>`}</div>${action}</li>`;
  }).join('');
  const next = tasks.find((t) => !t.done && t.kind !== 'nezjisteno' && !(t.id === 'partie' && partieChecking));
  let summary = '';
  if (doneCount === tasks.length) summary = `<p class="fb fb-ok">Plný den! +${XP.fullDay} bodů navíc. Zítra pokračuj, ať série roste.</p>`;
  else if (doneCount) summary = `<p class="fb fb-info">Série je pro dnešek zachráněná. Dodělej zbytek a dostaneš +${XP.fullDay} za plný den.</p>`;
  return `<a class="stage-banner" href="#cesta" aria-label="Stupeň ${stage.n}: ${esc(stage.title)}"><span class="sb-lbl">Stupeň</span><b>${roman(stage.n)}</b><em>${esc(stage.title)}</em></a>
<h2 class="page-title">Dnešní výprava</h2>
${streakLine}
${glory}
<p class="hint">⭐ ${xp} bodů celkem${dayXp ? ` · dnes +${dayXp}` : ''}</p>
<a class="stage-card" href="#cesta"><span class="stage-card-main"><strong>Stupeň ${roman(stage.n)}: ${esc(stage.title)}</strong>${stage.elo ? ` <small>~${stage.elo}</small>` : ''}<span class="hint">${esc(stageInfo)}</span></span><span class="stage-card-go">Cesta →</span></a>
<ul class="task-list">${items}</ul>
${summary}
${next ? `<p><a class="btn btn-primary btn-big" href="${HREF[next.kind]}">Do boje</a></p>` : ''}
<p class="hint">Trénink na ~15 minut. Stačí jeden úkol a série nespadne; za všechny tři je plný den.</p>`;
}

/** Obrazovka Dnes: načte den, případně zjistí novou partii na chess.com. */
const defaultStorage = () => {
  try {
    return typeof localStorage !== 'undefined' ? localStorage : null;
  } catch {
    return null;
  }
};

export function mountToday(container, { storage = defaultStorage(), fetchFn = (...a) => globalThis.fetch(...a), date = new Date() } = {}) {
  let alive = true;
  let state = loadToday({ storage, date });
  // odměny, na které už série má nárok (např. série z doby před sbírkou)
  const late = unlockByStreak(state, dayKey(date));
  if (late.unlocked.length) {
    state = late.state;
    saveProgram(state, storage);
    if (typeof document !== 'undefined') {
      const last = late.unlocked[late.unlocked.length - 1];
      const n = late.unlocked.length;
      showToast(n === 1 ? rewardNote(last) : { ...rewardNote(last), head: 'Odměny za sérii!', text: `Odemčeno ${n} ${n < 5 ? 'odměny' : 'odměn'} · Sbírka ›` });
    }
  }
  const draw = (checking = false) => {
    if (!alive) return;
    const stage = STAGES[state.stage - 1];
    const streak = displayStreak(state, dayKey(date));
    container.innerHTML = renderToday({
      glory: renderGlory(state, streak.length),
      streak, xp: state.xp, dayXp: state.day.xp,
      stage, stageInfo: shortStatus(examStatus(state, dayKey(date), { masteries: selectedMasteries(storage) })), tasks: taskProgress(state), partieChecking: checking,
    });
  };
  const settle = (status) => {
    // mezitím začal nový den (kontrola běžela přes půlnoc) → dnešek nepřepisovat
    if (normalizeProgram(loadProgram(storage)).day?.date !== dayKey(date)) return;
    state = setPartieStatus(loadToday({ storage, date }), status);
    saveProgram(state, storage);
    draw();
  };
  if (state.day.tasks.partie !== 'nezjisteno') draw();
  else {
    let nick = '';
    try { nick = storage?.getItem(NICK_KEY) ?? ''; } catch { /* soukromý režim */ }
    if (!nick.trim()) settle('nahrada');
    else {
      draw(true);
      const { prevTaskAt } = state.day;
      fetchGames(nick, { fetch: fetchFn, min: 1 })
        .then(({ games }) => {
          const fresh = games.some((g) => g.endTime * 1000 > prevTaskAt && !state.analysedGames.includes(g.id));
          if (alive) settle(fresh ? 'partie' : 'nahrada');
        })
        .catch(() => { if (alive) settle('nahrada'); });
    }
  }
  return () => { alive = false; };
}
