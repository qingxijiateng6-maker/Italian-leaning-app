// Fix spacing issues in Italian text for display
export function fixItalianSpacing(text) {
  if (!text) return text;

  // List of common Italian words that might be split
  const italianWords = [
    'avere', 'essere', 'fare', 'andare', 'venire', 'dire', 'dare', 'vedere', 'sapere', 'potere',
    'volere', 'dovere', 'stare', 'prendere', 'parlare', 'arrivare', 'trovare', 'sentire', 'lasciare',
    'portare', 'mettere', 'tenere', 'passare', 'finire', 'capire', 'credere', 'vivere', 'partire',
    'uscire', 'entrare', 'tornare', 'restare', 'diventare', 'chiamare', 'pensare', 'cercare',
    'che', 'con', 'per', 'come', 'quando', 'dove', 'quale', 'quanto', 'chi', 'cosa',
    'molto', 'poco', 'tutto', 'altro', 'stesso', 'proprio', 'ogni', 'qualche', 'nessuno',
    'anche', 'ancora', 'mai', 'già', 'sempre', 'spesso', 'prima', 'dopo', 'poi', 'ora',
    'oggi', 'ieri', 'domani', 'adesso', 'subito', 'presto', 'tardi', 'bene', 'male',
    'così', 'tanto', 'più', 'meno', 'troppo', 'assai', 'quasi', 'forse', 'magari',
    'sotto', 'sopra', 'dentro', 'fuori', 'davanti', 'dietro', 'vicino', 'lontano',
    'contro', 'verso', 'oltre', 'attraverso', 'lungo', 'presso', 'circa',
    'ombra', 'solito', 'costretto', 'fondamentale', 'possibile', 'impossibile',
    'necessario', 'importante', 'difficile', 'facile', 'grande', 'piccolo',
    'nuovo', 'vecchio', 'giovane', 'buono', 'cattivo', 'bello', 'brutto',
    'prescindere', 'indere', 'stretto', 'scritto', 'detto', 'fatto', 'messo',
    'preso', 'visto', 'stato', 'nato', 'morto', 'vissuto', 'avuto', 'dato',
    'ache', 'dela', 'dela', 'perla', 'sulla'
  ];

  let fixed = text;

  // Create patterns for each word that might be split
  // e.g., "c o stretto" -> "costretto", "presc indere" -> "prescindere"
  italianWords.forEach(word => {
    // Create a pattern that matches the word with spaces between letters
    const letters = word.split('');
    const spacedPattern = letters.join('\\s*');
    const regex = new RegExp(spacedPattern, 'gi');

    // Only replace if it matches exactly
    fixed = fixed.replace(regex, (match) => {
      // Check if it's actually a spaced version (has at least one space)
      if (match.includes(' ')) {
        return word;
      }
      return match; // Keep as is if no spaces
    });
  });

  return fixed;
}

export default fixItalianSpacing;
