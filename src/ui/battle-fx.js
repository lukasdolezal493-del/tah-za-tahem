// Jednoduché bojové braní (Bitva B1): záblesk na poli, jiskry, otřes a zvuk.
// Vrstva leží NAD šachovnicí; velikost .cm-chessboard se nikdy nemění.

let audio = null;

/** Krátké „řinčení“ syntetizované v prohlížeči (žádné soubory, funguje offline). */
function clash() {
  const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
  if (!AC) return;
  try {
    audio ??= new AC();
    if (audio.state === 'suspended') audio.resume();
    const t = audio.currentTime;
    // úder: krátký šum přes pásmový filtr
    const len = Math.floor(audio.sampleRate * 0.18);
    const buf = audio.createBuffer(1, len, audio.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3;
    const noise = audio.createBufferSource();
    noise.buffer = buf;
    const bp = audio.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 2400;
    bp.Q.value = 0.8;
    const ng = audio.createGain();
    ng.gain.value = 0.5;
    noise.connect(bp).connect(ng).connect(audio.destination);
    noise.start(t);
    // kov: neladící tóny, které rychle doznívají
    for (const [f, v] of [[1870, 0.12], [2730, 0.08], [990, 0.1]]) {
      const o = audio.createOscillator();
      const g = audio.createGain();
      o.type = 'triangle';
      o.frequency.value = f;
      g.gain.setValueAtTime(v, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
      o.connect(g).connect(audio.destination);
      o.start(t);
      o.stop(t + 0.5);
    }
  } catch { /* zvuk není nutný */ }
}

const done = (anim, node) => anim.finished.then(() => node.remove(), () => node.remove());

/**
 * Efekt braní na poli `square` (např. 'd5'). `wrap` = obal šachovnice (position: relative),
 * `orientation` = 'w' | 'b' (kdo je dole).
 */
export function captureFx(wrap, square, orientation = 'w', { sound = true } = {}) {
  if (sound) clash();
  const svg = wrap?.querySelector('svg');
  if (!wrap || !svg || typeof wrap.animate !== 'function') return;
  const wr = wrap.getBoundingClientRect();
  const br = svg.getBoundingClientRect();
  const sq = br.width / 8;
  if (!sq) return;
  const f = square.charCodeAt(0) - 97;
  const r = Number(square[1]) - 1;
  const x = orientation === 'w' ? f : 7 - f;
  const y = orientation === 'w' ? 7 - r : r;
  const cx = br.left - wr.left + (x + 0.5) * sq;
  const cy = br.top - wr.top + (y + 0.5) * sq;

  const flash = document.createElement('div');
  flash.className = 'battle-flash';
  Object.assign(flash.style, { left: cx - sq + 'px', top: cy - sq + 'px', width: sq * 2 + 'px', height: sq * 2 + 'px' });
  wrap.appendChild(flash);
  done(flash.animate([
    { opacity: 0, transform: 'scale(.3)' },
    { opacity: 1, transform: 'scale(1)', offset: 0.25 },
    { opacity: 0, transform: 'scale(1.4)' },
  ], { duration: 420, easing: 'ease-out' }), flash);

  for (let i = 0; i < 8; i++) {
    const s = document.createElement('div');
    s.className = 'battle-spark';
    Object.assign(s.style, { left: cx + 'px', top: cy + 'px' });
    wrap.appendChild(s);
    const a = (i / 8) * Math.PI * 2 + Math.random() * 0.5;
    const dist = sq * (0.6 + Math.random() * 0.6);
    done(s.animate([
      { transform: 'translate(-50%,-50%)', opacity: 1 },
      { transform: `translate(calc(-50% + ${Math.cos(a) * dist}px), calc(-50% + ${Math.sin(a) * dist}px))`, opacity: 0 },
    ], { duration: 380 + Math.random() * 120, easing: 'ease-out' }), s);
  }

  wrap.animate([
    { transform: 'translate(0,0)' }, { transform: 'translate(-4px,3px)' },
    { transform: 'translate(4px,-2px)' }, { transform: 'translate(-2px,1px)' }, { transform: 'translate(0,0)' },
  ], { duration: 260, easing: 'ease-out' });
}
