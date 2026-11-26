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
  "lines": [
    {
      "id": "hlavni",
      "type": "hlavni",
      "name": "Hlavní linie: 3… Da5",
      "moves": "e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bf5 Bc4 e6 Bd2 c6 Qe2",
      "comments": {
        "3": "Bereš pěšce.",
        "4": "Dáma bere zpět — už ve 2. tahu je venku.",
        "5": "Napadáš dámu a vyvíjíš. Tomu se říká získat tempo.",
        "7": "Pěšec do středu.",
        "11": "Střelec míří na f7.",
        "13": "Dáma a5 vazí jezdce c3 ke králi (přes b4 a d2). Střelec d2 vazbu zruší.",
        "15": "Dáma na e2, chystáš velkou rošádu nebo Je5."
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
      "id": "past-je5",
      "type": "past",
      "name": "Past: dáma bez ústupu",
      "moves": "e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bf5 Ne5 Nbd7 Nc4",
      "summary": "Černý nezahrál … c6, jeho dáma na a5 má málo bezpečných polí a tvůj jezdec ji pronásleduje.",
      "comments": {
        "11": "Jezdec skočí do středu a chystá Jc4 s útokem na dámu.",
        "12": "Chyba — černý měl zahrát … c6. Bez něj má dáma na a5 málo bezpečných polí.",
        "13": "Jezdec napadá dámu a5 a ta má málo polí. Černý ztratí materiál."
      }
    }
  ]
};
