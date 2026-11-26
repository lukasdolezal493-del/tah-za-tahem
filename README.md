# Tah za tahem

Šachový trenér v prohlížeči. Táhneš za obě barvy a po každém tahu se dozvíš:

- jak byl tah dobrý (výborný / dobrý / nepřesnost / chyba / hrubá chyba),
- co bylo lepší, a to i s ukázkou pokračování na několik tahů (šipky na šachovnici),
- jaké zahájení se právě hraje (česky).

Mozkem je šachový program **Stockfish**, který běží přímo v prohlížeči. Nic se neposílá na server, nic se neplatí a funguje to i offline (appka se dá nainstalovat do mobilu).

Appka slouží k tréninku a k rozboru **po** partii. Při živé partii na chess.com ani jinde ji nepoužívej. Je to proti pravidlům fair play.

## Spuštění pro vývoj

```bash
npm install      # stáhne knihovny a zkopíruje Stockfish a grafiku do public/
npm run dev      # vývojový server
npm test         # testy
npm run build    # produkční build do dist/
npm run openings # znovu vygeneruje public/openings.json z data/openings
```

Nasazení: každý push do větve `main` se přes GitHub Actions nasadí na GitHub Pages.

## Licence použitých dat a knihoven

- [Stockfish.js](https://github.com/nmrugg/stockfish.js): GPL-3.0
- Názvy zahájení: [lichess-org/chess-openings](https://github.com/lichess-org/chess-openings), CC0
- Šachovnice: [cm-chessboard](https://github.com/shaack/cm-chessboard), MIT
- Pravidla tahů: [chess.js](https://github.com/jhlywa/chess.js), BSD-2
