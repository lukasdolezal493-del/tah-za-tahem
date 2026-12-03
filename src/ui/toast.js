// Oznámení o denních úkolech: krátká bublina nahoře („Zahájení 2/3“, „Splněno“).
export const NOTE_EVENT = 'tzt-ukol';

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
  // novější zpráva o stejném úkolu nahradí starší (žádné hromadění 1/3, 2/3 …)
  if (note.task) for (const old of box.querySelectorAll('.toast')) if (old.dataset.task === note.task) old.remove();
  const el = doc.createElement(note.kind === 'progress' ? 'div' : 'a');
  if (note.task) el.dataset.task = note.task;
  el.className = `toast toast-${note.kind}`;
  el.textContent = note.text;
  if (note.kind !== 'progress') el.href = '#dnes';
  box.appendChild(el);
  const life = ms ?? (note.kind === 'progress' ? 2200 : 4500);
  setTimeout(() => el.remove(), life);
  return el;
}

/** Poslouchá oznámení z programu (events.js) a ukazuje je. */
export function listenToasts(win = window) {
  const h = (e) => { for (const n of e.detail ?? []) showToast(n, { doc: win.document }); };
  win.addEventListener(NOTE_EVENT, h);
  return () => win.removeEventListener(NOTE_EVENT, h);
}
