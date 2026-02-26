const fs = require('fs');
const path = require('path');

// Read the text file
const content = fs.readFileSync(path.join(__dirname, 'italian_expressions_500.txt'), 'utf-8');

// Function to fix spacing issues from PDF extraction (for expressions only)
function fixSpacing(text) {
  let fixed = text;

  // Protect Japanese text in parentheses
  const protectedSections = [];
  let protectedIndex = 0;

  // Protect Japanese parentheses content
  fixed = fixed.replace(/（[^）]+）/g, (match) => {
    const placeholder = `__PROTECTED_${protectedIndex}__`;
    protectedSections.push(match);
    protectedIndex++;
    return placeholder;
  });

  // FIRST: Fix spacing issues BEFORE protecting words
  // Pattern 1: letter + space + letter + space + letters (e.g., "c o stretto" -> "costretto")
  for (let i = 0; i < 5; i++) {
    fixed = fixed.replace(/([a-zàèéìòù])\s+([a-zàèéìòù])\s+([a-zàèéìòù]+)/gi, '$1$2$3');
  }

  // Pattern 2: letter + space + letters (e.g., "c he" -> "che", "c o n" -> "con")
  for (let i = 0; i < 5; i++) {
    fixed = fixed.replace(/([a-zàèéìòù])\s+([a-zàèéìòù]{1,3})\b/gi, '$1$2');
  }

  // Pattern 3: letters + space + letters (e.g., "presc indere" -> "prescindere")
  for (let i = 0; i < 5; i++) {
    fixed = fixed.replace(/([a-zàèéìòù]{2,})\s+([a-zàèéìòù]{2,})/gi, '$1$2');
  }

  // NOW: Protect uppercase words AFTER fixing spacing
  fixed = fixed.replace(/\b([A-Z][a-z]*)\b/g, (match) => {
    const placeholder = `__PROTECTED_${protectedIndex}__`;
    protectedSections.push(match);
    protectedIndex++;
    return placeholder;
  });

  // Restore protected sections
  protectedSections.forEach((section, index) => {
    fixed = fixed.replace(`__PROTECTED_${index}__`, section);
  });

  // Add back necessary spaces around + and … symbols
  fixed = fixed.replace(/([a-zàèéìòù])(\+)/gi, '$1 $2');
  fixed = fixed.replace(/([a-zàèéìòù])(…)/gi, '$1 $2');

  // Clean up multiple spaces
  fixed = fixed.replace(/\s+/g, ' ').trim();

  return fixed;
}

// Split into individual expressions
const lines = content.split('\n');
const expressions = [];
let currentExpression = null;
let currentSection = '';

for (let i = 0; i < lines.length; i++) {
  const line = lines[i].trim();

  // Check if it's a number (start of new expression)
  if (/^\d+\.$/.test(line)) {
    if (currentExpression) {
      expressions.push(currentExpression);
    }

    const id = parseInt(line.replace('.', ''));
    currentExpression = {
      id: id,
      expression: '',
      grammarNote: '',
      example: '',
      translation: '',
      session: Math.ceil(id / 20)
    };
    currentSection = 'expression';
    continue;
  }

  if (!currentExpression) continue;

  // Check for markers
  if (line.startsWith('例文：')) {
    currentSection = 'example';
    continue;
  }

  if (line.startsWith('例文訳：')) {
    currentSection = 'translation';
    continue;
  }

  // Skip empty lines
  if (line === '') continue;

  // Add content to appropriate section
  if (currentSection === 'expression') {
    if (currentExpression.expression === '') {
      currentExpression.expression = fixSpacing(line);
    } else {
      // This is the grammar note - DON'T fix spacing here (it's Japanese)
      currentExpression.grammarNote = line.trim();
      currentSection = 'waiting';
    }
  } else if (currentSection === 'example') {
    // Check if this line looks like a grammar note (starts with grammar patterns)
    if (currentExpression.example === '' && /^(不定詞|接続法|直接法|名詞|動詞|形容詞|副詞|前置詞)/.test(line)) {
      // This is actually a late grammar note - DON'T fix spacing (it's Japanese)
      currentExpression.grammarNote = line.trim();
    } else {
      // Example sentences are usually correct - just trim, don't fix spacing
      currentExpression.example += (currentExpression.example ? ' ' : '') + line.trim();
    }
  } else if (currentSection === 'translation') {
    // Translations are Japanese - don't fix spacing
    currentExpression.translation += (currentExpression.translation ? ' ' : '') + line.trim();
  }
}

// Add last expression
if (currentExpression) {
  expressions.push(currentExpression);
}

// Clean up expressions
expressions.forEach(expr => {
  expr.expression = expr.expression.trim();
  expr.grammarNote = expr.grammarNote.trim();
  expr.example = expr.example.trim();
  expr.translation = expr.translation.trim();

  // If grammarNote is empty but expression contains Japanese text in parentheses,
  // extract it as grammarNote
  if (!expr.grammarNote || expr.grammarNote === '') {
    const match = expr.expression.match(/（([^）]+)）/);
    if (match) {
      expr.grammarNote = match[1]; // Extract text inside parentheses
      // Optionally, you can keep the expression as is or remove the Japanese part
      // For now, we'll keep it as is
    }
  }
});

console.log(`Parsed ${expressions.length} expressions`);
console.log('Sample:', expressions[0]);
console.log('Last:', expressions[expressions.length - 1]);

// Write to JSON file
const output = {
  expressions: expressions
};

fs.writeFileSync(
  path.join(__dirname, 'expressions.json'),
  JSON.stringify(output, null, 2),
  'utf-8'
);

console.log('✅ Successfully created expressions.json');
