import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useFavoriteContext } from '../../contexts/FavoriteContext';
import ScoreCard from './ScoreCard';
import FavoriteButton from '../Session/FavoriteButton';

const ResultScreen = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavoriteContext();

  const { score, total, correct, answers, questions, sessionId } = location.state || {};

  if (!location.state) {
    navigate('/');
    return null;
  }

  const isFavoritesMode = sessionId === 'favorites';
  const nextSession = !isFavoritesMode && sessionId < 25 ? sessionId + 1 : null;

  return (
    <div className="min-h-screen bg-background-primary">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-3xl font-bold text-white mb-6 text-center"
        >
          {isFavoritesMode ? 'Favorites Quiz Results' : `Session ${sessionId} Results`}
        </motion.h1>

        <ScoreCard score={score} correct={correct} total={total} />

        <div className="bg-background-secondary rounded-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-white mb-4">Review</h2>
          <div className="space-y-4">
            {questions.map((question, index) => {
              const answer = answers[index];
              const isFav = isFavorite(question.id);

              return (
                <motion.div
                  key={question.id}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className={`bg-background-primary rounded-lg p-4 border-l-4 ${
                    answer.isCorrect ? 'border-green-500' : 'border-red-500'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="text-white font-semibold mb-1">
                        {question.expression}
                      </h3>
                      <p className="text-gray-400 text-sm italic mb-2">
                        {question.example}
                      </p>
                    </div>
                    <FavoriteButton
                      isFavorite={isFav}
                      onClick={() => toggleFavorite(question.id)}
                    />
                  </div>

                  <div className="space-y-1 text-sm">
                    {answer.isCorrect ? (
                      <p className="text-green-400">
                        ✓ Correct: {answer.correctAnswer}
                      </p>
                    ) : (
                      <>
                        <p className="text-red-400">
                          ✗ Your answer: {answer.selectedAnswer}
                        </p>
                        <p className="text-green-400">
                          ✓ Correct answer: {answer.correctAnswer}
                        </p>
                      </>
                    )}
                    <p className="text-gray-400 mt-2">
                      {question.translation}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => navigate('/')}
            className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg font-semibold transition-colors"
          >
            Back to Dashboard
          </button>
          {!isFavoritesMode && (
            <button
              onClick={() => navigate(`/session/${sessionId}`)}
              className="flex-1 bg-yellow-600 hover:bg-yellow-700 text-white py-3 rounded-lg font-semibold transition-colors"
            >
              Retry Session
            </button>
          )}
          {nextSession && (
            <button
              onClick={() => navigate(`/session/${nextSession}`)}
              className="flex-1 bg-primary hover:bg-primary-dark text-white py-3 rounded-lg font-semibold transition-colors"
            >
              Next Session →
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResultScreen;
