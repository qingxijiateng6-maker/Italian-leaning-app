import React from 'react';
import { motion } from 'framer-motion';
import { getScoreMessage } from '../../utils/questionGenerator';

const ScoreCard = ({ score, correct, total }) => {
  const message = getScoreMessage(score);

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="bg-background-secondary rounded-lg p-8 mb-6 text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: 'spring' }}
        className="mb-4"
      >
        <div className="text-6xl font-bold text-primary mb-2">{score}%</div>
        <p className="text-2xl text-white mb-2">
          {correct} / {total} correct
        </p>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className={`text-xl font-semibold ${
          score >= 90
            ? 'text-green-400'
            : score >= 70
            ? 'text-yellow-400'
            : 'text-orange-400'
        }`}
      >
        {message}
      </motion.p>
    </motion.div>
  );
};

export default ScoreCard;
