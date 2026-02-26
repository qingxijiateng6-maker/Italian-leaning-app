const fs = require('fs');
const path = require('path');

// Read expressions.json
const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'expressions.json'), 'utf-8'));

// Complete dictionary of exact replacements for merged expressions
const exactReplacements = {
  // Main expressions with merged words
  'Avereachefarecon': 'Avere a che fare con',
  'avereachefarecon': 'avere a che fare con',
  'Nonappena': 'Non appena',
  'nonappena': 'non appena',
  'Valelapenadi': 'Vale la pena di',
  'valelapenadi': 'vale la pena di',
  'Valelapena': 'Vale la pena',
  'valelapena': 'vale la pena',
  'lapenadi': 'la pena di',
  'lapena': 'la pena',
  'Apattoche': 'A patto che',
  'apattoche': 'a patto che',
  'pattoche': 'patto che',
  'Finireper': 'Finire per',
  'finireper': 'finire per',
  'Esseresolitoa': 'Essere solito a',
  'esseresolitoa': 'essere solito a',
  'solitoa': 'solito a',
  'Essereingradodi': 'Essere in grado di',
  'essereingradodi': 'essere in grado di',
  'Essereingrado': 'Essere in grado',
  'essereingrado': 'essere in grado',
  'ingradodi': 'in grado di',
  'ingrado': 'in grado',
  'Stareper': 'Stare per',
  'stareper': 'stare per',
  'Èfondamentaleche': 'È fondamentale che',
  'èfondamentaleche': 'è fondamentale che',
  'Èfondamentale': 'È fondamentale',
  'èfondamentale': 'è fondamentale',
  'fondamentaleche': 'fondamentale che',
  'Tenderea': 'Tendere a',
  'tenderea': 'tendere a',
  'Manmanoche': 'Man mano che',
  'manmanoche': 'man mano che',
  'Manmano': 'Man mano',
  'manmano': 'man mano',
  'manoche': 'mano che',
  'Daunlato': 'Da un lato',
  'daunlato': 'da un lato',
  'unlato': 'un lato',
  'Esserecostrettoa': 'Essere costretto a',
  'esserecostrettoa': 'essere costretto a',
  'costrettoa': 'costretto a',
  'Aprescindereda': 'A prescindere da',
  'aprescindereda': 'a prescindere da',
  'prescindereda': 'prescindere da',
  'Esseresulpuntodi': 'Essere sul punto di',
  'esseresulpuntodi': 'essere sul punto di',
  'sulpuntodi': 'sul punto di',
  'sulpunto': 'sul punto',
  'puntodi': 'punto di',
  'Farsìche': 'Fare sì che',
  'farsìche': 'fare sì che',
  'Faresìche': 'Fare sì che',
  'faresìche': 'fare sì che',
  'Farsì': 'Fare sì',
  'farsì': 'fare sì',
  'Faresì': 'Fare sì',
  'faresì': 'fare sì',
  'sìche': 'sì che',
  'Essereconsapevoledi': 'Essere consapevole di',
  'essereconsapevoledi': 'essere consapevole di',
  'Essereconsapevole': 'Essere consapevole',
  'essereconsapevole': 'essere consapevole',
  'consapevoledi': 'consapevole di',
  'Nelcasoincui': 'Nel caso in cui',
  'nelcasoincui': 'nel caso in cui',
  'Nelcaso': 'Nel caso',
  'nelcaso': 'nel caso',
  'casoincui': 'caso in cui',
  'incui': 'in cui',
  'Ciònonostante': 'Ciò nonostante',
  'ciònonostante': 'ciò nonostante',
  'Dalmiopuntodivista': 'Dal mio punto di vista',
  'dalmiopuntodivista': 'dal mio punto di vista',
  'miopuntodivista': 'mio punto di vista',
  'puntodivista': 'punto di vista',
  'divista': 'di vista',
  'Arrivarealpuntodi': 'Arrivare al punto di',
  'arrivarealpuntodi': 'arrivare al punto di',
  'alpuntodi': 'al punto di',
  'alpunto': 'al punto',
  'Nelmomentoincui': 'Nel momento in cui',
  'nelmomentoincui': 'nel momento in cui',
  'momentoincui': 'momento in cui',
  'Nelcasospecifico': 'Nel caso specifico',
  'nelcasospecifico': 'nel caso specifico',
  'casospecifico': 'caso specifico',
  'Nonessereingradodi': 'Non essere in grado di',
  'nonessereingradodi': 'non essere in grado di',
  'NonEssereingradodi': 'Non essere in grado di',
  'Nonpotersiprescindereda': 'Non potersi prescindere da',
  'nonpotersiprescindereda': 'non potersi prescindere da',
  'potersiprescindereda': 'potersi prescindere da',
  'Nonpuòprescindereda': 'Non può prescindere da',
  'nonpuòprescindereda': 'non può prescindere da',
  'puòprescindereda': 'può prescindere da',
  'daciò': 'da ciò',
  'Inultimalettura': 'In ultima lettura',
  'inultimalettura': 'in ultima lettura',
  'ultimalettura': 'ultima lettura',
};

// Function to fix expression using exact replacements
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

  // Apply exact replacements (order matters - longer strings first)
  const sortedKeys = Object.keys(exactReplacements).sort((a, b) => b.length - a.length);
  sortedKeys.forEach(key => {
    if (fixed.includes(key)) {
      fixed = fixed.split(key).join(exactReplacements[key]);
    }
  });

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
console.log('Fixing all 500 expressions with exact replacements...\n');
let fixedCount = 0;
const changes = [];

data.expressions.forEach(expr => {
  const original = expr.expression;
  expr.expression = fixExpression(expr.expression);
  if (original !== expr.expression) {
    fixedCount++;
    changes.push({ id: expr.id, from: original, to: expr.expression });
  }
});

// Write back
fs.writeFileSync(
  path.join(__dirname, 'expressions.json'),
  JSON.stringify(data, null, 2),
  'utf-8'
);

console.log(`✅ Fixed ${fixedCount} expressions\n`);
console.log('First 20 changes:');
changes.slice(0, 20).forEach(change => {
  console.log(`#${change.id}: "${change.from}" → "${change.to}"`);
});

console.log('\nSample verification:');
console.log('1:', data.expressions[0].expression);
console.log('2:', data.expressions[1].expression);
console.log('3:', data.expressions[2].expression);
console.log('14:', data.expressions[13].expression);
console.log('17:', data.expressions[16].expression);
