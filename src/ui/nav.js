const TABS = [
  { id: 'dnes', label: 'Dnes' },
  { id: 'rozbor', label: 'Rozbor' },
  { id: 'partie', label: 'Partie' },
  { id: 'lekce', label: 'Lekce' },
  { id: 'dril', label: 'Dril' },
  { id: 'ulohy', label: 'Úlohy' },
];

/** Záložky v hlavičce. */
export function renderNav(active) {
  return `<nav class="tabs">${TABS.map((t) => `<a class="tab${t.id === active ? ' active' : ''}" href="#${t.id}">${t.label}</a>`).join('')}</nav>`;
}

/** '#lekce/skotska' → { view: 'lekce', id: 'skotska' } */
export function parseHash(hash) {
  const [view, id] = String(hash || '').replace(/^#/, '').split('/');
  const known = TABS.some((t) => t.id === view) || view === 'repertoar' || view === 'cesta';
  return { view: known ? view : 'dnes', id: id || null };
}
