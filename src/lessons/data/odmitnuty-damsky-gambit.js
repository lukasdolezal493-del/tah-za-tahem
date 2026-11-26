export default {
  "id": "odmitnuty-damsky-gambit",
  "title": "Odmítnutý dámský gambit",
  "group": "cerne-d4",
  "color": "b",
  "intro": "Proti 1. d4 hraješ 1… d5. Když bílý zahraje 2. c4 (dámský gambit), nabízí pěšce. Nebereš ho — hraješ 2… e6 a postavíš pevný střed. Je to jedna z nejspolehlivějších obran vůbec.",
  "plan": [
    "2… e6 drží pěšce d5. Neber c4.",
    "Vyvíjej: Jf6, Se7, rošáda.",
    "Pak h6 (zeptáš se střelce g5) a b6 se Sb7, nebo … c5 pro boj o střed.",
    "Když bílý vezme pěšce d5 jezdcem, často je to past — počítej!"
  ],
  "lines": [
    {
      "id": "hlavni",
      "type": "hlavni",
      "name": "Hlavní linie: 4. Sg5",
      "moves": "d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6",
      "comments": {
        "3": "Dámský gambit — bílý nabízí pěšce c4.",
        "4": "Neber, drž d5 pěšcem e6.",
        "6": "Vyvíjíš.",
        "7": "Vazba jezdce f6 k dámě.",
        "8": "Střelec e7 vazbu ruší.",
        "10": "Rošáda.",
        "12": "h6 — zeptáš se střelce.",
        "14": "b6 a pak Sb7 — střelec půjde na dlouhou diagonálu."
      }
    },
    {
      "id": "vymena",
      "type": "odbocka",
      "name": "Odbočka: výměnná varianta",
      "moves": "d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6 e3 Be7 Bd3 O-O",
      "comments": {
        "8": "Ber pěšcem e — otevře se střelec c8.",
        "10": "c6 drží d5.",
        "14": "Rošáda, pak … Jbd7 a … Ve8."
      }
    },
    {
      "id": "jf3-sf4",
      "type": "odbocka",
      "name": "Odbočka: 5. Sf4",
      "moves": "d4 d5 c4 e6 Nf3 Nf6 Nc3 Be7 Bf4 O-O e3 c5",
      "comments": {
        "12": "Úder c5 — boj o střed."
      }
    },
    {
      "id": "past-slon",
      "type": "past",
      "name": "Past se slonem",
      "moves": "d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5 Nxd5 Nxd5 Bxd8 Bb4+ Qd2 Bxd2+ Kxd2 Kxd8",
      "summary": "Bílý myslí, že jezdec f6 je přivázaný, a vezme pěšce d5. Obětí dámy vyhraješ figuru.",
      "comments": {
        "8": "Jezdec na d7 — vypadá to, že pěšec d5 je slabý…",
        "11": "Bílý bere pěšce: myslí si, že jezdec f6 je přivázaný.",
        "12": "Ber jezdce! Obětuješ dámu…",
        "13": "…bílý ji vezme…",
        "14": "…a přijde šach střelcem!",
        "16": "Bereš dámu zpět.",
        "18": "Výsledek: máš figuru navíc. Tomu se říká past se slonem."
      }
    }
  ]
};
