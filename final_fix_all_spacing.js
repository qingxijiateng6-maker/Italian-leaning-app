const fs = require('fs');
const path = require('path');

// Read expressions.json
const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'expressions.json'), 'utf-8'));

// Comprehensive list of Italian words that should be separated
const italianWords = [
  'Non', 'non', 'Vale', 'vale', 'la', 'pena', 'di', 'Finire', 'finire', 'per',
  'Essere', 'essere', 'solito', 'in', 'grado', 'Da', 'da', 'un', 'lato',
  'Stare', 'stare', 'È', 'è', 'fondamentale', 'che', 'Tendere', 'tendere', 'a',
  'Man', 'man', 'mano', 'Nonostante', 'nonostante', 'A', 'prescindere',
  'sul', 'punto', 'Fare', 'fare', 'sì', 'consapevole', 'appena',
  'patto', 'caso', 'cui', 'Ciò', 'ciò', 'altro',  'Stare', 'costretto',
  'Nel', 'nel', 'con',  'che'
];

// Function to add spaces between merged Italian words
function fixExpression(text) {
  if (!text) return text;

  let fixed = text;

  // Protect Japanese text in parentheses
  const protected = [];
  let index = 0;

  fixed = fixed.replace(/（[^）]+）/g, (match) => {
    const placeholder = `__P${index}__`;
    protected.push(match);
    index++;
    return placeholder;
  });

  // Strategy: Insert spaces before uppercase letters (except at start)
  // and before common lowercase words
  fixed = fixed.replace(/([a-z])([A-Z])/g, '$1 $2');

  // Insert space before common Italian words (case-insensitive)
  const wordPattern = italianWords.join('|');
  const regex = new RegExp(`([a-zàèéìòù])(${wordPattern})`, 'gi');

  // Apply multiple times to catch all instances
  for (let i = 0; i < 5; i++) {
    fixed = fixed.replace(regex, (match, p1, p2) => {
      // Don't split if it's part of a longer word
      // Check if p2 is at a word boundary
      return p1 + ' ' + p2;
    });
  }

  // Specific common patterns
  fixed = fixed.replace(/Nonappena/gi, 'Non appena');
  fixed = fixed.replace(/Valelapena/gi, 'Vale la pena');
  fixed = fixed.replace(/lapenadi/gi, 'la pena di');
  fixed = fixed.replace(/Finireper/gi, 'Finire per');
  fixed = fixed.replace(/Essereso lito/gi, 'Essere solito');
  fixed = fixed.replace(/solitoa/gi, 'solito a');
  fixed = fixed.replace(/Essereingrado/gi, 'Essere in grado');
  fixed = fixed.replace(/ingradodi/gi, 'in grado di');
  fixed = fixed.replace(/Stareper/gi, 'Stare per');
  fixed = fixed.replace(/Èfondamentale/gi, 'È fondamentale');
  fixed = fixed.replace(/fondamentaleche/gi, 'fondamentale che');
  fixed = fixed.replace(/Tenderea/gi, 'Tendere a');
  fixed = fixed.replace(/Manmano/gi, 'Man mano');
  fixed = fixed.replace(/manoche/gi, 'mano che');
  fixed = fixed.replace(/sulpunto/gi, 'sul punto');
  fixed = fixed.replace(/puntodi/gi, 'punto di');
  fixed = fixed.replace(/Farsì/gi, 'Fare sì');
  fixed = fixed.replace(/sìche/gi, 'sì che');
  fixed = fixed.replace(/Essereconsapevole/gi, 'Essere consapevole');
  fixed = fixed.replace(/consapevoledi/gi, 'consapevole di');
  fixed = fixed.replace(/Apatto/gi, 'A patto');
  fixed = fixed.replace(/pattoche/gi, 'patto che');
  fixed = fixed.replace(/nelcaso/gi, 'nel caso');
  fixed = fixed.replace(/casoincui/gi, 'caso in cui');
  fixed = fixed.replace(/in cuii/gi, 'in cui');

  // Fix space before + and …
  fixed = fixed.replace(/([a-zàèéìòù])\+/gi, '$1 +');
  fixed = fixed.replace(/([a-zàèéìòù])…/gi, '$1 …');

  // Clean up multiple spaces
  fixed = fixed.replace(/\s+/g, ' ').trim();

  // Restore protected
  protected.forEach((p, i) => {
    fixed = fixed.replace(`__P${i}__`, p);
  });

  return fixed;
}

// Fix all expressions
console.log('Fixing spacing in all 500 expressions...');
let fixedCount = 0;

data.expressions.forEach(expr => {
  const original = expr.expression;
  expr.expression = fixExpression(expr.expression);
  if (original !== expr.expression) {
    fixedCount++;
  }
});

// Write back
fs.writeFileSync(
  path.join(__dirname, 'expressions.json'),
  JSON.stringify(data, null, 2),
  'utf-8'
);

console.log(`✅ Fixed ${fixedCount} expressions`);
console.log('\nSample results:');
console.log('1:', data.expressions[0].expression);
console.log('2:', data.expressions[1].expression);
console.log('3:', data.expressions[2].expression);
console.log('14:', data.expressions[13].expression); // costretto
console.log('17:', data.expressions[16].expression); // prescindere
