export default {
  "id": "proti-ovcakovi",
  "title": "Proti matu ovčákem",
  "group": "cerne-e4",
  "color": "b",
  "intro": "Mat ovčákem: bílý vytáhne brzy dámu (2. Dh5) a střelce na c4 a hrozí Dxf7 mat. Na tvé úrovni je to nejčastější past. Pár jednoduchých tahů ho zastaví a bílá dáma se naopak stane terčem.",
  "plan": [
    "Nejdřív kryj e5: 2… Jc6.",
    "Po Sc4 hraj g6 — dáma musí ustoupit a mat na f7 už nehrozí.",
    "Pak Jf6 (zablokuje dámě cestu na f7) a Sg7, potom rošáda.",
    "Nikdy nehraj Jf6 dřív, než zablokuješ útok na f7 — po Dxf7 je mat!"
  ],
  "lines": [
    {
      "id": "hlavni",
      "type": "hlavni",
      "name": "Hlavní linie: 2. Dh5 Jc6 3. Sc4 g6",
      "moves": "e4 e5 Qh5 Nc6 Bc4 g6 Qf3 Nf6 Ne2 Bg7",
      "comments": {
        "3": "Výpad dámou — hrozí Dxe5+ a později Dxf7.",
        "4": "Kryješ pěšce e5.",
        "5": "Střelec + dáma míří na f7: hrozí Dxf7 mat!",
        "6": "g6 vyhání dámu a zavírá jí cestu k f7.",
        "7": "Dáma se vrací na f3 — zase míří na f7.",
        "8": "Jezdec f6 stojí dámě v cestě — na f7 už nedosáhne.",
        "10": "Střelec na g7 a pak rošáda. Bílá dáma stojí zbytečně venku."
      }
    },
    {
      "id": "sc4-dh5",
      "type": "odbocka",
      "name": "Odbočka: nejdřív 2. Sc4",
      "moves": "e4 e5 Bc4 Nc6 Qh5 g6 Qf3 Nf6",
      "comments": {
        "5": "Stejný plán, jen v jiném pořadí.",
        "6": "Zase g6.",
        "8": "A zase Jf6 — dáma f3 už na f7 nedosáhne."
      }
    },
    {
      "id": "past-dxe5",
      "type": "past",
      "name": "Past: dáma bere krytého pěšce",
      "moves": "e4 e5 Qh5 Nc6 Bc4 g6 Qxe5+ Nxe5",
      "summary": "Pěšec e5 je krytý jezdcem c6 — dáma, která ho vezme, je ztracená.",
      "comments": {
        "7": "Bílý bere pěšce — ale ten je krytý jezdcem c6!",
        "8": "Bereš dámu."
      }
    },
    {
      "id": "past-g4",
      "type": "past",
      "name": "Past: 5. g4? Jd4!",
      "moves": "e4 e5 Qh5 Nc6 Bc4 g6 Qf3 Nf6 g4 Nd4 Qd1 d5",
      "summary": "Bílý chce vyhnat jezdce, ale tvůj jezdec napadne dámu a hrozí vidličkou.",
      "comments": {
        "9": "Chyba — bílý chce vyhnat jezdce f6.",
        "10": "Jezdec napadá dámu a hrozí Jxc2+ (vidlička na krále a věž).",
        "12": "Úder do středu, bílý je ve velkých problémech."
      }
    },
    {
      "id": "past-db3",
      "type": "past",
      "name": "Past: 5. Db3? Jd4!",
      "moves": "e4 e5 Qh5 Nc6 Bc4 g6 Qf3 Nf6 Qb3 Nd4 Bxf7+ Ke7 Qc4 b5",
      "summary": "Bílá dáma znovu míří na f7, ale ty ji vyháníš s tempem.",
      "comments": {
        "9": "Dáma znovu míří na f7.",
        "10": "Jezdec napadá dámu a hrozí Jxc2+.",
        "11": "Bílý bere na f7 se šachem…",
        "12": "Král jde na e7 — neboj, je v bezpečí.",
        "14": "b5! Vyháníš dámu a střelec f7 brzy padne."
      }
    }
  ]
};
