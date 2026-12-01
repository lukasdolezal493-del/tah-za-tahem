// Úrovně počítače v Bitvě. Parametry výběru tahu ladí scripts/bot-calibrate.mjs
// (měří průměrnou ztrátu na tah — ACPL). ELO je hrubý odhad, doladí se hraním.
// multipv = kolik tahů počítač zvažuje, depth = jak daleko vidí, temperature = jak ochotně
// sáhne po horším tahu, blunder = šance na úplně nahodilý tah z kandidátů.
export const LEVELS = [
  { id: 1, name: 'Panoš', elo: 600, multipv: 12, depth: 2, movetimeMs: 100, temperature: 300, blunder: 0.15 },
  { id: 2, name: 'Zbrojnoš', elo: 750, multipv: 10, depth: 3, movetimeMs: 150, temperature: 180, blunder: 0.1 },
  { id: 3, name: 'Rytíř', elo: 900, multipv: 8, depth: 4, movetimeMs: 200, temperature: 140, blunder: 0.08 },
  { id: 4, name: 'Velitel', elo: 1200, multipv: 7, depth: 5, movetimeMs: 250, temperature: 90, blunder: 0.05 },
  { id: 5, name: 'Král', elo: 1500, multipv: 5, depth: 7, movetimeMs: 400, temperature: 45, blunder: 0.02 },
];
