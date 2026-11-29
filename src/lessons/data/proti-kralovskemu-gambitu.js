export default {
  "id": "proti-kralovskemu-gambitu",
  "title": "Proti královskému gambitu",
  "group": "cerne-e4",
  "color": "b",
  "intro": "Královský gambit (2. f4): bílý obětuje pěšce, aby otevřel sloupec f a vrhl se na tvého krále. Vezmi pěšce (2… exf4) a hned úderem 3… d5 otevři hru pro své figury.",
  "plan": [
    "2… exf4 — vezmi nabízeného pěšce.",
    "Po 3. Jf3 hraj d5! Rozbiješ bílý střed a uvolníš střelce.",
    "Pak Jf6, Sd6 a rošáda — vyvineš se rychle a bezpečně.",
    "Nedrž pěšce f4 za každou cenu, důležitější je vývoj."
  ],
  "slot": "cerne-e4",
  "option": "e5",
  "fallback": [
    "Když bílý po exf4 nehraje Jf3, stejně uvolni hru úderem d5.",
    "Vyvíjej Jf6, Sd6, rošáda — pěšec f4 je bonus, ne povinnost.",
    "Hlídej šach na h4 jen jako zbraň, ne jako plán: dámu vytahuj až po vývoji."
  ],
  "lines": [
    {
      "id": "hlavni",
      "type": "hlavni",
      "name": "Hlavní linie: 3… d5",
      "moves": "e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bb5+ c6 dxc6 Nxc6 d4 Bd6 O-O O-O Bxc6 bxc6 c3 Ba6",
      "comments": {
        "3": "Královský gambit.",
        "4": "Bereš.",
        "6": "Úder do středu.",
        "8": "Jezdec napadá pěšce d5.",
        "10": "Šach zakryješ pěšcem.",
        "12": "Ber jezdcem — vyvíjíš.",
        "14": "Střelec kryje pěšce f4.",
        "16": "Rošáda — vývoj máš lepší.",
        "18": "Bereš pěšcem — otevřeš sloupec b pro věž a střelec c8 dostane cestu na a6.",
        "20": "Střelec napadá věž f1 (cesta a6–f1 je volná). Máš dva střelce, bílý jen jednoho."
      }
    },
    {
      "id": "sc4",
      "type": "odbocka",
      "name": "Odbočka: střelcový gambit 3. Sc4",
      "moves": "e4 e5 f4 exf4 Bc4 Nf6 Nc3 c6 d4 Bb4",
      "comments": {
        "5": "Bílý střelec míří na f7.",
        "6": "Jezdec útočí na e4.",
        "8": "c6 připraví d5.",
        "10": "Vazba jezdce c3 — pěšce e4 pak nemá kdo krýt."
      }
    },
    {
      "id": "sc4-pozdeji",
      "type": "odbocka",
      "name": "Odbočka: 5. Sc4",
      "moves": "e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bc4 Nxd5 O-O Be6",
      "comments": {
        "10": "Bereš pěšce zpět.",
        "12": "Střelec e6 kryje jezdce d5 a zavírá diagonálu k f7."
      }
    },
    {
      "id": "past-jc3",
      "type": "past",
      "name": "Past: 4. Jc3? d4!",
      "moves": "e4 e5 f4 exf4 Nf3 d5 Nc3 d4 Ne2 Nc6",
      "summary": "Bílý vyvine jezdce c3 příliš brzy a tvůj pěšec ho vyžene.",
      "comments": {
        "7": "Nepřesnost — jezdce na c3 vyženeš pěšcem.",
        "8": "Pěšec napadá jezdce.",
        "10": "Vyvíjíš. Bílý jezdec musel uhnout a ty máš pohodlnou hru."
      }
    }
  ]
};
