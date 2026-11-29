export default {
  "id": "proti-italske",
  "title": "Proti italské: 3… Sc5",
  "group": "cerne-e4",
  "color": "b",
  "intro": "Italská hra (1. e4 e5 2. Jf3 Jc6 3. Sc4): bílý střelec míří na tvé slabé pole f7. Odpovídáš 3… Sc5 — postavíš střelce zrcadlově a hraješ klidně.",
  "plan": [
    "3… Sc5 — tvůj střelec míří na f2, stejně jako bílý na f7.",
    "Pak Jf6, d6 a rošáda. Nespěchej.",
    "Když bílý zahraje c3 a d4, ber exd4 a dej šach Sb4+.",
    "Tah a6 dá střelci c5 ústupové pole a7, kdyby ho bílý vyháněl pěšci."
  ],
  "slot": "cerne-e4",
  "option": "e5",
  "fallback": [
    "Když bílý hraje jinak než c3, drž se plánu: Sc5, Jf6, d6, rošáda.",
    "Když bílý napadne e5 dřív, než ho kryješ, kryj ho d6 nebo jezdcem c6.",
    "Hlídej f7: proti Jg5 pomůže d5 nebo rošáda."
  ],
  "lines": [
    {
      "id": "hlavni",
      "type": "hlavni",
      "name": "Hlavní linie: klidná italská",
      "moves": "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O Re1 a6 d4 Ba7 d5 Ne7 Bg5 Ng4",
      "comments": {
        "5": "Bílý střelec míří na f7.",
        "6": "Tvůj střelec míří na f2.",
        "8": "Jezdec útočí na e4 a připravuje rošádu.",
        "10": "Pěšec d6 drží e5 a otevírá střelce c8.",
        "12": "Rošáda — král v bezpečí.",
        "14": "a6 dává střelci c5 ústupové pole a7.",
        "16": "Střelec ustoupí na a7 — tam ho pěšec nevyžene a dál míří na f2.",
        "18": "Bílý zavřel střed (d5) a napadl jezdce. Jezdec jde na e7 — odtud může přes g6 na královské křídlo.",
        "20": "Bílý hrál Sg5 a zapomněl na f2: jezdec g4 a střelec a7 na něj teď míří oba a kryje ho jen král. Hrozí Jxf2 — bílý musí bránit (Vf1)."
      }
    },
    {
      "id": "d3",
      "type": "odbocka",
      "name": "Odbočka: 4. d3",
      "moves": "e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 O-O d6 c3 a6 a4 Ba7",
      "comments": {
        "12": "a6 předem chystá ústup střelce.",
        "14": "Střelec ustoupí na a7, kde ho pěšci nevyženou."
      }
    },
    {
      "id": "c3-d4",
      "type": "odbocka",
      "name": "Odbočka: c3 a d4",
      "moves": "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5",
      "comments": {
        "9": "Bílý útočí na tvého střelce i pěšce e5.",
        "10": "Bereš.",
        "12": "Šach! Bílý nemůže hned postoupit pěšcem e5.",
        "14": "Vyměníš střelce.",
        "16": "Úder do středu — rozbiješ bílé pěšce."
      }
    },
    {
      "id": "evans",
      "type": "odbocka",
      "name": "Odbočka: Evansův gambit 4. b4",
      "moves": "e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 d6",
      "comments": {
        "7": "Evansův gambit — bílý obětuje pěšce za rychlý útok.",
        "8": "Vezmi ho.",
        "10": "Střelec ustoupí.",
        "12": "d6 drží e5. Vyvíjej se a pěšec navíc ti zůstane."
      }
    },
    {
      "id": "past-jxe5",
      "type": "past",
      "name": "Past: bílý vezme e5 jezdcem",
      "moves": "e4 e5 Nf3 Nc6 Bc4 Bc5 Nxe5 Nxe5 d4 Bb4+ c3 Nxc4",
      "summary": "Bílý vezme pěšce e5, ale ztratí jezdce. Pozor na vidličku pěšcem d4 — odpovíš šachem.",
      "comments": {
        "7": "Chyba! Bílý bere pěšce, ale jezdce nic nekryje.",
        "8": "Bereš jezdce.",
        "9": "Bílý pěšcem napadá střelce i jezdce (vidlička).",
        "10": "Šach! Střelec uteče se šachem.",
        "12": "A bereš ještě střelce c4. Tvůj střelec b4 sice padne (cxb4), ale celkem máš figuru navíc."
      }
    },
    {
      "id": "vetev-1",
      "type": "vetev",
      "name": "Větev: 4. O-O",
      "moves": "e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 d6 h3 h6 Nc3 g5 Be3 g4",
      "comments": {
        "8": "Bílý udělal rošádu hned. Ty normálně vyvíjej: jezdec napadá pěšce e4.",
        "10": "Kryješ e5 a otevíráš cestu střelci c8.",
        "12": "Vezmeš bílému pole g5 (střelec ani jezdec tam nemůže). Bílý král už je na g1 — ty s rošádou počkej.",
        "14": "Útok pěšci: g5 a g4 otevře hru proti bílému králi. Tvůj král může zůstat uprostřed, střed je zavřený pěšci e4 a e5.",
        "16": "Pěšec napadá jezdce f3 a otevírá hru na bílého krále. Máš iniciativu."
      }
    },
    {
      "id": "vetev-2",
      "type": "vetev",
      "name": "Větev: 4. Jc3",
      "moves": "e4 e5 Nf3 Nc6 Bc4 Bc5 Nc3 Nf6 d3 a6 Bg5 h6 Bh4 g5 Bg3 d6",
      "comments": {
        "8": "Vyvíjíš jezdce a napadáš pěšce e4 (kryje ho jezdec c3).",
        "10": "Malý tah a6: připravíš střelci úkryt na a7. Až ho bílý jezdec napadne z a4, nemusíš ho měnit.",
        "12": "Ptáš se střelce g5: vymění se, nebo ustoupí?",
        "14": "Střelec ustoupil, tak ho zaženeš dál. Krátká rošáda je pak riskantní — král zůstane uprostřed nebo půjde na dlouhou stranu.",
        "16": "Kryješ e5 a otevíráš střelce c8."
      }
    }
  ]
};
