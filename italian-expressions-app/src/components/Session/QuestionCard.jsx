import React from 'react';
import { motion } from 'framer-motion';
import AudioButton from './AudioButton';
import FavoriteButton from './FavoriteButton';
import ChoiceButton from './ChoiceButton';

const QuestionCard = ({
  question,
  currentIndex,
  totalQuestions,
  selectedAnswer,
  onSelectAnswer,
  onPlayAudio,
  isSpeaking,
  speechSupported,
  isFavorite,
  onToggleFavorite,
  showTranslation,
}) => {
  return (
    <motion.div
      key={question.id}
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -100, opacity: 0 }}
      className="bg-background-secondary rounded-lg p-6 mb-6"
    >
      <div className="flex items-center justify-between mb-4">
        <span className="text-gray-400 text-sm">
          Question {currentIndex + 1} of {totalQuestions}
        </span>
        <FavoriteButton isFavorite={isFavorite} onClick={onToggleFavorite} />
      </div>

      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-2">
          {question.expression}
        </h2>
        <p className="text-gray-400 mb-4">
          Choose the correct Japanese meaning:
        </p>
      </div>

      <div className="bg-background-primary rounded-lg p-4 mb-4">
        <div className="flex items-start gap-3">
          <AudioButton
            onClick={() => onPlayAudio(question.example)}
            isSpeaking={isSpeaking}
            disabled={!speechSupported}
          />
          <div className="flex-1">
            <p className="text-white mb-1 italic">{question.example}</p>
            {showTranslation && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-gray-400 text-sm mt-2"
              >
                {question.translation}
              </motion.p>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {question.choices.map((choice, index) => (
          <ChoiceButton
            key={`${question.id}-${choice}`}
            choice={choice}
            onClick={() => onSelectAnswer(choice)}
            isSelected={selectedAnswer === choice}
            isCorrect={selectedAnswer && choice === question.correctAnswer}
            isWrong={selectedAnswer === choice && choice !== question.correctAnswer}
            disabled={selectedAnswer !== null}
          />
        ))}
      </div>

      {selectedAnswer && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mt-4 p-4 rounded-lg ${
            selectedAnswer === question.correctAnswer
              ? 'bg-green-600/20 text-green-400'
              : 'bg-red-600/20 text-red-400'
          }`}
        >
          <p className="font-semibold mb-1">
            {selectedAnswer === question.correctAnswer ? '✓ Correct!' : '✗ Incorrect'}
          </p>
          {selectedAnswer !== question.correctAnswer && (
            <p className="text-sm">
              Correct answer: {question.correctAnswer}
            </p>
          )}
        </motion.div>
      )}
    </motion.div>
  );
};

export default QuestionCard;
