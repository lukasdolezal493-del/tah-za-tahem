// Cesta slávy (osa odměn za sérii) a náhledy odměn — čisté funkce vracející HTML.
import { REWARDS, nextReward, normalizeCollection, KIND_LABEL } from '../program/rewards.js';
import { SKIN_COLORS } from './board-skin.js';

const BASE = import.meta.env?.BASE_URL ?? '/';
export const dni = (n) => (n === 1 ? 'den' : n >= 2 && n <= 4 ? 'dny' : 'dní');
export const RARITY_CLASS = { základní: 'r-zakladni', běžná: 'r-bezna', neobvyklá: 'r-neobvykla', vzácná: 'r-vzacna', epická: 'r-epicka', legendární: 'r-legendarni' };

/** Náhled odměny: kousek šachovnice (n×n polí), nebo figurky (dáma + jezdec). */
export function rewardPreview(r, { n = 2, pieces = ['wq', 'bn'] } = {}) {
  if (r.kind === 'board') {
    const [light, dark, frame] = SKIN_COLORS[r.id] ?? SKIN_COLORS.pergamen;
    let rects = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) rects += `<rect x="${x * 10}" y="${y * 10}" width="10" height="10" fill="${(x + y) % 2 ? dark : light}"/>`;
    return `<svg class="rw-prev rw-board" viewBox="-1.5 -1.5 ${n * 10 + 3} ${n * 10 + 3}" aria-hidden="true"><rect x="-1.5" y="-1.5" width="${n * 10 + 3}" height="${n * 10 + 3}" fill="${frame}"/>${rects}</svg>`;
  }
  const href = `${BASE}cm/pieces/${r.id}.svg`;
  return `<span class="rw-prev rw-pieces" aria-hidden="true">${pieces.map((p) => `<svg viewBox="0 0 40 40"><use href="${href}#${p}"/></svg>`).join('')}</span>`;
}

/** Osa „Cesta slávy“ na Dnes. `length` = aktuální série (0 při přerušené). */
export function renderGlory(state, length) {
  const owned = normalizeCollection(state.collection).unlocked;
  const next = nextReward(state, length);
  const items = REWARDS.map((r) => {
    const cls = owned[r.id] ? 'gl-owned' : next?.reward.id === r.id ? 'gl-next' : 'gl-locked';
    const mark = owned[r.id] ? '<span class="gl-check">✓</span>' : cls === 'gl-locked' ? '<span class="gl-lock">🔒︎</span>' : '';
    return `<li class="gl-item ${cls} ${RARITY_CLASS[r.rarity]}" title="${r.title} — ${r.days} ${dni(r.days)} v řadě"><span class="gl-medal">${rewardPreview(r)}${mark}</span><span class="gl-day">${r.days}</span></li>`;
  }).join('');
  const head = next
    ? `<p class="gl-next-line">Za <b>${next.left} ${dni(next.left)}</b> v řadě získáš: <strong>${next.reward.title}</strong> <span class="gl-rarity ${RARITY_CLASS[next.reward.rarity]}">${KIND_LABEL[next.reward.kind]} · ${next.reward.rarity}</span></p>`
    : '<p class="gl-next-line"><strong>Máš celou sbírku!</strong> Jsi legenda.</p>';
  return `<section class="glory" aria-label="Cesta slávy">
<div class="gl-top"><h3>Cesta slávy</h3><a class="gl-link" href="#sbirka">Sbírka ›</a></div>
${head}
<ol class="gl-track">${items}</ol>
</section>`;
}
