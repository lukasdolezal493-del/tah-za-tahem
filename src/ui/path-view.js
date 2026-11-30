import { STAGES } from '../program/stages.js';
import { examStatus, EXAM } from '../program/exam.js';
import { dayKey } from '../program/day.js';
import { loadToday, selectedMasteries } from '../program/events.js';
import { THEMES } from '../puzzles/themes.js';
import { NICK_KEY } from '../games/chesscom.js';
import { roman } from './roman.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const themeNames = (ids) => ids.map((id) => THEMES.find((t) => t.id === id)?.title ?? id).join(', ');
const days = (n) => (n === 1 ? 'tréninkovém dni' : 'tréninkových dnech');

/** Proč zkouška teď nejde (nebo co dělat), česky. */
export function reasonText(st) {
  switch (st.reason) {
    case 'hotovo': return 'Prošel jsi celou cestu! Všech 7 stupňů je splněno.';
    case 'probiha': return 'Zkoušku máš rozdělanou — dokonči ji ještě dnes.';
    case 'dnes-uz': return 'Dnes už jsi zkoušku zkoušel. Další pokus půjde zítra.';
    case 'novy-stupen': return 'Nový stupeň! Jeho zkouška půjde nejdřív zítra.';
    case 'malo-dni': return `Zkouška se odemkne po ještě ${st.daysNeeded} ${days(st.daysNeeded)} na tomhle stupni (stačí 1 splněný úkol za den).`;
    case 'navic': return `Před zkouškou: ${st.extra.text}`;
    default: return `Zkouška: ${EXAM.count} úloh bez nápovědy, potřebuješ ${EXAM.pass} správně.`;
  }
}

/** Krátký stav zkoušky pro kartu na Dnes. */
export function shortStatus(st) {
  if (st.reason === 'hotovo') return 'Cesta hotová 🎉';
  if (st.reason === 'probiha') return 'Zkouška rozdělaná — dokonči ji';
  if (st.canStart) return 'Zkouška je odemčená!';
  if (st.reason === 'dnes-uz') return 'Další pokus o zkoušku zítra';
  if (st.reason === 'novy-stupen') return 'Nový stupeň! Zkouška nejdřív zítra';
  if (st.reason === 'malo-dni') return `Zkouška za ${st.daysNeeded} ${st.daysNeeded === 1 ? 'trénink' : st.daysNeeded <= 4 ? 'tréninky' : 'tréninků'}`;
  return 'Před zkouškou potrénuj zahájení';
}

/** Cesta: stupně (hotové / aktuální / zamčené), odhad ELO a skutečné ELO (čistá funkce). */
export function renderPath({ state, status, realElo = null }) {
  const items = STAGES.map((st) => {
    const done = !!state.passed[st.n];
    const current = st.n === state.stage && !done;
    const cls = done ? 'stage-done' : current ? 'stage-current' : 'stage-locked';
    const mark = done ? '✓' : current ? '⚔' : '⛓';
    let body = `<span class="hint">Témata: ${esc(themeNames(st.themes))}</span>`;
    if (done) body += `<span class="hint">Splněno ${esc(state.passed[st.n].split('-').reverse().join('. '))}</span>`;
    if (current) {
      body += `<p class="stage-status">${esc(reasonText(status))}</p>`;
      if (status.canStart) body += `<a class="btn btn-primary" href="#cesta/zkouska">Složit zkoušku</a>`;
      if (status.reason === 'probiha') body += `<a class="btn btn-primary" href="#cesta/zkouska">Pokračovat ve zkoušce</a>`;
    }
    return `<li class="stage ${cls}"><span class="stage-mark">${mark}</span><div class="stage-body"><span class="stage-num">${roman(st.n)}</span><strong>${esc(st.title)}</strong> <span class="stage-elo">~${st.elo}</span>${body}</div></li>`;
  }).join('');
  const intro = status.intro && !state.passed[1]
    ? '<p class="hint">Prvních 7 dní můžeš zkoušku zkusit hned — když je stupeň moc snadný, rychle postoupíš.</p>' : '';
  const elo = realElo ? `<p class="real-elo">Tvoje skutečné ELO na chess.com (rapid): <strong>${esc(realElo)}</strong></p>` : '';
  return `<a class="back" href="#dnes">← Dnes</a>
<h2 class="page-title">Cesta k 1500</h2>
${elo}
<p class="hint">ELO u stupně je odhad, ne měření. Další stupeň odemkne zkouška.</p>
${intro}
<ol class="stage-list">${items}</ol>`;
}

const defaultStorage = () => {
  try {
    return typeof localStorage !== 'undefined' ? localStorage : null;
  } catch {
    return null;
  }
};

/** Obrazovka Cesta; skutečné ELO dotáhne z chess.com, když je uložená přezdívka. */
export function mountPath(container, { storage = defaultStorage(), fetchFn = (...a) => globalThis.fetch(...a), date = new Date() } = {}) {
  let alive = true;
  const state = loadToday({ storage, date });
  const status = examStatus(state, dayKey(date), { masteries: selectedMasteries(storage) });
  const draw = (realElo = null) => { if (alive) container.innerHTML = renderPath({ state, status, realElo }); };
  draw();
  let nick = '';
  try { nick = storage?.getItem(NICK_KEY)?.trim() ?? ''; } catch { /* soukromý režim */ }
  if (nick) {
    Promise.resolve()
      .then(() => fetchFn(`https://api.chess.com/pub/player/${encodeURIComponent(nick.toLowerCase())}/stats`))
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { const e = d?.chess_rapid?.last?.rating; if (Number.isFinite(e)) draw(e); })
      .catch(() => {});
  }
  return () => { alive = false; };
}
