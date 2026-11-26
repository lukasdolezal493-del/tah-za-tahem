/** Rozparsuje řádek „info …" ze Stockfishe. Skóre je z pohledu strany na tahu. */
export function parseInfo(line) {
  if (!line.startsWith('info ')) return null;
  const t = line.split(/\s+/);
  const si = t.indexOf('score');
  if (si < 0) return null;
  if (t[si + 3] === 'lowerbound' || t[si + 3] === 'upperbound') return null;
  const kind = t[si + 1];
  const val = Number(t[si + 2]);
  const score = kind === 'mate' ? { mate: val } : { cp: val };
  const di = t.indexOf('depth');
  const mi = t.indexOf('multipv');
  const pi = t.indexOf('pv');
  return {
    depth: di >= 0 ? Number(t[di + 1]) : 0,
    multipv: mi >= 0 ? Number(t[mi + 1]) : 1,
    score,
    pv: pi >= 0 ? t.slice(pi + 1) : [],
  };
}

/** „bestmove e2e4 …" → 'e2e4', „bestmove (none)" → null, jiný řádek → undefined. */
export function parseBestMove(line) {
  if (!line.startsWith('bestmove')) return undefined;
  const m = line.split(/\s+/)[1];
  return !m || m === '(none)' ? null : m;
}
