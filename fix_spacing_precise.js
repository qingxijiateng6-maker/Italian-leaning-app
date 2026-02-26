const fs = require('fs');
const path = require('path');

// Read expressions.json
const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'expressions.json'), 'utf-8'));

console.log('Fixing expression spacing based on examples (precise method)...\n');

let fixedCount = 0;
const fixes = [];

data.expressions.forEach(expr => {
  const expression = expr.expression;
  const example = expr.example;

  if (!expression || !example) return;

  // Get the base expression without trailing symbols
  let exprBase = expression;
  let trailingSuffix = '';

  // Check for trailing symbols
  if (expression.match(/\s*\+\s*$/)) {
    trailingSuffix = ' +';
    exprBase = expression.replace(/\s*\+\s*$/, '').trim();
  } else if (expression.match(/\s*…\s*$/)) {
    trailingSuffix = ' …';
    exprBase = expression.replace(/\s*…\s*$/, '').trim();
  } else if (expression.match(/（[^）]+）\s*$/)) {
    // Has Japanese in parentheses at the end
    const match = expression.match(/(.*?)（[^）]+）\s*$/);
    if (match) {
      trailingSuffix = expression.substring(match[1].length);
      exprBase = match[1].trim();
    }
  }

  // Remove Japanese grammar notes that might be in the expression
  exprBase = exprBase.replace(/（[^）]+）/g, '').trim();

  // Count spaces in the base expression
  const spaceCount = (exprBase.match(/\s+/g) || []).length;

  // Calculate how densely packed the expression is (characters per word)
  const avgCharsPerWord = exprBase.length / (spaceCount + 1);

  // If the expression has very few or no spaces, but is long, it's likely merged
  // OR if it has unusually long "words" (avg >= 7 chars per word suggests merged words)
  if ((spaceCount < 2 && exprBase.length > 7) || (avgCharsPerWord >= 7 && exprBase.length > 7)) {
    // Create a version without spaces for matching
    const exprNoSpace = exprBase.replace(/\s+/g, '').toLowerCase();

    // Try to find this sequence in the example
    const exampleWords = example.split(/\s+/);

    let bestMatch = null;
    let bestMatchWordCount = 0;

    // Special case: if expression starts with "Essere" try matching with "è" (conjugated form)
    let alternativeExprNoSpace = null;
    if (exprBase.toLowerCase().startsWith('essere')) {
      alternativeExprNoSpace = 'è' + exprNoSpace.substring(6); // Replace "essere" with "è"
    }

    // Try different window sizes
    for (let windowSize = 2; windowSize <= 8; windowSize++) {
      for (let i = 0; i <= exampleWords.length - windowSize; i++) {
        const candidate = exampleWords.slice(i, i + windowSize).join(' ');
        const candidateNoSpace = candidate.replace(/\s+/g, '').toLowerCase();

        // Check for exact match when spaces are removed
        if (candidateNoSpace === exprNoSpace ||
           (alternativeExprNoSpace && candidateNoSpace === alternativeExprNoSpace)) {
          // Prefer matches with more words (better spacing)
          if (windowSize > bestMatchWordCount) {
            // If we matched the alternative (conjugated) form, reconstruct with infinitive
            if (alternativeExprNoSpace && candidateNoSpace === alternativeExprNoSpace) {
              const candidateWords = candidate.split(/\s+/);
              candidateWords[0] = 'Essere'; // Replace è/È with Essere
              bestMatch = candidateWords.join(' ');
            } else {
              bestMatch = candidate;
            }
            bestMatchWordCount = windowSize;
          }
        }
      }
    }

    if (bestMatch && bestMatchWordCount > spaceCount + 1) {
      // Capitalize the first letter to match expression style
      let corrected = bestMatch.charAt(0).toUpperCase() + bestMatch.slice(1);

      // Add back the trailing suffix
      corrected += trailingSuffix;

      if (corrected !== expression) {
        fixes.push({
          id: expr.id,
          old: expression,
          new: corrected,
          fromExample: example.substring(0, 80) + '...'
        });

        expr.expression = corrected;
        fixedCount++;
      }
    }
  }
});

// Write back
fs.writeFileSync(
  path.join(__dirname, 'expressions.json'),
  JSON.stringify(data, null, 2),
  'utf-8'
);

console.log(`✅ Fixed ${fixedCount} expressions\n`);

if (fixes.length > 0) {
  console.log('All fixes:\n');
  fixes.forEach(fix => {
    console.log(`ID ${fix.id}:`);
    console.log(`  Old: "${fix.old}"`);
    console.log(`  New: "${fix.new}"`);
    console.log(`  Source: ${fix.fromExample}`);
    console.log('');
  });
}
