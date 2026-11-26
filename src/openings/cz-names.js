/** Překlady názvů zahájení (lichess, anglicky) do češtiny. Nepřeložené zůstávají anglicky. */
export const CZ_NAMES = {
  'Scotch Game': 'Skotská hra',
  'Italian Game': 'Italská hra',
  'Ruy Lopez': 'Španělská hra',
  "King's Gambit Accepted": 'Přijatý královský gambit',
  "King's Gambit Declined": 'Odmítnutý královský gambit',
  "King's Gambit": 'Královský gambit',
  'Center Game': 'Středová hra',
  'Sicilian Defense': 'Sicilská obrana',
  'French Defense': 'Francouzská obrana',
  'Caro-Kann Defense': 'Caro-Kann',
  'Scandinavian Defense': 'Skandinávská obrana',
  "Queen's Gambit Declined": 'Odmítnutý dámský gambit',
  "Queen's Gambit Accepted": 'Přijatý dámský gambit',
  "Queen's Gambit": 'Dámský gambit',
  'London System': 'Londýnský systém',
  "King's Pawn Game": 'Zahájení královým pěšcem',
  "Queen's Pawn Game": 'Zahájení dámským pěšcem',
  'Giuoco Piano': 'Giuoco piano (klidná italská hra)',
  'Two Knights Defense': 'Obrana dvou jezdců',
  'Four Knights Game': 'Hra čtyř jezdců',
  'Three Knights Opening': 'Hra tří jezdců',
  "Philidor Defense": 'Philidorova obrana',
  'Petrov\'s Defense': 'Ruská hra (Petrovova obrana)',
  'Vienna Game': 'Vídeňská hra',
  'Bishop\'s Opening': 'Střelcová hra',
  'English Opening': 'Anglická hra',
  'Slav Defense': 'Slovanská obrana',
  "King's Indian Defense": 'Královská indická obrana',
  "Queen's Indian Defense": 'Dámská indická obrana',
  'Nimzo-Indian Defense': 'Nimcovičova indická obrana',
  'Dutch Defense': 'Holandská obrana',
  'Pirc Defense': 'Pircova obrana',
  'Modern Defense': 'Moderní obrana',
  'Alekhine Defense': 'Aljechinova obrana',
  'Alapin Variation': 'Alapinova varianta',
  'Advance Variation': 'postupová varianta',
  'Exchange Variation': 'výměnná varianta',
  'Main Line': 'hlavní varianta',
  "King's Knight Opening": 'Zahájení královským jezdcem',
  'Normal Variation': 'normální varianta',
  'Declined': 'odmítnutý',
  'Accepted': 'přijatý',
  'Morphy Defense': 'Morphyho obrana',
  'Classical Variation': 'klasická varianta',
};

// delší fráze první, aby „Queen's Gambit Declined" vyhrálo nad „Queen's Gambit"
const ENTRIES = Object.entries(CZ_NAMES).sort((a, b) => b[0].length - a[0].length);

export function translateOpening(name) {
  let out = name;
  for (const [en, cz] of ENTRIES) {
    out = out.split(en).join(cz);
  }
  return out;
}
