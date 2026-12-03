// Sbírka: odemčené šachovnice a figurky (výběr vzhledu) + záloha do souboru.
import { REWARDS, STARTERS, KIND_LABEL, normalizeCollection } from '../program/rewards.js';
import { loadProgram } from '../puzzles/progress.js';
import { BOARD_SKINS, loadBoardSkin, loadPieceSet, saveLook } from './board-skin.js';
import { rewardPreview, dni, RARITY_CLASS } from './glory.js';
import { makeBackup, backupName, restoreBackup, RESTORE_EVENT } from '../program/backup.js';

const fmt = (key) => { const [y, m, d] = key.split('-').map(Number); return `${d}. ${m}. ${y}`; };

/** Obrazovka Sbírka (čistá funkce). */
export function renderCollection({ unlocked, board, pieces, note = '' }) {
  const card = (r) => {
    const starter = !r.days;
    const own = starter || !!unlocked[r.id];
    const active = (r.kind === 'board' ? board : pieces) === r.id;
    const status = active ? '<span class="col-active">✓ Používáš</span>'
      : own ? '<span class="col-use">Použít</span>'
        : `<span class="col-lock">🔒︎ ${r.days} ${dni(r.days)} v řadě</span>`;
    const got = !starter && own ? `<small class="col-date">Získáno ${fmt(unlocked[r.id])}</small>` : '';
    const prev = rewardPreview(r, { n: 4, pieces: ['wk', 'wq', 'bn', 'bp'] });
    const inner = `${prev}<span class="col-name">${r.title}</span><span class="col-rarity ${RARITY_CLASS[r.rarity]}">${r.rarity}</span>${got}${status}`;
    return own
      ? `<button type="button" class="col-card${active ? ' col-on' : ''} ${RARITY_CLASS[r.rarity]}" data-kind="${r.kind}" data-id="${r.id}" aria-pressed="${active}">${inner}</button>`
      : `<div class="col-card col-locked ${RARITY_CLASS[r.rarity]}">${inner}</div>`;
  };
  const group = (kind) => [...STARTERS, ...REWARDS].filter((r) => r.kind === kind).map(card).join('');
  return `<a class="back" href="#dnes">← Zpět na Dnes</a>
<h2 class="page-title">Sbírka</h2>
<p class="hint">Odměny za dny v řadě. Co získáš, máš navždy — i když se série přeruší.</p>
${note}
<h3 class="col-h">Šachovnice</h3><div class="col-grid">${group('board')}</div>
<h3 class="col-h">Figurky</h3><div class="col-grid">${group('pieces')}</div>
<section class="col-backup panel">
<h3>Záloha</h3>
<p class="hint">Sérii, sbírku, dril i repertoár si ulož do souboru. Když se smaže prohlížeč nebo změníš telefon, obnovíš to.</p>
<p class="col-actions"><button type="button" class="btn" id="col-save">⬇ Stáhnout zálohu</button>
<label class="btn" for="col-file">⬆ Obnovit ze zálohy</label><input type="file" id="col-file" accept=".json,application/json" hidden></p>
</section>`;
}

const defaultStorage = () => { try { return typeof localStorage !== 'undefined' ? localStorage : null; } catch { return null; } };

/** Přepne skin na všech šachovnicích, které už jsou na stránce. */
function applyBoardSkin(id, doc = document) {
  for (const el of doc.querySelectorAll('.cm-chessboard')) {
    for (const s of BOARD_SKINS) el.classList.remove('skin-' + s);
    el.classList.add('skin-' + id);
  }
}

export function mountCollection(container, { storage = defaultStorage(), reload = () => location.reload(), confirmFn = (m) => confirm(m) } = {}) {
  let note = '';
  const draw = () => {
    container.innerHTML = renderCollection({
      unlocked: normalizeCollection(loadProgram(storage).collection).unlocked,
      board: loadBoardSkin(storage), pieces: loadPieceSet(storage), note,
    });
  };
  container.onclick = (e) => {
    const b = e.target.closest('.col-card[data-id]');
    if (b) {
      const { kind, id } = b.dataset;
      if (kind === 'board') {
        saveLook({ board: id }, storage);
        applyBoardSkin(id);
        note = '';
      } else {
        if (loadPieceSet(storage) === id) return;
        saveLook({ pieces: id }, storage);
        reload(); // figurky se načítají jednou při startu → nová sada až po obnovení stránky
        return;
      }
      draw();
      return;
    }
    if (e.target.closest('#col-save')) {
      const blob = new Blob([makeBackup(storage)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = backupName();
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      note = '<p class="fb fb-ok">Stahuju zálohu (soubor tah-za-tahem-zaloha-….json). Ulož si ji třeba na Disk Google nebo pošli e-mailem sobě.</p>';
      draw();
    }
  };
  container.onchange = async (e) => {
    const input = e.target.closest('#col-file');
    const file = input?.files?.[0];
    if (!file) return;
    const text = await file.text();
    if (!confirmFn('Obnovit ze zálohy? Všechna současná data (série, sbírka, dril, repertoár, rozbor) se nahradí daty ze souboru.')) { input.value = ''; return; }
    const r = restoreBackup(storage, text);
    if (r.ok) { globalThis.dispatchEvent?.(new Event(RESTORE_EVENT)); reload(); return; }
    note = `<p class="fb fb-wrong">${r.error}</p>`;
    draw();
  };
  draw();
  return () => { container.onclick = null; container.onchange = null; };
}

export { KIND_LABEL };
