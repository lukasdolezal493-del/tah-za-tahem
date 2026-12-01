// Úrovně počítače v Bitvě. Parametry výběru tahu ladí scripts/bot-calibrate.mjs.
export const LEVELS = [
  { id: 1, name: 'Panoš', elo: 600, multipv: 5, depth: 4, movetimeMs: 150, temperature: 250, blunder: 0.25 },
  { id: 2, name: 'Zbrojnoš', elo: 750, multipv: 5, depth: 6, movetimeMs: 200, temperature: 150, blunder: 0.15 },
  { id: 3, name: 'Rytíř', elo: 900, multipv: 4, depth: 8, movetimeMs: 300, temperature: 80, blunder: 0.08 },
  { id: 4, name: 'Velitel', elo: 1200, multipv: 3, depth: 10, movetimeMs: 400, temperature: 35, blunder: 0.03 },
  { id: 5, name: 'Král', elo: 1500, multipv: 2, depth: 12, movetimeMs: 600, temperature: 12, blunder: 0 },
];
