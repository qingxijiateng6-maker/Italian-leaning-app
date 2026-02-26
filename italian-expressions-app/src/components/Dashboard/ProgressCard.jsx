import React from 'react';
import { motion } from 'framer-motion';

const ProgressCard = ({ completedSessions, totalSessions = 25 }) => {
  const percentage = Math.round((completedSessions / totalSessions) * 100);

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="bg-background-secondary rounded-lg p-6 mb-6"
    >
      <h2 className="text-2xl font-bold text-white mb-4">Overall Progress</h2>
      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-400 mb-2">
          <span>{completedSessions} / {totalSessions} sessions completed</span>
          <span>{percentage}%</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="bg-primary h-full rounded-full"
          />
        </div>
      </div>
      <p className="text-gray-400 text-sm">
        {completedSessions === totalSessions
          ? '🎉 All sessions completed! Great job!'
          : `${totalSessions - completedSessions} sessions remaining`}
      </p>
    </motion.div>
  );
};

export default ProgressCard;
