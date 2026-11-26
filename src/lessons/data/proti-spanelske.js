export default {
  "id": "proti-spanelske",
  "title": "Proti španělské: 3… a6",
  "group": "cerne-e4",
  "color": "b",
  "intro": "Španělská hra (3. Sb5) je nejstarší a nejhranější zahájení. Bílý tlačí na tvého jezdce c6, který kryje pěšce e5. Odpovídáš 3… a6 — hned se střelce zeptáš, co chce.",
  "plan": [
    "3… a6: když bílý ustoupí Sa4, hraješ Jf6, Se7 a rošádu.",
    "Pak b5 — vyženeš střelce na b3.",
    "Když bílý vymění Sxc6, ber dxc6 — tvoji střelci mají volné cesty.",
    "Po výměně na c6 nemůže bílý brát e5 zadarmo: Dd4 vrací pěšce."
  ],
  "lines": [
    {
      "id": "hlavni",
      "type": "hlavni",
      "name": "Hlavní linie: uzavřená španělská",
      "moves": "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Na5",
      "comments": {
        "6": "Ptáš se střelce.",
        "8": "Vyvíjíš a útočíš na e4.",
        "10": "Střelec na e7 kryje krále.",
        "12": "Teď b5 — střelec musí ustoupit.",
        "14": "d6 drží e5.",
        "16": "Rošáda.",
        "18": "Jezdec napadá střelce b3."
      }
    },
    {
      "id": "vymena",
      "type": "odbocka",
      "name": "Odbočka: výměna 4. Sxc6",
      "moves": "e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O f6 d4 exd4 Nxd4 c5",
      "comments": {
        "8": "Ber pěšcem d — otevřou se ti střelci.",
        "10": "f6 drží pěšce e5.",
        "14": "Vyženeš jezdce ze středu."
      }
    },
    {
      "id": "d4",
      "type": "odbocka",
      "name": "Odbočka: 6. d4",
      "moves": "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 d4 exd4 e5 Ne4",
      "comments": {
        "12": "Bereš pěšce.",
        "14": "Jezdec skočí do středu, na e4 stojí aktivně."
      }
    },
    {
      "id": "past-jxe5",
      "type": "past",
      "name": "Past: 5. Jxe5? Dd4!",
      "moves": "e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 Nxe5 Qd4 Nf3 Qxe4+ Qe2 Qxe2+ Kxe2",
      "summary": "Po výměně na c6 vypadá pěšec e5 zadarmo, ale Dd4 ho hned vrací.",
      "comments": {
        "9": "Bílý vezme pěšce…",
        "10": "…ale dáma napadá jezdce e5 i pěšce e4 najednou (vidlička).",
        "12": "Pěšce vracíš zpět se šachem.",
        "15": "Výměna dam, bílý král přišel o rošádu. Máš dva střelce a pohodlnou hru."
      }
    }
  ]
};
