// Načtení balíku úloh tématu (public/puzzles/<téma>.json), v paměti jen jednou.
const cache = new Map();

export function loadTheme(theme, fetchFn = fetch) {
  if (!cache.has(theme)) {
    const url = `${import.meta.env.BASE_URL}puzzles/${theme}.json`;
    const p = Promise.resolve()
      .then(() => fetchFn(url))
      .then((res) => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then((list) => {
        if (!Array.isArray(list)) throw new Error('Špatný formát úloh');
        return list;
      });
    p.catch(() => cache.delete(theme)); // chybu necachovat, ať jde zkusit znovu
    cache.set(theme, p);
  }
  return cache.get(theme);
}

export const clearThemeCache = () => cache.clear();
