// Záložka Bitva: hra proti počítači (5 úrovní) nebo dva hráči na jednom zařízení.
import { createBoard } from './board.js';
import { captureFx } from './battle-fx.js';
import { Engine, createStockfishWorker } from '../engine/engine.js';
import { newBattle, playMove, undo, resign, replay, isBotTurn, toReview, RESULT_TEXT } from '../battle/game.js';
import { loadBattles, saveBattle, saveSettings } from '../battle/store.js';
import { botMove, LEVELS } from '../battle/bot.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const COLOR_WORD = { w: 'bílé', b: 'černé' };
const TS = '︎'; // znak kreslit jako text, ne jako barevné emoji
const defaultStorage = () => {
  try { return typeof localStorage !== 'undefined' ? localStorage : null; } catch { return null; }
};

/** Spustí Bitvu v kontejneru, vrací úklid (zastaví počítač). */
export function mountBattle(el, {
  onAnalyse = () => {},
  storage = defaultStorage(),
  createEngine = () => new Engine(createStockfishWorker),
  delay = () => 400 + Math.random() * 300,
  flipDelay = (afterCapture) => (afterCapture ? 750 : 350),
} = {}) {
  const st = {
    screen: 'intro', battle: null, setup: { level: 3, color: 'w' }, newPc: false, newDuo: false,
    engineError: false, confirmResign: false, settings: loadBattles(storage).settings,
  };
  let engine = null;
  let board = null;
  let token = 0;
  let disposed = false;
  let shown = 'w'; // orientace, ve které je šachovnice právě nakreslená
  let turning = false;
  let flipTimer = null;

  const fen = () => replay(st.battle).fen();
  const slot = () => st.battle.mode;
  const orientation = () => {
    const b = st.battle;
    if (b.mode === 'pc') return b.myColor;
    return st.settings.flip ? replay(b).turn() : 'w';
  };
  const save = () => saveBattle(slot(), st.battle, storage);
  const dropBoard = () => {
    try { board?.destroy?.(); } catch { /* nic */ }
    board = null;
  };

  /**
   * Otočí šachovnici k hráči na tahu — až po chvilce (ať je vidět tah a braní).
   * cm-chessboard zvládá jen jedno otáčení naráz, proto se po dokončení zkontroluje, jestli je potřeba další.
   */
  function syncOrientation(wait = 0) {
    clearTimeout(flipTimer);
    flipTimer = setTimeout(async () => {
      if (disposed || !board || turning || st.screen !== 'play') return;
      const want = orientation();
      if (want === shown) return;
      turning = true;
      const b = board;
      try { await b.setOrientation(want, true); } catch { /* nic */ }
      turning = false;
      if (b !== board) return;
      shown = want;
      syncOrientation(0);
    }, wait);
  }

  function renderIntro() {
    const { pc, duo } = loadBattles(storage);
    const pcOpen = pc && !pc.result && !st.newPc;
    const duoOpen = duo && !duo.result && !st.newDuo;
    const lvl = LEVELS.map((l) => `<button type="button" class="btn battle-pick${st.setup.level === l.id ? ' on' : ''}" data-level="${l.id}" aria-pressed="${st.setup.level === l.id}">${esc(l.name)} <small>~${l.elo}</small></button>`).join('');
    const col = [['w', 'Bílé'], ['b', 'Černé'], ['r', 'Náhodně']].map(([c, t]) => `<button type="button" class="btn battle-pick${st.setup.color === c ? ' on' : ''}" data-color="${c}" aria-pressed="${st.setup.color === c}">${t}</button>`).join('');
    const cont = (mode, b) => `<p>Máš rozehranou bitvu (${b.uci.length} půltahů). Pokračovat, nebo nová?</p>
      <div class="battle-row"><button type="button" class="btn btn-primary" data-action="${mode}-continue">Pokračovat</button><button type="button" class="btn" data-action="${mode}-new">Nová</button></div>`;
    el.innerHTML = `<h2 class="page-title">Bitva</h2>
      <p class="hint">Volná hra pro radost — bez bodů a bez nápovědy. Při braní se figury utkají.</p>
      <section class="panel battle-mode">
        <h3>⚔${TS} Proti počítači</h3>
        ${pcOpen ? cont('pc', pc) : `<p class="battle-label">Soupeř</p><div class="battle-row battle-levels">${lvl}</div>
          <p class="battle-label">Hraješ za</p><div class="battle-row">${col}</div>
          <button type="button" class="btn btn-primary btn-big" data-action="pc-start">Do boje</button>`}
      </section>
      <section class="panel battle-mode">
        <h3>♞${TS} Dva hráči</h3>
        ${duoOpen ? cont('duo', duo) : `<p class="hint">Telefon si podávejte — šachovnice se otočí k tomu, kdo je na tahu.</p>
          <button type="button" class="btn btn-primary btn-big" data-action="duo-start">Do boje</button>`}
      </section>`;
  }

  function statusText() {
    const b = st.battle;
    const c = replay(b);
    const check = c.inCheck() ? 'Šach! ' : '';
    if (b.mode === 'pc') {
      if (st.engineError && isBotTurn(b)) return 'Počítač se nepodařilo spustit. Dva hráči fungují.';
      return check + (isBotTurn(b) ? 'Počítač přemýšlí…' : 'Jsi na tahu.');
    }
    return `${check}Na tahu: ${COLOR_WORD[c.turn()]}.`;
  }

  function renderPanel() {
    const b = st.battle;
    const panel = el.querySelector('#battle-panel');
    if (!panel || !b) return;
    const title = b.mode === 'pc'
      ? `Bitva · ${esc(LEVELS.find((l) => l.id === b.level)?.name ?? '')} · hraješ za ${COLOR_WORD[b.myColor]}`
      : 'Bitva · dva hráči';
    const parts = ['<a class="back" href="#bitva" data-action="leave">← Výběr bitvy</a>', `<h2 class="lesson-title">${title}</h2>`];
    if (b.result) {
      parts.push(`<p class="result battle-result">${esc(RESULT_TEXT(b))}</p>`,
        '<div class="battle-row"><button type="button" class="btn btn-primary" data-action="analyse">Rozebrat</button><button type="button" class="btn" data-action="again">Nová bitva</button></div>');
    } else {
      parts.push(`<p class="turn">${esc(statusText())}</p>`);
      if (st.confirmResign) {
        parts.push('<p>Opravdu se vzdát?</p><div class="battle-row"><button type="button" class="btn btn-primary" data-action="resign-yes">Ano, vzdát</button><button type="button" class="btn" data-action="resign-no">Hrát dál</button></div>');
      } else {
        parts.push(`<div class="battle-row">
          <button type="button" class="btn" data-action="undo"${b.uci.length ? '' : ' disabled'}>↶ Vrátit tah</button>
          <button type="button" class="btn" data-action="resign">⚐${TS} Vzdát</button></div>`);
      }
    }
    const tog = [];
    if (b.mode === 'duo') tog.push(`<button type="button" class="btn" data-action="toggle-flip" aria-pressed="${st.settings.flip}">⟲ Otáčet šachovnici: ${st.settings.flip ? 'ano' : 'ne'}</button>`);
    tog.push(`<button type="button" class="btn" data-action="toggle-sound" aria-pressed="${st.settings.sound}">${st.settings.sound ? 'Zvuk: zapnutý' : 'Zvuk: vypnutý'}</button>`);
    parts.push(`<div class="battle-row battle-settings">${tog.join('')}</div>`);
    panel.innerHTML = parts.join('\n');
  }

  function openPlay() {
    st.screen = 'play';
    st.confirmResign = false;
    st.engineError = false;
    clearTimeout(flipTimer);
    turning = false;
    shown = orientation();
    dropBoard();
    el.innerHTML = '<div class="lesson-play battle-play"><div class="battle-board-wrap"><div id="battle-board" class="board"></div></div><div id="battle-panel" class="lesson-side panel"></div></div>';
    board = createBoard(el.querySelector('#battle-board'), {
      getFen: fen,
      onMove: (uci) => apply(uci, true),
      canMove: () => st.screen === 'play' && !st.battle.result && !isBotTurn(st.battle) && !turning && shown === orientation(),
      orientation: orientation(),
    });
    renderPanel();
    maybeBot();
  }

  function apply(uci, byPlayer) {
    let res;
    try {
      res = playMove(st.battle, uci);
    } catch {
      board?.setPosition(fen(), false);
      return;
    }
    st.battle = res.battle;
    save();
    board.setPosition(fen(), !byPlayer);
    if (res.capture) captureFx(el.querySelector('.battle-board-wrap'), res.capture.square, shown, { sound: st.settings.sound });
    syncOrientation(flipDelay(!!res.capture));
    renderPanel();
    maybeBot();
  }

  async function maybeBot() {
    if (st.screen !== 'play' || !isBotTurn(st.battle)) return;
    const my = ++token;
    const stale = () => my !== token || disposed;
    const fail = () => {
      if (stale()) return;
      st.engineError = true;
      renderPanel();
    };
    try {
      if (engine?.failed) {
        try { engine.terminate(); } catch { /* nic */ }
        engine = null;
      }
      engine ??= createEngine();
      await engine.ready();
    } catch {
      try { engine?.terminate(); } catch { /* nic */ }
      engine = null;
      fail();
      return;
    }
    await new Promise((r) => setTimeout(r, delay()));
    if (stale()) return;
    const level = LEVELS.find((l) => l.id === st.battle.level) ?? LEVELS[2];
    let uci;
    try {
      uci = await botMove(engine, fen(), level);
    } catch {
      fail();
      return;
    }
    if (stale() || !uci) return;
    apply(uci, false);
  }

  function intro() {
    token++;
    st.screen = 'intro';
    st.battle = null;
    clearTimeout(flipTimer);
    dropBoard();
    renderIntro();
  }

  const actions = {
    'pc-start': () => {
      const color = st.setup.color === 'r' ? (Math.random() < 0.5 ? 'w' : 'b') : st.setup.color;
      st.battle = newBattle({ mode: 'pc', myColor: color, level: st.setup.level });
      st.newPc = false;
      save();
      openPlay();
    },
    'duo-start': () => {
      st.battle = newBattle({ mode: 'duo' });
      st.newDuo = false;
      save();
      openPlay();
    },
    'pc-continue': () => { st.battle = loadBattles(storage).pc; openPlay(); },
    'duo-continue': () => { st.battle = loadBattles(storage).duo; openPlay(); },
    'pc-new': () => { saveBattle('pc', null, storage); st.newPc = true; renderIntro(); },
    'duo-new': () => { saveBattle('duo', null, storage); st.newDuo = true; renderIntro(); },
    leave: intro,
    undo: () => {
      token++;
      st.battle = undo(st.battle);
      save();
      board.setPosition(fen(), false);
      syncOrientation(0);
      renderPanel();
      maybeBot();
    },
    resign: () => { st.confirmResign = true; renderPanel(); },
    'resign-no': () => { st.confirmResign = false; renderPanel(); },
    'resign-yes': () => {
      token++;
      st.confirmResign = false;
      const who = st.battle.mode === 'pc' ? st.battle.myColor : replay(st.battle).turn();
      st.battle = resign(st.battle, who);
      save();
      renderPanel();
    },
    analyse: () => onAnalyse(toReview(st.battle)),
    again: () => { saveBattle(slot(), null, storage); intro(); },
    'toggle-flip': () => {
      st.settings = { ...st.settings, flip: !st.settings.flip };
      saveSettings({ flip: st.settings.flip }, storage);
      syncOrientation(0);
      renderPanel();
    },
    'toggle-sound': () => {
      st.settings = { ...st.settings, sound: !st.settings.sound };
      saveSettings({ sound: st.settings.sound }, storage);
      renderPanel();
    },
  };

  el.onclick = (e) => {
    const lv = e.target.closest('[data-level]');
    if (lv) { st.setup.level = Number(lv.dataset.level); renderIntro(); return; }
    const co = e.target.closest('[data-color]');
    if (co) { st.setup.color = co.dataset.color; renderIntro(); return; }
    const a = e.target.closest('[data-action]');
    if (a && !a.disabled && actions[a.dataset.action]) {
      e.preventDefault();
      actions[a.dataset.action]();
    }
  };

  renderIntro();
  return () => {
    disposed = true;
    token++;
    clearTimeout(flipTimer);
    dropBoard();
    el.onclick = null;
    try { engine?.terminate(); } catch { /* nic */ }
  };
}
