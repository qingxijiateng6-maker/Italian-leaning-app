import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useProgressContext } from '../../contexts/ProgressContext';
import { useFavoriteContext } from '../../contexts/FavoriteContext';
import { useSpeech } from '../../hooks/useSpeech';
import { generateSessionQuestions, generateFavoriteQuestions, calculateScore } from '../../utils/questionGenerator';
import expressionsData from '../../data/expressions.json';
import QuestionCard from './QuestionCard';
import LoadingSpinner from '../Common/LoadingSpinner';

const SessionScreen = () => {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const { updateSessionProgress } = useProgressContext();
  const { favorites, toggleFavorite, isFavorite } = useFavoriteContext();
  const { speak, isSpeaking, isSupported } = useSpeech();

  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);

  const isFavoritesMode = sessionId === 'favorites';

  useEffect(() => {
    // Generate questions for the session
    let generatedQuestions;

    if (isFavoritesMode) {
      generatedQuestions = generateFavoriteQuestions(expressionsData.expressions, favorites);
      if (!generatedQuestions) {
        alert('You need at least 4 favorites to start a quiz!');
        navigate('/');
        return;
      }
    } else {
      const sessionNumber = parseInt(sessionId);
      if (isNaN(sessionNumber) || sessionNumber < 1 || sessionNumber > 25) {
        navigate('/');
        return;
      }
      generatedQuestions = generateSessionQuestions(expressionsData.expressions, sessionNumber);
    }

    setQuestions(generatedQuestions);
    setLoading(false);
  }, [sessionId, favorites, isFavoritesMode, navigate]);

  const handleSelectAnswer = (answer) => {
    if (selectedAnswer) return; // Already answered

    // Prevent selecting empty choices
    if (!answer || answer.trim() === '') {
      alert('この選択肢は無効です。他の選択肢を選んでください。');
      return;
    }

    setSelectedAnswer(answer);
    const isCorrect = answer === questions[currentQuestionIndex].correctAnswer;

    setAnswers([
      ...answers,
      {
        questionId: questions[currentQuestionIndex].id,
        selectedAnswer: answer,
        correctAnswer: questions[currentQuestionIndex].correctAnswer,
        isCorrect,
      },
    ]);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
    } else {
      // Session complete - calculate score and navigate to results
      const correctCount = answers.filter(a => a.isCorrect).length + (selectedAnswer === questions[currentQuestionIndex].correctAnswer ? 1 : 0);
      const score = calculateScore(correctCount, questions.length);

      if (!isFavoritesMode) {
        updateSessionProgress(parseInt(sessionId), {
          completed: true,
          score,
        });
      }

      navigate('/results', {
        state: {
          score,
          total: questions.length,
          correct: correctCount,
          answers: [
            ...answers,
            {
              questionId: questions[currentQuestionIndex].id,
              selectedAnswer,
              correctAnswer: questions[currentQuestionIndex].correctAnswer,
              isCorrect: selectedAnswer === questions[currentQuestionIndex].correctAnswer,
            },
          ],
          questions,
          sessionId: isFavoritesMode ? 'favorites' : parseInt(sessionId),
        },
      });
    }
  };

  const handlePlayAudio = (text) => {
    speak(text);
  };

  const handleToggleFavorite = () => {
    toggleFavorite(questions[currentQuestionIndex].id);
  };

  if (loading) {
    return <LoadingSpinner message="Loading questions..." />;
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-background-primary flex items-center justify-center">
        <div className="text-center">
          <p className="text-white text-xl mb-4">No questions available</p>
          <button
            onClick={() => navigate('/')}
            className="bg-primary hover:bg-primary-dark text-white px-6 py-2 rounded-lg"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="min-h-screen bg-background-primary">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-white mb-2">
            {isFavoritesMode ? 'Favorites Quiz' : `Session ${sessionId}`}
          </h1>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
              className="bg-primary h-2 rounded-full"
            />
          </div>
        </div>

        <QuestionCard
          question={currentQuestion}
          currentIndex={currentQuestionIndex}
          totalQuestions={questions.length}
          selectedAnswer={selectedAnswer}
          onSelectAnswer={handleSelectAnswer}
          onPlayAudio={handlePlayAudio}
          isSpeaking={isSpeaking}
          speechSupported={isSupported}
          isFavorite={isFavorite(currentQuestion.id)}
          onToggleFavorite={handleToggleFavorite}
          showTranslation={selectedAnswer !== null}
        />

        <div className="flex gap-4">
          <button
            onClick={() => navigate('/')}
            className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg font-semibold transition-colors"
          >
            Exit
          </button>
          <button
            onClick={handleNext}
            disabled={!selectedAnswer}
            className={`flex-1 py-3 rounded-lg font-semibold transition-colors ${
              selectedAnswer
                ? 'bg-primary hover:bg-primary-dark text-white'
                : 'bg-gray-700 text-gray-500 cursor-not-allowed'
            }`}
          >
            {currentQuestionIndex < questions.length - 1 ? 'Next' : 'Finish'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SessionScreen;
