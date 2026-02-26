const fs = require('fs');
const path = require('path');

// Read expressions.json
const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'expressions.json'), 'utf-8'));

// Function to fix spacing in Italian text
function fixSpacing(text) {
  if (!text) return text;

  let fixed = text;

  // Common Italian words that are often split - fix them
  const replacements = {
    // Most common patterns from Session 1
    'Avereachefarecon': 'Avere a che fare con',
    'Esserecostrettoa': 'Essere costretto a',
    'Esserecostretto': 'Essere costretto',
    'Aprescindereda': 'A prescindere da',
    'Aprescindere': 'A prescindere',
    'Nonpuòprescindereda': 'Non può prescindere da',
    'Nonpotersiprescindereda': 'Non potersi prescindere da',
    'Nonpuòprescindere': 'Non può prescindere',
    'Nonpotersiprescindere': 'Non potersi prescindere',
    'prescindereda': 'prescindere da',
    'prescinderedaciò': 'prescindere da ciò',
    'Essere c o stretto a': 'Essere costretto a',
    'A presc indere da': 'A prescindere da',
    'presc indere': 'prescindere',
    'c o stretto': 'costretto',
    'c ostretto': 'costretto',
    'costrettoa': 'costretto a',
    ' c he': ' che',
    ' c o n': ' con',
    ' c on': ' con',
    ' c ui': ' cui',
    ' c aso': ' caso',
    ' c ome': ' come',
    ' c osa': ' cosa',
    'o mbra': 'ombra',
    'so lito': 'solito',
    'f ondamentale': 'fondamentale',
    'mo lto': 'molto',
    'po co': 'poco',
    'so no': 'sono',
    'do po': 'dopo',
    'vo lere': 'volere',
    'po ssibile': 'possibile',
    'po tere': 'potere',
    'do vere': 'dovere',
    'fo rse': 'forse',
    'lo ro': 'loro',
    'no i': 'noi',
    'vo i': 'voi',
    'so tto': 'sotto',
    'so pra': 'sopra',
    'co sì': 'così',
    'co sa': 'cosa',
    ' c iò': ' ciò',
    'po tersi': 'potersi',
    'Inultimalettura': 'In ultima lettura',
  };

  // Apply replacements
  Object.keys(replacements).forEach(key => {
    const regex = new RegExp(key, 'g');
    fixed = fixed.replace(regex, replacements[key]);
  });

  // Fix capitalized words without spaces (e.g., "Diconseguenza" -> "Di conseguenza")
  fixed = fixed.replace(/([A-Z])([a-z]+)([a-z]{4,})/g, (match) => {
    // Check if this is a merged word (no spaces in what should be two words)
    const commonMergedPatterns = [
      { pattern: 'Diconseguenza', fixed: 'Di conseguenza' },
      { pattern: 'Aquantopare', fixed: 'A quanto pare' },
      { pattern: 'Daunlato', fixed: 'Da un lato' },
      { pattern: 'Inultimalettura', fixed: 'In ultima lettura' },
      { pattern: 'Inlineadimassima', fixed: 'In linea di massima' },
      { pattern: 'Alpuntoche', fixed: 'Al punto che' },
      { pattern: 'Nelcasoincu', fixed: 'Nel caso in cui' },
    ];

    for (const item of commonMergedPatterns) {
      if (match === item.pattern) {
        return item.fixed;
      }
    }
    return match;
  });

  // General patterns: single letter + space + rest of word
  // But be very careful not to break "a che", "a con", etc.
  fixed = fixed.replace(/\b([bcdfghlmnprstvz]) ([a-zàèéìòù]{2,})/gi, (match, p1, p2) => {
    // Don't join if p2 is a complete common word
    const commonWords = ['che', 'con', 'per', 'fare', 'alla', 'dello', 'della', 'degli', 'delle', 'quanto', 'quando'];
    if (commonWords.includes(p2.toLowerCase())) {
      return match; // Keep the space
    }
    return p1 + p2; // Join them
  });

  // Fix merged lowercase words (e.g., "quantopare" -> "quanto pare")
  const mergedWords = [
    ['quantopare', 'quanto pare'],
    ['diconseguenza', 'di conseguenza'],
    ['daunlato', 'da un lato'],
    ['inlineadimassima', 'in linea di massima'],
    ['alpuntoche', 'al punto che'],
    ['nelcasoincu', 'nel caso in cui'],
    ['ultimalettura', 'ultima lettura'],
    ['daciò', 'da ciò'],
    ['dacui', 'da cui'],
    ['daun', 'da un'],
    ['dauna', 'da una'],
  ];

  mergedWords.forEach(([wrong, right]) => {
    const regex = new RegExp(wrong, 'gi');
    fixed = fixed.replace(regex, right);
  });

  // Final cleanup: add space before + if missing
  fixed = fixed.replace(/([a-zàèéìòù])\+/gi, '$1 +');
  // Add space before … if missing
  fixed = fixed.replace(/([a-zàèéìòù])…/gi, '$1 …');

  return fixed;
}

// Fix all expressions
data.expressions.forEach(expr => {
  expr.expression = fixSpacing(expr.expression);
  // Don't fix grammarNote (it's Japanese)
  // Don't fix example or translation (they're already correct)
});

// Write back
fs.writeFileSync(
  path.join(__dirname, 'expressions.json'),
  JSON.stringify(data, null, 2),
  'utf-8'
);

console.log('✅ Fixed spacing in expressions.json');
console.log('Sample:', data.expressions[0]);
console.log('Check:', data.expressions.find(e => e.id === 45)); // costretto
console.log('Check:', data.expressions.find(e => e.id === 47)); // prescindere
