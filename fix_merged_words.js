const fs = require('fs');
const path = require('path');

// Read expressions.json
const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'expressions.json'), 'utf-8'));

// Comprehensive dictionary of merged patterns to fix
const mergedPatterns = [
  // Common multi-word expressions
  { from: /Avereachefarecon/gi, to: 'Avere a che fare con' },
  { from: /achefare/gi, to: 'a che fare' },
  { from: /Nonappena/gi, to: 'Non appena' },
  { from: /Valelapena/gi, to: 'Vale la pena' },
  { from: /lapenadi/gi, to: 'la pena di' },
  { from: /Apattoche/gi, to: 'A patto che' },
  { from: /pattoche/gi, to: 'patto che' },
  { from: /Finireper/gi, to: 'Finire per' },
  { from: /Esseresolitoa/gi, to: 'Essere solito a' },
  { from: /solitoa/gi, to: 'solito a' },
  { from: /Essereingrado/gi, to: 'Essere in grado' },
  { from: /ingradodi/gi, to: 'in grado di' },
  { from: /Stareper/gi, to: 'Stare per' },
  { from: /Èfondamentale/gi, to: 'È fondamentale' },
  { from: /fondamentaleche/gi, to: 'fondamentale che' },
  { from: /Tenderea/gi, to: 'Tendere a' },
  { from: /Manmano/gi, to: 'Man mano' },
  { from: /manoche/gi, to: 'mano che' },
  { from: /Dalunlato/gi, to: 'Da un lato' },
  { from: /unlato/gi, to: 'un lato' },
  { from: /dall'altro/gi, to: "dall'altro" },
  { from: /Esserecostrettoa/gi, to: 'Essere costretto a' },
  { from: /costrettoa/gi, to: 'costretto a' },
  { from: /Aprescindereda/gi, to: 'A prescindere da' },
  { from: /prescindereda/gi, to: 'prescindere da' },
  { from: /Stareper/gi, to: 'Stare per' },
  { from: /sulpunto/gi, to: 'sul punto' },
  { from: /puntodi/gi, to: 'punto di' },
  { from: /Farsì/gi, to: 'Fare sì' },
  { from: /Faresì/gi, to: 'Fare sì' },
  { from: /sìche/gi, to: 'sì che' },
  { from: /Essereconsapevole/gi, to: 'Essere consapevole' },
  { from: /consapevoledi/gi, to: 'consapevole di' },
  { from: /nelcaso/gi, to: 'nel caso' },
  { from: /casoincui/gi, to: 'caso in cui' },
  { from: /incui/gi, to: 'in cui' },
  { from: /Ciònonostante/gi, to: 'Ciò nonostante' },
  { from: /nonostante/gi, to: 'nonostante' },

  // Spaced patterns to fix (e.g., "c o stretto")
  { from: /c\s+o\s+stretto/gi, to: 'costretto' },
  { from: /c\s+o\s+n\b/gi, to: 'con' },
  { from: /c\s+he\b/gi, to: 'che' },
  { from: /presc\s+indere/gi, to: 'prescindere' },
  { from: /f\s+ondamentale/gi, to: 'fondamentale' },
  { from: /ap\s+pen\s+a/gi, to: 'appena' },
  { from: /l\s+apen\s+a/gi, to: 'la pena' },
  { from: /p\s+atto/gi, to: 'patto' },
  { from: /f\s+are/gi, to: 'fare' },

  // Generic pattern: single letter + space + letters
  { from: /\b([a-z])\s+([a-z]{1,3})\b/gi, to: '$1$2' },
];

// Function to fix expression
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

  // Apply all pattern fixes
  mergedPatterns.forEach(pattern => {
    fixed = fixed.replace(pattern.from, pattern.to);
  });

  // Fix space before + and …
  fixed = fixed.replace(/([a-zàèéìòù])\s*\+/gi, '$1 +');
  fixed = fixed.replace(/([a-zàèéìòù])\s*…/gi, '$1 …');

  // Clean up multiple spaces
  fixed = fixed.replace(/\s+/g, ' ').trim();

  // Restore protected
  protected.forEach((p, i) => {
    fixed = fixed.replace(`__P${i}__`, p);
  });

  return fixed;
}

// Fix all expressions
console.log('Fixing merged words in all 500 expressions...');
let fixedCount = 0;

data.expressions.forEach(expr => {
  const original = expr.expression;
  expr.expression = fixExpression(expr.expression);
  if (original !== expr.expression) {
    fixedCount++;
    console.log(`Fixed #${expr.id}: "${original}" → "${expr.expression}"`);
  }
});

// Write back
fs.writeFileSync(
  path.join(__dirname, 'expressions.json'),
  JSON.stringify(data, null, 2),
  'utf-8'
);

console.log(`\n✅ Fixed ${fixedCount} expressions`);
console.log('\nSample verification:');
console.log('1:', data.expressions[0].expression);
console.log('2:', data.expressions[1].expression);
console.log('3:', data.expressions[2].expression);
console.log('14:', data.expressions[13].expression);
console.log('17:', data.expressions[16].expression);
