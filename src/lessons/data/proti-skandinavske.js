export default {
  "id": "proti-skandinavske",
  "title": "Proti skandinávské: 3. Jc3",
  "group": "bile",
  "color": "w",
  "intro": "Skandinávská obrana (1… d5) hned útočí na tvého pěšce e4. Bereš exd5 a černá dáma vyjde brzy ven — ty ji vyháníš vývojem a získáváš čas (tempo).",
  "plan": [
    "Po 2… Dxd5 hned 3. Jc3 — napadáš dámu a vyvíjíš jezdce.",
    "Postav pěšce na d4, vyvíjej Jf3, Sc4 nebo Se2, pak rošáda.",
    "Černá dáma je zranitelná — hledej tahy, které na ni útočí a zároveň vyvíjí.",
    "Proti střelci na g4 pomůže h3: zeptáš se ho, jestli se chce vyměnit."
  ],
  "slot": "bile-d5",
  "option": "jc3",
  "fallback": [
    "Když černý nebere dámou (2… Jf6), kryj pěšce d5 tahem c4 nebo hraj d4 a Jf3.",
    "Když dáma ustoupí jinam (d6, d8, a5), vyvíjej dál: d4, Jf3, Sc4, rošáda.",
    "Každým tahem buď vyvíjej, nebo útoč na dámu — nejlépe obojí."
  ],
  "lines": [
    {
      "id": "hlavni",
      "type": "hlavni",
      "name": "Hlavní linie: 3… Da5",
      "moves": "e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bf5 Bc4 e6 Bd2 c6 Qe2 Nbd7 d5 cxd5 Nxd5",
      "comments": {
        "3": "Bereš pěšce.",
        "4": "Dáma bere zpět — už ve 2. tahu je venku.",
        "5": "Napadáš dámu a vyvíjíš. Tomu se říká získat tempo.",
        "7": "Pěšec do středu.",
        "11": "Střelec míří na f7.",
        "13": "Dáma a5 vazí jezdce c3 ke králi (přes b4 a d2). Střelec d2 vazbu zruší.",
        "15": "Dáma na e2, chystáš velkou rošádu nebo Je5.",
        "17": "Pěšcem d5 otevřeš střed, dokud černý král stojí na e8.",
        "19": "Jezdec skočí na d5 a otevře střelci d2 cestu na dámu a5 (odtažený útok). Dáma musí uhnout a hrozí Jxf6+."
      }
    },
    {
      "id": "dd6",
      "type": "odbocka",
      "name": "Odbočka: 3… Dd6",
      "moves": "e4 d5 exd5 Qxd5 Nc3 Qd6 d4 Nf6 Nf3 a6 g3 Bg4 Bg2",
      "comments": {
        "6": "Dáma ustoupí na d6.",
        "11": "Připravuješ střelce na dlouhou diagonálu.",
        "13": "Střelec g2 míří přes celou šachovnici."
      }
    },
    {
      "id": "dd8",
      "type": "odbocka",
      "name": "Odbočka: 3… Dd8",
      "moves": "e4 d5 exd5 Qxd5 Nc3 Qd8 d4 Nf6 Nf3 Bg4 h3 Bxf3 Qxf3",
      "comments": {
        "6": "Dáma ustoupí až domů — ztratila hodně času.",
        "11": "h3 se ptá střelce.",
        "13": "Máš dva střelce a náskok ve vývoji."
      }
    },
    {
      "id": "past-jc6",
      "type": "past",
      "name": "Past: 4… Jc6",
      "moves": "e4 d5 exd5 Qxd5 Nc3 Qd6 d4 Nc6 Nb5 Qd7 Bf4",
      "comments": {
        "6": "Dáma ustoupí na d6.",
        "8": "Chyba: jezdec zablokoval pěšce c7, takže černý nemůže zahrát c6 a hlídat pole b5. Tvůj jezdec tam skočí.",
        "9": "Jezdec napadá dámu a hrozí Jxc7+ — vidlička na krále a věž.",
        "10": "Dáma uhne a kryje c7.",
        "11": "Střelec přidá druhý útok na c7. Hrozí Jxc7+ a černý se těžko brání bez ztráty materiálu."
      }
    },
    {
      "id": "past-sf5",
      "type": "past",
      "name": "Past: 4… Sf5",
      "moves": "e4 d5 exd5 Qxd5 Nc3 Qd6 d4 Bf5 Qf3",
      "comments": {
        "6": "Dáma ustoupí na d6.",
        "8": "Chyba: střelec f5 nikdo nekryje a pěšec b7 zůstal bez střelce.",
        "9": "Dáma napadá zároveň střelce f5 i pěšce b7. Obojí černý neubrání — aspoň pěšce získáš."
      }
    },
    {
      "id": "vetev-1",
      "type": "vetev",
      "name": "Větev: 2… Jf6",
      "moves": "e4 d5 exd5 Nf6 d4 Nxd5 c4 Nf6 Nf3 Bg4 Be2 e6 Qb3 b6 h3",
      "comments": {
        "5": "Černý chce pěšce vzít jezdcem. Nedrž ho — hraj d4 a stav střed.",
        "7": "Vyženeš jezdce z d5 a máš dva pěšce ve středu (c4, d4).",
        "9": "Vyvíjíš jezdce.",
        "11": "Střelec e2 zakryje jezdce f3 před vazbou na dámu.",
        "13": "Dáma napadá pěšce b7 — střelec c8 odešel na g4 a b7 nikdo nekryje.",
        "15": "Ptáš se střelce g4: buď ustoupí, nebo ho vymění za jezdce a ty dostaneš dva střelce."
      }
    },
    {
      "id": "vetev-2",
      "type": "vetev",
      "name": "Větev: 3… De6+",
      "moves": "e4 d5 exd5 Qxd5 Nc3 Qe6+ Be2 Nc6 d4 Qg6 Nb5 Kd8 Bf4 e5 dxe5+",
      "comments": {
        "7": "Zakryješ šach střelcem. Černá dáma na e6 stojí špatně — blokuje vlastního pěšce e7 i střelce f8.",
        "9": "Bereš si střed a hrozí d5: pěšec by napadl dámu i jezdce c6 zároveň.",
        "11": "Jezdec napadá c7 — hrozí Jxc7+, vidlička na krále a věž.",
        "13": "Druhá figura míří na c7. Černý král už přišel o rošádu.",
        "15": "Bereš se šachem — otevřel se sloupec d a tvoje dáma míří na krále d8. Rozhodující výhoda."
      }
    },
    {
      "id": "vetev-3",
      "type": "vetev",
      "name": "Větev: 3… De5+",
      "moves": "e4 d5 exd5 Qxd5 Nc3 Qe5+ Be2 Bg4 d4 Bxe2 Ngxe2 Qa5 b4 Qxb4 Qd3",
      "comments": {
        "7": "Zakryješ šach střelcem.",
        "9": "Pěšec d4 vyhání dámu z e5.",
        "11": "Bereš jezdcem g1 — vývoj zdarma.",
        "13": "Pěšec b4 napadá dámu. Když ho vezme, otevře se ti sloupec b pro věž a máš velký náskok ve vývoji.",
        "15": "Dáma ven, příště Vb1 s útokem na dámu b4 i pěšce b7."
      }
    },
    {
      "id": "vetev-4",
      "type": "vetev",
      "name": "Větev: 4… c6",
      "moves": "e4 d5 exd5 Qxd5 Nc3 Qa5 d4 c6 Bd2 Qc7 Nf3 Nf6 h3 Bf5 g4",
      "comments": {
        "9": "Střelec stojí na diagonále k černé dámě a5. Zatím mezi nimi stojí jezdec c3 — až uhne, dáma bude napadená.",
        "11": "Vyvíjíš jezdce.",
        "13": "Malý tah h3: střelec c8 nebude moct na g4.",
        "15": "Střelec přišel na f5 — vyženeš ho pěšcem g4 a dál ho můžeš honit tahy h4–h5."
      }
    },
    {
      "id": "vetev-5",
      "type": "vetev",
      "name": "Větev: 4… e6",
      "moves": "e4 d5 exd5 Qxd5 Nc3 Qd8 d4 e6 Bd3 Nf6 Nf3 Be7 Be3 O-O Qe2",
      "comments": {
        "9": "Černý si zavřel střelce c8 (e6). Vyvíjej klidně — máš víc prostoru.",
        "11": "Vyvíjíš jezdce.",
        "13": "Kryješ pěšce d4.",
        "15": "Dáma uvolní místo pro dlouhou rošádu (O-O-O) — věž pak hned stojí na sloupci d."
      }
    },
    {
      "id": "vetev-6",
      "type": "vetev",
      "name": "Větev: 5… Sg4",
      "moves": "e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bg4 h3 Bh5 g4 Bg6 Ne5",
      "comments": {
        "11": "Ptáš se střelce: vymění se za jezdce, nebo ustoupí?",
        "13": "Střelec ustoupil — vyženeš ho dál pěšcem g4.",
        "15": "Jezdec stojí na silném poli e5 a napadá střelce g6."
      }
    },
    {
      "id": "vetev-7",
      "type": "vetev",
      "name": "Větev: 4… Sf5",
      "moves": "e4 d5 exd5 Qxd5 Nc3 Qd8 d4 Bf5 g4 Bg6 Nf3 e6 h4 h6 Ne5",
      "comments": {
        "9": "Střelec f5 nemá krytí od pěšců — vyženeš ho pěšcem g4.",
        "11": "Vyvíjíš jezdce.",
        "13": "Hrozíš h5 — střelec g6 by neměl kam uhnout a chytil bys ho.",
        "15": "Černý tahem h6 dal střelci únikové pole h7. Jezdec skočí na e5 a napadá ho znovu — výhoda je tvoje."
      }
    },
    {
      "id": "vetev-8",
      "type": "vetev",
      "name": "Větev: 5… e6",
      "moves": "e4 d5 exd5 Qxd5 Nc3 Qd8 d4 Nf6 Nf3 e6 Bd3 Be7 Be3 O-O Qe2",
      "comments": {
        "11": "Černý si zavřel střelce c8 (e6). Klidný vývoj: Sd3, Se3, De2 a dlouhá rošáda.",
        "13": "Kryješ pěšce d4.",
        "15": "Dáma uvolní místo pro dlouhou rošádu (O-O-O) — věž pak hned stojí na sloupci d."
      }
    },
    {
      "id": "vetev-9",
      "type": "vetev",
      "name": "Větev: 4… Jc6",
      "moves": "e4 d5 exd5 Qxd5 Nc3 Qd8 d4 Nc6 d5 Nb4 a3 Na6 Nf3 Nf6 Bf4",
      "comments": {
        "9": "Pěšec vyhání jezdce c6 — ten nemá dobré pole.",
        "11": "Vyženeš jezdce z b4 — skončí na okraji (a6), kde je špatný.",
        "13": "Vyvíjíš jezdce.",
        "15": "Střelec míří na c7. Černý jezdec a6 je mimo hru a ty máš velký náskok ve vývoji."
      }
    },
    {
      "id": "vetev-10",
      "type": "vetev",
      "name": "Větev: 4… c6",
      "moves": "e4 d5 exd5 Qxd5 Nc3 Qd8 d4 c6 Bc4 e6 Nf3 Nf6 Qe2 Be7 Bd3",
      "comments": {
        "9": "Klidný vývoj. Černý pěšec c6 bere jezdci pole c6.",
        "11": "Vyvíjíš jezdce.",
        "13": "Dáma kryje střelce c4 a připravuje rošádu.",
        "15": "Střelec ustoupí na d3, kde ho nevyžene pěšec b5, a míří na královské křídlo. Pak rošáda."
      }
    }
  ]
};
