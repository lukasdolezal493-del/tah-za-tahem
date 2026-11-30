/** Stupně programu „Cesta k 1500“ (ELO je odhad, ne měření). */
export const STAGES = [
  { n: 1, title: 'Nic nevisí', elo: 900, themes: ['hangingPiece', 'mateIn1'] },
  { n: 2, title: 'Vidličky', elo: 1000, themes: ['fork', 'mateIn1'] },
  { n: 3, title: 'Vazby a rentgen', elo: 1100, themes: ['pin', 'skewer'] },
  { n: 4, title: 'Odtažený útok', elo: 1200, themes: ['discoveredAttack', 'doubleCheck'] },
  { n: 5, title: 'Mat ve dvou', elo: 1300, themes: ['mateIn2', 'backRankMate'] },
  { n: 6, title: 'Odlákání a vlákání', elo: 1400, themes: ['deflection', 'attraction', 'trappedPiece'] },
  { n: 7, title: 'Obrana a koncovky', elo: 1500, themes: ['defensiveMove', 'endgame'] },
];
