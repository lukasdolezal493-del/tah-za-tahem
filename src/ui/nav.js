const TABS = [
  { id: 'dnes', label: 'Dnes', icon: '⚑' },
  { id: 'rozbor', label: 'Rozbor', icon: '⚖' },
  { id: 'partie', label: 'Partie', icon: '♟' },
  { id: 'lekce', label: 'Lekce', icon: '❦' },
  { id: 'dril', label: 'Dril', icon: '⚔' },
  { id: 'ulohy', label: 'Úlohy', icon: '✠' },
  { id: 'bitva', label: 'Bitva', icon: '♜' },
];

// Za ikonou je výběr varianty U+FE0E: znak se kreslí jako text, ne jako barevné emoji.
const TEXT_STYLE = '︎';

/** Záložky: na mobilu spodní lišta s ikonou, na PC v hlavičce. */
export function renderNav(active) {
  return `<nav class="tabs">${TABS.map((t) => `<a class="tab${t.id === active ? ' active' : ''}" href="#${t.id}"><span class="tab-ic" aria-hidden="true">${t.icon}${TEXT_STYLE}</span><span class="tab-tx">${t.label}</span></a>`).join('')}</nav>`;
}

/** '#lekce/skotska' → { view: 'lekce', id: 'skotska' } */
export function parseHash(hash) {
  const [view, id] = String(hash || '').replace(/^#/, '').split('/');
  const known = TABS.some((t) => t.id === view) || view === 'repertoar' || view === 'cesta' || view === 'sbirka';
  return { view: known ? view : 'dnes', id: id || null };
}
