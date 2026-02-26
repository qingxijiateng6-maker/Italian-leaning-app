const fs = require('fs');
const path = require('path');

// Read expressions.json
const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'expressions.json'), 'utf-8'));

console.log('Fixing expression spacing based on examples...\n');

let fixedCount = 0;
const fixes = [];

data.expressions.forEach(expr => {
  const expression = expr.expression;
  const example = expr.example;

  if (!expression || !example) return;

  // Remove the trailing + or … and any spaces before it from the expression
  const exprBase = expression.replace(/\s*[+…]\s*$/, '').trim();

  // If the expression has no spaces or very few spaces (likely merged), try to find it in the example
  const wordCount = exprBase.split(/\s+/).length;

  if (wordCount <= 2 && exprBase.length > 10) {
    // Likely a merged expression, try to find the correct spacing in the example

    // Create a regex pattern that matches the expression with flexible spacing
    // We'll look for each character with optional spaces between them
    const chars = exprBase.split('');
    const flexPattern = chars.map(c => {
      if (/[a-zàèéìòù]/i.test(c)) {
        return c;
      }
      return '\\' + c;
    }).join('\\s*');

    // Try to find a phrase in the example that matches
    const exampleLower = example.toLowerCase();
    const exprLower = exprBase.toLowerCase();

    // Simple approach: try to find the expression words in the example
    // Extract the first few words that match the beginning of the expression
    const words = example.split(/\s+/);

    // Try to match the start of the expression
    let bestMatch = '';
    let matchLength = 0;

    for (let i = 0; i < words.length; i++) {
      for (let len = 2; len <= 6 && i + len <= words.length; len++) {
        const candidate = words.slice(i, i + len).join(' ');
        const candidateNoSpace = candidate.replace(/\s+/g, '').toLowerCase();
        const exprNoSpace = exprLower.replace(/\s+/g, '');

        // Check if this candidate matches the expression when spaces are removed
        // Must be an EXACT match (not just starts with)
        if (candidateNoSpace === exprNoSpace) {
          if (candidate.length > bestMatch.length) {
            bestMatch = candidate;
            matchLength = len;
          }
        }
      }
    }

    if (bestMatch) {
      // Restore the trailing symbol from the original expression
      let newExpression = bestMatch;

      // Capitalize first letter to match expression style
      newExpression = newExpression.charAt(0).toUpperCase() + newExpression.slice(1);

      // Add back the + or … symbol
      if (expression.includes('+')) {
        newExpression += ' +';
      } else if (expression.includes('…')) {
        newExpression += ' …';
      }

      // Only update if we actually found a better version
      if (newExpression !== expression && bestMatch.split(/\s+/).length > wordCount) {
        fixes.push({
          id: expr.id,
          old: expression,
          new: newExpression,
          example: example
        });
        expr.expression = newExpression;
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
  console.log('Sample fixes:');
  fixes.slice(0, 10).forEach(fix => {
    console.log(`\nID ${fix.id}:`);
    console.log(`  Old: ${fix.old}`);
    console.log(`  New: ${fix.new}`);
    console.log(`  Example: ${fix.example}`);
  });
}

if (fixes.length > 10) {
  console.log(`\n... and ${fixes.length - 10} more fixes`);
}
