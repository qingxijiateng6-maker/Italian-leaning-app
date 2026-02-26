// Question generator utility

// Generate quiz questions for a session or favorites
export const generateQuestions = (expressions, expressionIds = null) => {
  // If specific IDs provided (e.g., for favorites), use those
  const targetExpressions = expressionIds
    ? expressions.filter(expr => expressionIds.includes(expr.id))
    : expressions;

  return targetExpressions.map(expression => {
    // Get wrong answers from other expressions
    // Filter out expressions with empty grammarNote and the current expression
    const wrongAnswers = expressions
      .filter(expr =>
        expr.id !== expression.id &&
        expr.grammarNote !== expression.grammarNote &&
        expr.grammarNote && // Exclude empty grammar notes
        expr.grammarNote.trim() !== '' // Exclude whitespace-only grammar notes
      )
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map(expr => expr.grammarNote);

    // Combine correct and wrong answers
    const choices = [expression.grammarNote, ...wrongAnswers];

    // Shuffle choices
    const shuffledChoices = choices.sort(() => Math.random() - 0.5);

    return {
      id: expression.id,
      expression: expression.expression,
      grammarNote: expression.grammarNote,
      example: expression.example,
      translation: expression.translation,
      choices: shuffledChoices,
      correctAnswer: expression.grammarNote,
    };
  });
};

// Generate questions for a specific session (20 expressions)
export const generateSessionQuestions = (expressions, sessionNumber) => {
  const sessionExpressions = expressions.filter(expr => expr.session === sessionNumber);
  return generateQuestions(expressions, sessionExpressions.map(e => e.id));
};

// Generate questions from favorites
export const generateFavoriteQuestions = (expressions, favoriteIds) => {
  if (favoriteIds.length < 4) {
    return null; // Not enough favorites
  }
  return generateQuestions(expressions, favoriteIds);
};

// Calculate score percentage
export const calculateScore = (correct, total) => {
  return Math.round((correct / total) * 100);
};

// Get score message based on percentage
export const getScoreMessage = (percentage) => {
  if (percentage >= 90) {
    return 'Excellent! 素晴らしい！';
  } else if (percentage >= 70) {
    return 'Good job! よくできました！';
  } else {
    return 'Keep practicing! 頑張りましょう！';
  }
};

// Get next incomplete session
export const getNextSession = (progress, totalSessions = 25) => {
  for (let i = 1; i <= totalSessions; i++) {
    if (!progress[i] || !progress[i].completed) {
      return i;
    }
  }
  return 1; // Return to first session if all completed
};
