export default {
  "id": "proti-caro-kann",
  "title": "Proti Caro-Kann: 3. e5",
  "group": "bile",
  "color": "w",
  "intro": "Caro-Kann (1… c6 a 2… d5) je velmi pevná obrana. Postupovou variantou 3. e5 zabereš prostor podobně jako proti francouzské.",
  "plan": [
    "Pěšec e5 drží prostor, chraň ho pěšcem d4.",
    "Černý střelec často vyjde na f5 — ty vyvíjej klidně: Jf3, Se2, rošáda.",
    "Proti … c5 se neboj: Se3 drží d4.",
    "Když černá dáma vezme pěšce b2, zkontroluj, jestli ho nekryje tvůj střelec c1."
  ],
  "lines": [
    {
      "id": "hlavni",
      "type": "hlavni",
      "name": "Hlavní linie: 3… Sf5",
      "moves": "e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 Be3 Nd7 O-O Ne7",
      "comments": {
        "5": "Postupová varianta.",
        "6": "Černý vyvede střelce před řetěz pěšců.",
        "7": "Jezdec na f3 kryje d4.",
        "9": "Klidný vývoj — Se2 a rošáda.",
        "10": "Černý útočí na d4.",
        "11": "Kryješ d4 střelcem.",
        "13": "Rošáda. Dál c3 nebo c4 a boj o střed."
      }
    },
    {
      "id": "c5",
      "type": "odbocka",
      "name": "Odbočka: 3… c5",
      "moves": "e4 c6 d4 d5 e5 c5 dxc5 e6 Be3 Nh6 Bxh6 gxh6",
      "comments": {
        "7": "Bereš pěšce.",
        "9": "Kryješ pěšce c5.",
        "11": "Bereš jezdce — černému se pokazí pěšci před králem."
      }
    },
    {
      "id": "past-db6",
      "type": "past",
      "name": "Past: otrávený pěšec b2",
      "moves": "e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 Qb6 O-O Qxb2 Bxb2",
      "summary": "Pěšec b2 je krytý střelcem c1 — dáma, která ho vezme, je ztracená.",
      "comments": {
        "10": "Dáma napadá b2.",
        "11": "Klidně rošáda — pěšec b2 je krytý.",
        "12": "Chyba! Dáma bere pěšce…",
        "13": "…ale střelec c1 ho kryl. Celá dáma za pěšce."
      }
    }
  ]
};
