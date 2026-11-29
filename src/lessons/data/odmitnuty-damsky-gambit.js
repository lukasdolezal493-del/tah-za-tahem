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
  "slot": "cerne-d4",
  "option": "d5",
  "fallback": [
    "Když bílý nehraje c4, drž d5 a vyvíjej Jf6, e6 (nebo nejdřív Sf5), Sd6, rošáda.",
    "Když bere cxd5, ber zpět pěšcem exd5 — otevře se cesta tvému střelci c8.",
    "Proti vazbě Sg5 pomůže h6 nebo Se7."
  ],
  "lines": [
    {
      "id": "hlavni",
      "type": "hlavni",
      "name": "Hlavní linie: 4. Sg5",
      "moves": "d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6 Bd3 dxc4 Bxc4 a6 O-O Bb7",
      "comments": {
        "3": "Dámský gambit — bílý nabízí pěšce c4.",
        "4": "Neber, drž d5 pěšcem e6.",
        "6": "Vyvíjíš.",
        "7": "Vazba jezdce f6 k dámě.",
        "8": "Střelec e7 vazbu ruší.",
        "10": "Rošáda.",
        "12": "h6 — zeptáš se střelce.",
        "14": "b6 a pak Sb7 — střelec půjde na dlouhou diagonálu.",
        "16": "Bereš na c4 až teď, když bílý vyvinul střelce na d3 — ten musí táhnout podruhé a ty získáš čas.",
        "18": "Připravíš b5: vyženeš střelce c4 a zabereš prostor.",
        "20": "Střelec na dlouhou diagonálu — míří na střed a na královské křídlo. Dál Jbd7 a c5."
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
    },
    {
      "id": "vetev-1",
      "type": "vetev",
      "name": "Větev: 4. Jf3",
      "moves": "d4 d5 c4 e6 Nc3 Nf6 Nf3 Be7 Bg5 h6 Bh4 Nbd7 e3 O-O Bd3 dxc4",
      "comments": {
        "8": "Stejný tah jako v hlavní linii, jen v jiném pořadí: střelec se vyvine a chystá rošádu.",
        "10": "Ptáš se střelce g5: ustoupí, nebo se vymění?",
        "12": "Vyvíjíš jezdce.",
        "14": "Rošáda — král v bezpečí.",
        "16": "Bereš na c4 až teď, když bílý vyvinul střelce na d3 — musí táhnout podruhé a ty získáš čas na c5."
      }
    },
    {
      "id": "vetev-2",
      "type": "vetev",
      "name": "Větev: 3. e3",
      "moves": "d4 d5 c4 e6 e3 Nf6 Nf3 c5 Nc3 a6 cxd5 exd5 Be2 cxd4 Nxd4 Bd6",
      "comments": {
        "6": "Bílý si sám zavřel střelce c1 (e3). Ty normálně vyvíjej.",
        "8": "Útočíš na d4 — bílý hraje pasivně, tak si bereš prostor.",
        "10": "Malý tah: a6 hlídá pole b5, takže tam bílý jezdec ani střelec nemůže.",
        "12": "Bereš pěšcem — střelec c8 má volnou cestu.",
        "14": "Vyměníš na d4. Tvůj pěšec d5 zůstane bez sousedů (izolovaný), ale figury dostanou volné cesty.",
        "16": "Střelec na aktivní pole, míří na královské křídlo. Pak rošáda a Jc6."
      }
    },
    {
      "id": "vetev-3",
      "type": "vetev",
      "name": "Větev: 3. cxd5",
      "moves": "d4 d5 c4 e6 cxd5 exd5 Nc3 c6 Nf3 Bf5 Bf4 h6 e3 Nf6 Bd3 Bxd3",
      "comments": {
        "6": "Bereš pěšcem: střelec c8 dostane volnou cestu.",
        "8": "Kryješ d5 a hlídáš pole b5.",
        "10": "Střelec ven na aktivní pole — tady ho nic nezavírá.",
        "12": "Malý tah: bílý nebude moct na g5 a tvůj střelec f5 má úkryt na h7.",
        "14": "Vyvíjíš jezdce.",
        "16": "Vyměníš střelce — bílý střelec d3 byl jeho nejlepší útočník. Pak Se7 a rošáda."
      }
    },
    {
      "id": "vetev-4",
      "type": "vetev",
      "name": "Větev: 5. Jf3",
      "moves": "d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 Nf3 h6 Bh4 Nbd7 e3 O-O Bd3 dxc4",
      "comments": {
        "10": "Bílý hraje Jf3 místo e3 — ty pokračuješ stejně. h6 se ptá střelce g5.",
        "12": "Vyvíjíš jezdce.",
        "14": "Rošáda — král v bezpečí.",
        "16": "Bereš na c4 až teď, když bílý vyvinul střelce na d3 — musí táhnout podruhé a ty získáš čas na c5."
      }
    },
    {
      "id": "vetev-5",
      "type": "vetev",
      "name": "Větev: 4. e3",
      "moves": "d4 d5 c4 e6 Nc3 Nf6 e3 Be7 Nf3 O-O Bd3 dxc4 Bxc4 a6 O-O b5",
      "comments": {
        "8": "Bílý si zavřel střelce c1. Vyvíjej klidně a jdi na rošádu.",
        "10": "Rošáda.",
        "12": "Bereš na c4 až teď — bílý střelec d3 musí táhnout podruhé.",
        "14": "Připravíš b5 s útokem na střelce.",
        "16": "Vyženeš střelce a zabereš prostor. Dál Sb7 a c5."
      }
    },
    {
      "id": "vetev-6",
      "type": "vetev",
      "name": "Větev: 5. e3",
      "moves": "d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 h6 Bh4 Be7 Nf3 O-O Bd3 dxc4",
      "comments": {
        "10": "Ptáš se střelce g5: ustoupí, nebo se vymění?",
        "12": "Vyvíjíš střelce. Jezdec f6 už není přišpendlený k dámě — střelec e7 stojí mezi nimi.",
        "14": "Rošáda — král v bezpečí.",
        "16": "Bereš na c4 až teď, když bílý vyvinul střelce na d3 — musí táhnout podruhé a ty získáš čas na c5."
      }
    },
    {
      "id": "vetev-7",
      "type": "vetev",
      "name": "Větev: 5. Jf3",
      "moves": "d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 Nf3 h6 Bh4 Be7 e3 O-O Bd3 dxc4",
      "comments": {
        "10": "Ptáš se střelce g5: ustoupí, nebo se vymění?",
        "12": "Vyvíjíš střelce. Jezdec f6 už není přišpendlený k dámě — střelec e7 stojí mezi nimi.",
        "14": "Rošáda — král v bezpečí.",
        "16": "Bereš na c4 až teď, když bílý vyvinul střelce na d3 — musí táhnout podruhé a ty získáš čas na c5."
      }
    }
  ]
};
