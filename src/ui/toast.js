// Oznámení o denních úkolech: zlatá plaketa nahoře s meči / štíty („Druhý meč ze tří“, „Splněno“).
import { REWARDS } from '../program/rewards.js';
import { rewardPreview } from './glory.js';

export const NOTE_EVENT = 'tzt-ukol';

const NS = 'http://www.w3.org/2000/svg';
// vlastní siluety (stejné na všech telefonech, na rozdíl od emoji)
const SHAPES = {
  sword: 'M12 1 L14 4 L14 15 L10 15 L10 4 Z M6 15 H18 V17.2 H6 Z M10.8 17.2 H13.2 V20.4 H10.8 Z M10.4 22 a1.6 1.6 0 1 0 3.2 0 a1.6 1.6 0 1 0 -3.2 0',
  shield: 'M12 1.5 L21 4.5 V11 C21 16.5 17 20.5 12 22.5 C7 20.5 3 16.5 3 11 V4.5 Z M10.8 5 V10 H6 V12.4 H10.8 V19 H13.2 V12.4 H18 V10 H13.2 V5 Z',
};

function icon(doc, kind, cls) {
  const svg = doc.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('class', `toast-ic ${cls}`);
  svg.setAttribute('aria-hidden', 'true');
  const p = doc.createElementNS(NS, 'path');
  p.setAttribute('d', SHAPES[kind]);
  p.setAttribute('fill-rule', 'evenodd');
  svg.appendChild(p);
  return svg;
}

function part(doc, tag, cls, text) {
  const el = doc.createElement(tag);
  el.className = cls;
  if (text) el.textContent = text;
  return el;
}

/** Zobrazí jedno oznámení. Splněný úkol vede klikem na Dnes. */
export function showToast(note, { doc = document, ms } = {}) {
  let box = doc.getElementById('toasts');
  if (!box) {
    box = doc.createElement('div');
    box.id = 'toasts';
    box.setAttribute('role', 'status');
    box.setAttribute('aria-live', 'polite');
    doc.body.appendChild(box);
  }
  // novější zpráva o stejném úkolu nahradí starší (žádné hromadění)
  if (note.task) for (const old of box.querySelectorAll('.toast')) if (old.dataset.task === note.task) old.remove();
  const el = doc.createElement(note.kind === 'progress' ? 'div' : 'a');
  if (note.task) el.dataset.task = note.task;
  el.className = `toast toast-${note.kind}`;
  if (note.kind !== 'progress') el.href = note.href ?? '#dnes';
  if (note.head) el.appendChild(part(doc, 'div', 'toast-head', note.head));
  if (note.icon && note.target) {
    const row = part(doc, 'div', 'toast-icons');
    for (let i = 1; i <= note.target; i++) {
      row.appendChild(icon(doc, note.icon, i > note.count ? 'off' : i === note.count ? 'on new' : 'on'));
    }
    el.appendChild(row);
  }
  const rw = note.reward && REWARDS.find((r) => r.id === note.reward);
  if (rw) {
    const prev = part(doc, 'div', 'toast-reward-prev');
    prev.innerHTML = rewardPreview(rw, { n: 4, pieces: ['wk', 'wq', 'bn'] }); // vlastní konstanty, žádný vstup uživatele
    el.appendChild(prev);
  }
  el.appendChild(part(doc, 'div', 'toast-text', note.text));
  box.appendChild(el);
  const life = ms ?? (note.kind === 'progress' ? 2600 : note.kind === 'reward' ? 6500 : 4500);
  setTimeout(() => el.remove(), life);
  return el;
}

/** Poslouchá oznámení z programu (events.js) a ukazuje je. */
export function listenToasts(win = window) {
  const h = (e) => { for (const n of e.detail ?? []) showToast(n, { doc: win.document }); };
  win.addEventListener(NOTE_EVENT, h);
  return () => win.removeEventListener(NOTE_EVENT, h);
}
