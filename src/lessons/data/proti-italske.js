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
  "lines": [
    {
      "id": "hlavni",
      "type": "hlavni",
      "name": "Hlavní linie: klidná italská",
      "moves": "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O Re1 a6",
      "comments": {
        "5": "Bílý střelec míří na f7.",
        "6": "Tvůj střelec míří na f2.",
        "8": "Jezdec útočí na e4 a připravuje rošádu.",
        "10": "Pěšec d6 drží e5 a otevírá střelce c8.",
        "12": "Rošáda — král v bezpečí.",
        "14": "a6 dává střelci c5 ústupové pole a7."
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
    }
  ]
};
