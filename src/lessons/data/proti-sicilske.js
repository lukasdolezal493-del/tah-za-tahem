export default {
  "id": "proti-sicilske",
  "title": "Proti sicilské: 2. c3",
  "group": "bile",
  "color": "w",
  "intro": "Sicilská obrana (1… c5) je nejoblíbenější odpověď na 1. e4. Hlavní varianty mají obrovskou teorii — proto hraješ 2. c3 (Alapinova varianta). Chceš postavit dva pěšce ve středu: c3 připraví d4.",
  "plan": [
    "Tahem c3 připravíš d4 — pak máš pěšce na e4 a d4.",
    "Když černý zahraje 2… d5, bereš exd5 a jeho dámu na d5 vyháníš vývojem (Jf3, Se2, Jc3).",
    "Když zahraje 2… Jf6, pošli pěšce na e5 — jezdec musí uhnout a ty hraješ d4.",
    "Rošáda brzy, pak věže do středu (Ve1, Vd1)."
  ],
  "lines": [
    {
      "id": "hlavni",
      "type": "hlavni",
      "name": "Hlavní linie: 2… d5",
      "moves": "e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 e6 Be2 Nc6 O-O cxd4 cxd4",
      "comments": {
        "3": "Připravuješ d4.",
        "4": "Černý hned útočí na tvého pěšce e4.",
        "5": "Bereš — černý musí brát dámou a ta bude venku brzy.",
        "7": "Postavíš pěšce do středu.",
        "9": "Vyvíjíš jezdce.",
        "11": "Střelec ven, připravuješ rošádu.",
        "13": "Rošáda.",
        "15": "Máš pěšce d4 ve středu a volnou hru. Další tah Jc3 napadne dámu."
      }
    },
    {
      "id": "jf6",
      "type": "odbocka",
      "name": "Odbočka: 2… Jf6",
      "moves": "e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6 Bc4",
      "comments": {
        "4": "Černý útočí na e4.",
        "5": "Pěšec dopředu — jezdec musí uhnout.",
        "7": "Teď máš ve středu dva pěšce.",
        "9": "Nebereš hned, nejdřív vyvíjíš.",
        "13": "Střelec napadá jezdce d5."
      }
    },
    {
      "id": "sg4",
      "type": "odbocka",
      "name": "Odbočka: vazba Sg4",
      "moves": "e4 c5 c3 d5 exd5 Qxd5 d4 Nc6 Nf3 Bg4 Be2 cxd4 cxd4 e6 Nc3",
      "comments": {
        "10": "Střelec vazí tvého jezdce f3 k dámě.",
        "11": "Střelec e2 se postaví mezi jezdce a dámu — vazba přestane bolet.",
        "15": "Jezdec napadá dámu s tempem."
      }
    },
    {
      "id": "past-je4",
      "type": "past",
      "name": "Past: jezdec bez ústupu",
      "moves": "e4 c5 c3 Nf6 e5 Ne4 d3 Ng5 Bxg5",
      "summary": "Jezdec na e4 nemá kam ustoupit — vyhraješ figuru.",
      "comments": {
        "6": "Chyba — jezdec na e4 nemá bezpečné ústupové pole.",
        "7": "Pěšec d3 vyhání jezdce.",
        "8": "Jezdec uskočí na g5, ale tam ho můžeš vzít.",
        "9": "Bereš celou figuru."
      }
    }
  ]
};
